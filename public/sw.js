const CACHE = "gastos-pwa-v4";
const ARCHIVOS_BASE = [
  "/",
  "/manifest.json",
  "/icon-192x192.png",
  "/icon-512x512.png",
];

// Instalación: guarda los archivos base
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARCHIVOS_BASE))
  );
  self.skipWaiting();
});

// Activación: borra cachés viejas
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((claves) =>
      Promise.all(claves.filter((c) => c !== CACHE).map((c) => caches.delete(c)))
    )
  );
  self.clients.claim();
});

// Peticiones: responde desde caché y, si no está, de la red (y la guarda)
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (!request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    caches.match(request).then((enCache) => {
      const deRed = fetch(request)
        .then((respuesta) => {
          if (respuesta && respuesta.status === 200) {
            const copia = respuesta.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copia));
          }
          return respuesta;
        })
        .catch(() => {
          // Sin conexión: si es navegación, devuelve la página principal
          if (request.mode === "navigate") return caches.match("/");
          return enCache;
        });

      // Prioriza la caché; actualiza en segundo plano
      return enCache || deRed;
    })
  );
});

// Al tocar una notificación, abre o enfoca la app
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientes) => {
      for (const c of clientes) {
        if ("focus" in c) return c.focus();
      }
      return self.clients.openWindow("/");
    })
  );
});

// Permite que la app pida al SW mostrar una notificación
self.addEventListener("message", (event) => {
  if (event.data && event.data.tipo === "NOTIFICAR") {
    self.registration.showNotification(event.data.titulo, {
      body: event.data.cuerpo,
      icon: "/icon-192x192.png",
      badge: "/icon-96x96.png",
      tag: "alerta-presupuesto",
    });
  }
});