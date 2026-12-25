/* Lets the notes open without a connection, and spares a page from asking for each of its files again at every visit.
   A page always comes from the network, so a new version is never hidden behind an old copy. GitHub publishes all files of the site
   together, with one date. So the page tells how new the site is: a file that was kept with that date is still the newest one and
   needs no question. Every other file is asked for. Each answer is kept, and used when the network does not answer. */
const CACHE = 'notes-1', LIVE = location.hostname.endsWith('.github.io'); // on a computer at home the files change one by one
let store, published = 0; // the date of the site, as the last page told it
const NONE = { match: async () => {}, put: async () => {}, keys: async () => [] }; // when the browser cannot keep anything, the site just works without copies
const open = () => (store ??= caches.open(CACHE).catch(() => NONE));
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim().then(tidy).then(mend)));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), library = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname);
  if (e.request.method === 'GET' && (url.origin === location.origin || library)) e.respondWith(library ? foreign(e.request) : own(e.request, url.origin + url.pathname));
});
/** sync.js hands over what is new when its page is being closed, because the page cannot wait for the answer. GitHub wants to know
    which version it takes the place of. That can be one that is still on its way, so there may be several to try. */
self.addEventListener('message', (e) => { if (e.data?.send) e.waitUntil(send(e.data.send).catch(() => { /* it goes out next time */ })); });
async function send({ url, how, body, versions }) {
  for (const sha of versions) {
    const { status } = await fetch(url, { ...how, body: JSON.stringify({ ...body, sha }) });
    if (status !== 409 && status !== 422) return;
    await new Promise((ok) => setTimeout(ok, 1000));
  }
}
const keep = (cache, name, answer) => { cache.put(name, answer.clone()).catch(() => { /* no room: only the copy is missing */ }); return answer; };
const date = (answer, name) => Date.parse(answer.headers.get(name)) || 0;
/** Whether a kept file belongs to the site as it is now. The servers of GitHub date the same publication up to a few seconds apart (two, in December 2026),
    and two publications are at least half a minute apart. After a day a file is asked for in any case, should GitHub ever date its files in another way. */
const current = (kept) => LIVE && published && Math.abs(date(kept, 'last-modified') - published) < 10e3 && Date.now() - date(kept, 'date') < 864e5;

/** A file of the site. It is kept under its address without what stands behind a question mark. */
async function own(request, name) {
  const cache = await open(), page = request.mode === 'navigate', kept = page ? null : await cache.match(name);
  if (kept && current(kept)) return kept;
  try {
    const fresh = await fetch(new Request(request, { cache: 'no-cache' })); // browsers may keep a file for ten minutes without asking
    if (!fresh.ok) return fresh;
    if (page || !published) published = date(fresh, 'last-modified');
    const headers = new Headers({ 'cache-control': 'no-cache' }); // or an open tab goes on for ten minutes with what it has, also after a reload
    for (const about of ['content-type', 'last-modified', 'date']) if (fresh.headers.has(about)) headers.set(about, fresh.headers.get(about));
    return keep(cache, name, new Response(fresh.body, { headers }));
  } catch (error) {
    const old = kept ?? await cache.match(name) ?? await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    if (!old) throw error;
    if (page) published = date(old, 'last-modified'); // then the files that were kept with it are the right ones
    return old;
  }
}
/** A library carries its version in the address, so a kept one is as good as new. It is asked for in a way that every copy can be read later. */
async function foreign(request) {
  const cache = await open(), kept = await cache.match(request);
  if (kept && (kept.type !== 'opaque' || request.mode === 'no-cors')) return kept; // a page may not read an opaque copy
  const fresh = await fetch(new Request(request.url, { mode: 'cors', credentials: 'omit' }));
  return fresh.ok ? keep(cache, request, fresh) : fresh;
}
/** Until December 2026 some files were kept a second time with a number behind them, and a library that draws structures as well. */
async function tidy() {
  const cache = await open();
  for (const { url } of await cache.keys()) if (/\?v=\d+$|\/@rdkit\//.test(url)) await cache.delete(url);
}
/** Until December 2026 browsers used a script again for ten minutes without asking. So a note that is opened right after the change can have
    old scripts and new ones, which do not fit together. What came from the network was kept with the new date, so the copies show it: then
    one of them is newer than theme.js or note.js. Such a page is loaded once more. (With only a # in it, the address would just be looked up in the page.) */
async function mend() {
  const cache = await open(), copy = (name) => cache.match(new URL(`assets/${name}.js`, self.registration.scope), { ignoreVary: true });
  const [theme, note, ...rest] = await Promise.all(['theme', 'note', 'reader', 'shell', 'build', 'draw'].map(async (name) => Date.parse((await copy(name))?.headers.get('last-modified')) || 0));
  if (Math.max(theme, note, ...rest) - Math.min(theme, note) < 10e3) return;
  for (const page of await self.clients.matchAll({ type: 'window' })) {
    if (page.visibilityState === 'visible' && page.url.includes('/courses/')) page.navigate(page.url.replace('#', page.url.includes('?') ? '&#' : '?#')).catch(() => { /* then the next click helps */ });
  }
}
