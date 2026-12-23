/* Lets the notes open without a connection. With a connection everything comes from the network, so a new version
   is never hidden behind an old copy; each answer is kept, and used when the network does not answer. */
const CACHE = 'notes-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), library = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname);
  if (e.request.method === 'GET' && (url.origin === location.origin || library)) e.respondWith(answer(e.request, library));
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
async function answer(request, library) {
  const cache = await caches.open(CACHE);
  if (library) { // libraries carry their version in the address, so a kept one is as good as new
    const kept = await cache.match(request);
    if (kept && (kept.type !== 'opaque' || request.mode === 'no-cors')) return kept; // a page may not read an opaque copy
  }
  try {
    // Libraries: so every copy can be read later. The site's own files: always ask whether there is a newer one, because browsers
    // may keep them for ten minutes, and a new page with old scripts stays empty.
    const fresh = await fetch(library ? new Request(request.url, { mode: 'cors', credentials: 'omit' }) : new Request(request, { cache: 'no-cache' }));
    if (fresh.ok) cache.put(request, fresh.clone()).catch(() => { /* no room: only the copy is missing */ });
    return fresh;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}
