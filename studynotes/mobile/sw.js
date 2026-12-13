const CACHE = 'studynotes-v3';
const ALL = ["/aor.html", "/be.html", "/dm.html", "/ds.html", "/ds_final_notes.html", "/etc.html", "/index.html", "/lab_programs/be_lab_notes.html", "/lab_programs/ds_lab_programs.html", "/lab_programs/dsa_notes.html", "/lab_programs/index.html", "/lab_programs/oopj_lab_internal2.html", "/lab_programs/oopj_lab_viva.html", "/lst.html", "/oopj.html", "/oopj_question_bank.html"];
const CORE = ['/', '/index.html', '/lab_programs/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => { return Promise.allSettled(ALL.map(u => c.add(u))); })).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith('/_vercel/')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit || c.match('/index.html'));
    return hit || net;
  })));
});
