"use client";

export default function BotonNotificaciones({ permiso, onActivar }) {
  if (permiso === "no-soportado") {
    return (
      <p className="text-sm text-tinta-suave">
        Tu navegador no soporta notificaciones del sistema.
      </p>
    );
  }

  if (permiso === "granted") {
    return (
      <p className="flex items-center gap-2 text-sm font-semibold text-pluma">
        <span className="h-2 w-2 rounded-full bg-pluma" aria-hidden="true" />
        Alertas de presupuesto activadas
      </p>
    );
  }

  if (permiso === "denied") {
    return (
      <p className="border-l-4 border-[#ffb020] pl-3 text-sm text-tinta">
        Las notificaciones están bloqueadas. Actívalas desde la configuración
        del sitio en tu navegador. La app sigue funcionando normalmente.
      </p>
    );
  }

  return (
    <button
      onClick={onActivar}
      className="w-full border-2 border-tinta px-4 py-3 text-sm font-bold transition-colors hover:bg-tinta hover:text-hoja"
    >
      Activar alertas de presupuesto
    </button>
  );
}