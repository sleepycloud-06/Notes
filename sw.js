/* Lets the notes open without a connection. With a connection everything comes from the network, so a new version
   is never hidden behind an old copy; each answer is kept, and used when the network does not answer. */
const CACHE = 'notes-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), library = /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname);
  if (e.request.method === 'GET' && (url.origin === location.origin || library)) e.respondWith(answer(e.request, library));
});
async function answer(request, library) {
  const cache = await caches.open(CACHE);
  if (library) { const kept = await cache.match(request); if (kept) return kept; } // libraries carry their version in the address
  try {
    const fresh = await fetch(request);
    if (fresh.ok || fresh.type === 'opaque') cache.put(request, fresh.clone()).catch(() => { /* no room: only the copy is missing */ });
    return fresh;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}
