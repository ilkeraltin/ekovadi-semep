'use strict';

// Bump this identifier whenever any file in ASSETS changes. Deploy those files
// together, then sw.js, so every install receives a complete release.
const RELEASE = '1.11.0-1';
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `ekovadi:${encodeURIComponent(SCOPE)}:`;
const CACHE_NAME = `${CACHE_PREFIX}${RELEASE}`;
const INDEX_URL = new URL('index.html', SCOPE).href;
const ASSETS = [
  'index.html',
  'style.css',
  'vendor/fonts.css',
  'vendor/nunito-latin.woff2',
  'vendor/nunito-latin-ext.woff2',
  'vendor/three.min.js',
  'navigation.js',
  'wildlife.js',
  'assets/earth.webp',
  'assets/vadi.mp3',
  'assets/feedback.mp3',
  'assets/nature.js',
  'assets/tak.webp',
  'assets/unesco.png',
  'assets/valley.webp',
  'assets/valley-tall.webp',
].map(path => new URL(path, SCOPE).href);
const ASSET_URLS = new Set(ASSETS);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // This release's cache is staged while the previous worker stays active.
    // addAll commits its batch only after every response succeeds. A missing
    // file rejects installation, leaving the previous complete release usable.
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS.map(url => new Request(url, {
      cache: 'reload',
      credentials: 'same-origin',
      mode: 'same-origin',
      redirect: 'error',
    })));
    // Keep the normal waiting phase. Never replace a worker during a game.
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    // No clients.claim(): already open pages finish with their original assets.
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  // Only the exact game entry route aliases index.html. Unknown paths, query
  // strings and external requests retain ordinary browser network behavior.
  const key = url === SCOPE && event.request.mode === 'navigate' ? INDEX_URL : url;
  if (!ASSET_URLS.has(key)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(key);
    // Do not fetch a single newer file into an older running game if storage
    // was externally cleared. Updates always install a complete snapshot.
    return response || Response.error();
  })());
});
