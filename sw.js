// Service worker: menyimpan file aplikasi di HP supaya bisa dibuka tanpa internet.
// Setiap kali index.html diubah, naikkan angka VERSI supaya HP mengambil versi baru.
const VERSI = 'budget-v14';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Halaman utama: coba internet dulu (dapat versi terbaru), kalau offline pakai simpanan.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }) // selalu cek ke server, jangan pakai salinan lama browser
        .then(res => { const copy = res.clone(); caches.open(VERSI).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Font Google & file lain: pakai simpanan dulu, ambil dari internet kalau belum ada.
  if (url.origin === location.origin || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSI).then(c => c.put(req, copy));
        return res;
      }))
    );
  }
});
