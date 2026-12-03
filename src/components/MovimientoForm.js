"use client";

import { useState } from "react";

const CATEGORIAS = [
  "Transporte",
  "Alimentos",
  "Copias",
  "Materiales escolares",
  "Otros",
];

export default function MovimientoForm({ onAgregar }) {
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");
  const [tipo, setTipo] = useState("gasto");
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);

  function enviar(e) {
    e.preventDefault();
    const num = Number(monto);
    if (!concepto.trim() || !num || num <= 0) return;

    onAgregar({ concepto: concepto.trim(), monto: num, tipo, categoria });

    setConcepto("");
    setMonto("");
  }

  const campo =
    "w-full border-0 border-b-2 border-renglon bg-transparent px-1 py-2 text-lg text-tinta outline-none transition-colors placeholder:text-tinta-suave/60 focus:border-tinta focus:bg-marcador/30";

  return (
    <form onSubmit={enviar}>
      <h2 className="text-xl font-bold tracking-tight">Registrar movimiento</h2>

      <div
        role="radiogroup"
        aria-label="Tipo de movimiento"
        className="mt-4 grid grid-cols-2 border-2 border-tinta"
      >
        {["gasto", "ingreso"].map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={tipo === t}
            onClick={() => setTipo(t)}
            className={`py-2 text-sm font-bold transition-colors ${
              tipo === t ? "bg-tinta text-hoja" : "text-tinta hover:bg-marcador/40"
            }`}
          >
            {t === "gasto" ? "Gasto" : "Ingreso"}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor="concepto" className="text-sm text-tinta-suave">
            Concepto
          </label>
          <input
            id="concepto"
            type="text"
            placeholder="Camión a la escuela"
            value={concepto}
            onChange={(e) => setConcepto(e.target.value)}
            className={campo}
          />
        </div>

        <div>
          <label htmlFor="monto" className="text-sm text-tinta-suave">
            Monto en pesos
          </label>
          <input
            id="monto"
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            placeholder="0.00"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className={`${campo} tabular-nums`}
          />
        </div>

        <fieldset>
          <legend className="text-sm text-tinta-suave">Categoría</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIAS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={categoria === c}
                onClick={() => setCategoria(c)}
                className={`rounded-sm border-2 px-3 py-1 text-sm transition-colors ${
                  categoria === c
                    ? "border-tinta bg-marcador font-semibold"
                    : "border-renglon text-tinta-suave hover:border-tinta"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className={`w-full py-3 text-base font-bold text-white transition-opacity hover:opacity-90 active:translate-y-px ${
            tipo === "gasto" ? "bg-margen" : "bg-pluma"
          }`}
        >
          {tipo === "gasto" ? "Registrar gasto" : "Registrar ingreso"}
        </button>
      </div>
    </form>
  );
}