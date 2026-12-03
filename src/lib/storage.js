const KEY = "gastos-pwa-data";

const DEFAULT_DATA = {
  presupuesto: 2000,
  movimientos: [],
};

export function cargarDatos() {
  if (typeof window === "undefined") return DEFAULT_DATA;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_DATA;
    return { ...DEFAULT_DATA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_DATA;
  }
}

export function guardarDatos(datos) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(datos));
  } catch (e) {
    console.error("No se pudo guardar en localStorage", e);
  }
}