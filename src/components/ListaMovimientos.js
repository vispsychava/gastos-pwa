"use client";

import { moneda } from "@/lib/format";

export default function ListaMovimientos({ movimientos, onEliminar }) {
  return (
    <section aria-label="Movimientos">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight">Movimientos</h2>
        <p className="text-sm text-tinta-suave">
          {movimientos.length === 1
            ? "1 registro"
            : `${movimientos.length} registros`}
        </p>
      </div>

      {movimientos.length === 0 ? (
        <p className="mt-6 border-y border-renglon py-10 text-sm text-tinta-suave">
          Todavía no hay movimientos. Registra tu primer gasto o ingreso desde
          el formulario.
        </p>
      ) : (
        <ul className="mt-3 border-t border-renglon lg:max-h-[34rem] lg:overflow-y-auto">
          {movimientos.map((m) => {
            const esIngreso = m.tipo === "ingreso";
            return (
              <li
                key={m.id}
                className="flex items-start justify-between gap-4 border-b border-renglon py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold">
                    {m.concepto}
                  </p>
                  <p className="text-sm text-tinta-suave">
                    {m.categoria},{" "}
                    {new Date(m.fecha).toLocaleDateString("es-MX", {
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p
                    className={`text-base font-bold tabular-nums ${
                      esIngreso ? "text-pluma" : "text-margen"
                    }`}
                  >
                    {esIngreso ? "+" : "-"}
                    {moneda(m.monto)}
                  </p>
                  <button
                    onClick={() => onEliminar(m)}
                    className="text-sm text-tinta-suave underline underline-offset-2 hover:text-margen"
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}