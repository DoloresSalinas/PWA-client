const CACHE_NAME = "mi-pwa-cache-v1";

// Archivos esenciales que siempre estarán en caché
const urlsToCache = [
  "/",
  "/index.html",
  "/offline.html",
  "/favicon.ico",
  "/logo192.png",
  "/logo512.png",
  "/manifest.json",
];

// 📦 Instalar SW y cachear recursos esenciales
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Archivos precacheados");
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// 🧹 Activar SW y limpiar cachés viejos
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => k !== CACHE_NAME && caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 🌐 Interceptar peticiones y manejar cache dinámico
self.addEventListener("fetch", (event) => {
  // Solo interceptar peticiones GET (para evitar el error de "POST no soportado")
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request)
        .then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          // Fallback si no hay red y es un documento HTML
          if (event.request.destination === "document") {
            return caches.match("/offline.html");
          }
        });
    })
  );
});
