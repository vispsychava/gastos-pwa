"use client";

import { useState, useEffect } from "react";

export default function PresupuestoForm({ presupuesto, onGuardar }) {
  const [valor, setValor] = useState(presupuesto);

  useEffect(() => {
    setValor(presupuesto);
  }, [presupuesto]);

  function enviar(e) {
    e.preventDefault();
    const num = Number(valor);
    if (!num || num <= 0) return;
    onGuardar(num);
  }

  return (
    <form onSubmit={enviar} className="border-t border-renglon pt-8">
      <h2 className="text-xl font-bold tracking-tight">Presupuesto límite</h2>
      <p className="mt-1 text-sm text-tinta-suave">
        El monto máximo que quieres gastar, en pesos.
      </p>

      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div className="relative min-w-[8rem] flex-1">
          <label htmlFor="presupuesto" className="sr-only">
            Presupuesto límite en pesos mexicanos
          </label>
          <span className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-lg text-tinta-suave">
            $
          </span>
          <input
            id="presupuesto"
            type="number"
            min="1"
            step="0.01"
            inputMode="decimal"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="w-full border-0 border-b-2 border-renglon bg-transparent py-2 pl-6 pr-1 text-lg tabular-nums text-tinta outline-none transition-colors focus:border-tinta focus:bg-marcador/30"
          />
        </div>
        <button
          type="submit"
          className="border-2 border-tinta px-4 py-2 text-sm font-bold transition-colors hover:bg-tinta hover:text-hoja"
        >
          Actualizar presupuesto
        </button>
      </div>
    </form>
  );
}