"use client";

import { useState, useCallback } from "react";

const ESTILOS = {
  exito: "bg-pluma text-white",
  gasto: "bg-[#ffb020] text-tinta",
  eliminar: "bg-margen text-white",
};

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const mostrarToast = useCallback((mensaje, tipo = "exito") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, mensaje, tipo }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return { toasts, mostrarToast };
}

export default function ToastContainer({ toasts }) {
  return (
    <div
      className="pointer-events-none fixed left-1/2 top-4 z-50 flex w-full max-w-sm -translate-x-1/2 flex-col gap-3 px-4"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`toast-entrada pointer-events-auto border-2 border-tinta px-4 py-3 text-sm font-semibold shadow-[3px_3px_0_var(--color-tinta)] ${ESTILOS[t.tipo]}`}
        >
          {t.mensaje}
        </div>
      ))}
    </div>
  );
}