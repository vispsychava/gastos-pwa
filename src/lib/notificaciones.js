export function notificacionesSoportadas() {
  return (
    typeof window !== "undefined" &&
    "Notification" in window &&
    "serviceWorker" in navigator
  );
}

export function estadoPermiso() {
  if (!notificacionesSoportadas()) return "no-soportado";
  return Notification.permission; // "default" | "granted" | "denied"
}

// Pide permiso de forma segura: nunca lanza error ni bloquea la app
export async function pedirPermiso() {
  if (!notificacionesSoportadas()) return "no-soportado";
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

// Dispara la notificación desde el Service Worker
// Dispara la notificación desde el Service Worker
export async function enviarNotificacion(titulo, cuerpo) {
  if (!notificacionesSoportadas()) return false;
  if (Notification.permission !== "granted") return false;
  try {
    const registro = await navigator.serviceWorker.ready;
    await registro.showNotification(titulo, {
      body: cuerpo,
      icon: "/icon-192x192.png",
      badge: "/icon-96x96.png",
      tag: "alerta-presupuesto",
      renotify: true,
    });
    return true;
  } catch (e) {
    console.error("No se pudo mostrar la notificación", e);
    return false;
  }
}