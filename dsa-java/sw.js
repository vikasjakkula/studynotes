const CACHE = 'dsa-ai-v1';
const ALL = ["/","/index.html","/dsa.html","/ml-dl.html","/seo.html","/meta-ads.html","/ceo.html","/katex/katex.min.css","/manifest.json","/icon-192.png","/icon-512.png","/katex/fonts/KaTeX_AMS-Regular.woff2","/katex/fonts/KaTeX_Caligraphic-Bold.woff2","/katex/fonts/KaTeX_Caligraphic-Regular.woff2","/katex/fonts/KaTeX_Fraktur-Bold.woff2","/katex/fonts/KaTeX_Fraktur-Regular.woff2","/katex/fonts/KaTeX_Main-Bold.woff2","/katex/fonts/KaTeX_Main-BoldItalic.woff2","/katex/fonts/KaTeX_Main-Italic.woff2","/katex/fonts/KaTeX_Main-Regular.woff2","/katex/fonts/KaTeX_Math-BoldItalic.woff2","/katex/fonts/KaTeX_Math-Italic.woff2","/katex/fonts/KaTeX_SansSerif-Bold.woff2","/katex/fonts/KaTeX_SansSerif-Italic.woff2","/katex/fonts/KaTeX_SansSerif-Regular.woff2","/katex/fonts/KaTeX_Script-Regular.woff2","/katex/fonts/KaTeX_Size1-Regular.woff2","/katex/fonts/KaTeX_Size2-Regular.woff2","/katex/fonts/KaTeX_Size3-Regular.woff2","/katex/fonts/KaTeX_Size4-Regular.woff2","/katex/fonts/KaTeX_Typewriter-Regular.woff2"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ALL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/_vercel/')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit || c.match('/index.html'));
    return hit || net;
  })));
});
