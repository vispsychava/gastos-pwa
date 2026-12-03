"use client";

export default function EstadoConexion({ enLinea }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 bg-hoja px-3 py-1 text-xs font-semibold ${
        enLinea ? "border-pluma text-pluma" : "border-[#ffb020] text-tinta"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          enLinea ? "bg-pluma" : "bg-[#ffb020]"
        }`}
      />
      {enLinea ? "En línea" : "Modo Offline"}
    </span>
  );
}