"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { cargarDatos, guardarDatos } from "@/lib/storage";

export function useGastos() {
  const [presupuesto, setPresupuesto] = useState(2000);
  const [movimientos, setMovimientos] = useState([]);
  const [cargado, setCargado] = useState(false);

  // Cargar datos al iniciar (solo en el cliente)
  useEffect(() => {
    const datos = cargarDatos();
    setPresupuesto(datos.presupuesto);
    setMovimientos(datos.movimientos);
    setCargado(true);
  }, []);

  // Guardar cada vez que cambien los datos
  useEffect(() => {
    if (cargado) guardarDatos({ presupuesto, movimientos });
  }, [presupuesto, movimientos, cargado]);

  const agregarMovimiento = useCallback(({ concepto, monto, tipo, categoria }) => {
    const nuevo = {
      id: crypto.randomUUID(),
      concepto,
      monto: Number(monto),
      tipo, // "ingreso" | "gasto"
      categoria,
      fecha: new Date().toISOString(),
    };
    setMovimientos((prev) => [nuevo, ...prev]);
    return nuevo;
  }, []);

  const eliminarMovimiento = useCallback((id) => {
    setMovimientos((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const actualizarPresupuesto = useCallback((valor) => {
    setPresupuesto(Number(valor));
  }, []);

  // Cálculos automáticos
  const resumen = useMemo(() => {
    const ingresos = movimientos
      .filter((m) => m.tipo === "ingreso")
      .reduce((acc, m) => acc + m.monto, 0);
    const egresos = movimientos
      .filter((m) => m.tipo === "gasto")
      .reduce((acc, m) => acc + m.monto, 0);
    const saldo = ingresos - egresos;
    const porcentaje = presupuesto > 0 ? (egresos / presupuesto) * 100 : 0;
    return { ingresos, egresos, saldo, porcentaje };
  }, [movimientos, presupuesto]);

  return {
    presupuesto,
    movimientos,
    cargado,
    resumen,
    agregarMovimiento,
    eliminarMovimiento,
    actualizarPresupuesto,
  };
}