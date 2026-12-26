// Keeps a copy of the game so it still opens without wifi.
// Only game.html is handled here (see the scope in script.js); the rest of the site is untouched.
const CACHE = 'run-the-race';
const GAME = 'game.html';

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.add(GAME)));
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

// Online: load the latest version and save it. Offline: use the saved one.
self.addEventListener('fetch', (event) => {
    if (event.request.mode !== 'navigate') return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        try {
            const response = await fetch(event.request);
            if (response.ok) event.waitUntil(cache.put(GAME, response.clone()));
            return response;
        } catch (error) {
            return (await cache.match(GAME)) || Response.error();
        }
    })());
});
