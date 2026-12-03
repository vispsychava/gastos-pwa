"use client";

import { moneda } from "@/lib/format";

export default function Resumen({ presupuesto, resumen }) {
  const { ingresos, egresos, saldo, porcentaje } = resumen;
  const ancho = Math.min(porcentaje, 100);

  let color = "#ffe14d";
  let estado = "Dentro del presupuesto";
  if (porcentaje >= 100) {
    color = "#ff7a70";
    estado = "Presupuesto agotado";
  } else if (porcentaje >= 80) {
    color = "#ff7a70";
    estado = "Estás al límite del presupuesto";
  } else if (porcentaje >= 60) {
    color = "#ffb347";
    estado = "Te acercas al límite";
  }

  return (
    <section aria-label="Resumen del presupuesto" className="mt-8">
      <p className="text-base text-tinta-suave">Saldo disponible</p>
      <p
        className={`break-words text-4xl font-extrabold leading-none tracking-tighter tabular-nums sm:text-7xl lg:text-8xl ${
          saldo < 0 ? "text-margen" : "text-tinta"
        }`}
      >
        {moneda(saldo)}
      </p>

      <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-1 text-sm">
        <div className="flex gap-2">
          <dt className="text-tinta-suave">Ingresos</dt>
          <dd className="font-semibold tabular-nums text-pluma">
            {moneda(ingresos)}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-tinta-suave">Egresos</dt>
          <dd className="font-semibold tabular-nums text-margen">
            {moneda(egresos)}
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="text-sm font-semibold">
            {porcentaje.toFixed(1)}% del presupuesto consumido
          </p>
          <p className="text-sm tabular-nums text-tinta-suave">
            {moneda(egresos)} de {moneda(presupuesto)}
          </p>
        </div>

        <div
          role="progressbar"
          aria-label="Presupuesto consumido"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(ancho)}
          className="relative h-6 border-b-2 border-tinta/70"
        >
          <div
            className="marcador absolute bottom-0.5 left-0 h-5"
            style={{ width: `${ancho}%`, backgroundColor: color }}
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 h-6 w-0.5 bg-tinta"
            style={{ left: "80%" }}
          />
        </div>
        <div className="relative mt-1 h-4 text-xs text-tinta-suave">
          <span className="absolute -translate-x-1/2" style={{ left: "80%" }}>
            Alerta al 80%
          </span>
        </div>

        <p className="mt-2 text-sm font-medium">{estado}</p>
      </div>
    </section>
  );
}