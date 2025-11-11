// Service Worker for PWA
const CACHE_NAME = 'code-prompt-engineer-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/workspace.html',
  '/prompts.html',
  '/chat.html',
  '/css/theme.css',
  '/css/fontawesome-free/css/all.min.css',
  '/js/core/GeminiAPI.js',
  '/js/core/Storage.js',
  '/js/modules/ProjectAnalyzer.js',
  '/js/modules/CodeRefactor.js',
  '/js/modules/PromptBuilder.js',
  '/js/utils/CodeParser.js',
  '/js/utils/FileHandler.js',
  '/js/utils/DiffViewer.js',
  '/js/utils/SyntaxHighlight.js',
  '/templates/prompts/index.json',
  '/img/AILogo.png',
  '/img/Favicon.png'
];

// Install Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch from cache, fallback to network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(event.request).then(
          response => {
            // Check if valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone response
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});

// Activate and clean old caches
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
