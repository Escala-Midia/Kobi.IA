/* ============================================================================
   VENTRIX PWA — sw.js (Service Worker)
   Estrategia:
   - App shell (6 arquivos na raiz): Precache + Stale-While-Revalidate
   - Navegacao: Network-First com fallback para ./index.html
   - APIs externas e metodos != GET: Network-Only (bypass total)
   ============================================================================ */

'use strict';

const CACHE_NAME = 'ventrix-shell-v1.0.0';
const APP_SHELL = [
  './',
  './index.html',
  './css.css',
  './style.css',
  './script.js',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Nunca interceptar POST/PUT/DELETE ou requisicoes de APIs externas
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Bypass total para origens externas (LLMs, webhooks, CDNs)
  if (url.origin !== self.location.origin) return;

  // Bypass se contiver headers de autenticacao
  if (request.headers.has('authorization') || request.headers.has('x-api-key')) {
    return;
  }

  // Navegacao SPA: Network-First com fallback para ./index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || Response.error()))
    );
    return;
  }

  // Assets estaticos do mesmo origin: Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached || Response.error());

      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
