// /public/service-worker.js (Script para o Cache)

const CACHE_NAME = 'servicepro-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  // Adicione caminhos para seus arquivos estáticos principais (CSS, JS, Ícones)
  '/icons/icon-192x192.png',
  // Em produção, você adicionaria os bundles gerados pelo Vite (ex: /assets/index.js)
];

// Instalação: Cacheia os recursos estáticos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch: Intercepta requisições e serve do cache se estiver disponível
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retorna recurso do cache, se encontrado
        if (response) {
          return response;
        }
        // Caso contrário, faz requisição de rede
        return fetch(event.request);
      })
  );
});

// Ativação: Limpa caches antigos
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});