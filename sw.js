/* CodeStudio tarafından üretildi — çevrimdışı önbellek. Kendin düzenlersen bu satırı sil; bir daha dokunulmaz. */
const V = 'cs-app-10p22k2';
const CORE = ["./","index.html","manifest.webmanifest","icon-192.png"];
const HOSTS = ['cdnjs.cloudflare.com', 'unpkg.com', 'cdn.jsdelivr.net', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'esm.sh'];
const STATIC = ['script', 'style', 'image', 'font', 'manifest', 'worker'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil((async () => { const c = await caches.open(V); for (const u of CORE) { try { await c.add(new Request(u, { cache: 'reload' })); } catch (x) {} } })()); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V && k.indexOf('cs-app-') === 0) await caches.delete(k); await self.clients.claim(); })()));
function timed(req, ms) { const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); return fetch(req, { signal: ac.signal }).finally(() => clearTimeout(t)); }
async function nav(req) {
  const c = await caches.open(V);
  try { const res = await timed(req, 4000); if (res && res.ok) c.put(new Request(req.url), res.clone()); return res; }
  catch (err) {
    const m = (await c.match(new Request(req.url), { ignoreSearch: true })) || (await c.match('index.html')) || (await c.match('./'));
    if (m) return m;
    return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Çevrimdışı</title><p style="font:16px system-ui;padding:24px">İnternet yok ve bu sayfa henüz kaydedilmemiş. Bağlanınca tekrar dene.</p>', { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
}
async function swr(req) {
  const c = await caches.open(V), m = await c.match(req);
  const net = fetch(req).then(res => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
  return m || (await net) || Response.error();
}
async function lib(req) {
  const c = await caches.open(V), m = await c.match(req, { ignoreVary: true });
  if (m) return m;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
  return res;
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (r.mode === 'navigate') { e.respondWith(nav(r)); return; }
    if (STATIC.indexOf(r.destination) >= 0) { e.respondWith(swr(r)); return; }
    return; // fetch()/API istekleri aynen internete gider; önbelleğe alınmaz
  }
  if (HOSTS.indexOf(u.hostname) >= 0) e.respondWith(lib(r));
});
