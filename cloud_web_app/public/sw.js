const SHELL_CACHE = 'qt-shell-v19';
const DATA_CACHE = 'qt-data-v19';
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/styles.css?v=20261227-19',
  '/app.bundle.js?v=20261227-19',
  '/echarts.min.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 绝不缓存任何鉴权或写入敏感接口
  if (
    url.pathname.startsWith('/api/') &&
    url.pathname !== '/api/snapshot' &&
    url.pathname !== '/api/fupanla'
  ) {
    return;
  }

  // 行情快照与复盘啦：网络优先，离线回退最近一次成功缓存
  if (url.pathname === '/api/snapshot' || url.pathname === '/api/fupanla') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(DATA_CACHE).then((c) => c.put(url.pathname, copy));
          }
          return res;
        })
        .catch(() => caches.match(url.pathname))
    );
    return;
  }

  // 大体积稳定资源（ECharts / 图标）：缓存优先
  if (url.pathname === '/echarts.min.js' || /\.(png|jpg|svg|webp)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(SHELL_CACHE).then((c) => c.put(request, copy));
            }
            return res;
          })
      )
    );
    return;
  }

  // 页面与脚本：网络优先确保发版即生效，离线回退外壳缓存
  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request).then((m) => m || caches.match('/index.html')))
  );
});
