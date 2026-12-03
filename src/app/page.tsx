"use client";

import { useEffect, useRef, useState } from "react";
import { useGastos } from "@/hooks/useGastos";
import { useOnline } from "@/hooks/useOnline";
import { useToast } from "@/components/Toast";
import ToastContainer from "@/components/Toast";
import Resumen from "@/components/Resumen";
import PresupuestoForm from "@/components/PresupuestoForm";
import MovimientoForm from "@/components/MovimientoForm";
import ListaMovimientos from "@/components/ListaMovimientos";
import BotonNotificaciones from "@/components/BotonNotificaciones";
import EstadoConexion from "@/components/EstadoConexion";
import InstallPrompt from "@/components/InstallPrompt";
import { moneda } from "@/lib/format";
import {
  estadoPermiso,
  pedirPermiso,
  enviarNotificacion,
} from "@/lib/notificaciones";

const UMBRAL = 80;

export default function Home() {
  const {
    presupuesto,
    movimientos,
    cargado,
    resumen,
    agregarMovimiento,
    eliminarMovimiento,
    actualizarPresupuesto,
  } = useGastos();

  const { toasts, mostrarToast } = useToast();
  const enLinea = useOnline();
  const [permiso, setPermiso] = useState<string>("default");
  const yaAvisado = useRef(false);
  const primeraVez = useRef(true);

  useEffect(() => {
    setPermiso(estadoPermiso());
  }, []);

  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    if (enLinea) {
      mostrarToast("Conexión restablecida", "exito");
    } else {
      mostrarToast("Sin conexión: trabajando en modo offline", "gasto");
    }
  }, [enLinea]);

  useEffect(() => {
    if (!cargado) return;

    if (resumen.porcentaje >= UMBRAL) {
      if (!yaAvisado.current) {
        yaAvisado.current = true;
        enviarNotificacion(
          "Alerta de presupuesto",
          `Has consumido el ${resumen.porcentaje.toFixed(0)}% de tu presupuesto (${moneda(
            resumen.egresos
          )} de ${moneda(presupuesto)}).`
        );
      }
    } else {
      yaAvisado.current = false;
    }
  }, [resumen.porcentaje, resumen.egresos, presupuesto, cargado]);

  async function activarNotificaciones() {
    const resultado = await pedirPermiso();
    setPermiso(resultado);
    if (resultado === "granted") {
      mostrarToast("Alertas de presupuesto activadas", "exito");
    } else if (resultado === "denied") {
      mostrarToast("Permiso de notificaciones denegado", "eliminar");
    }
  }

  function handleAgregar(datos: any) {
    agregarMovimiento(datos);
    if (datos.tipo === "ingreso") {
      mostrarToast(`Ingreso registrado: ${moneda(datos.monto)}`, "exito");
    } else {
      mostrarToast(`Gasto registrado: ${moneda(datos.monto)}`, "gasto");
    }
  }

  function handleEliminar(m: any) {
    eliminarMovimiento(m.id);
    mostrarToast(`Movimiento eliminado: ${m.concepto}`, "eliminar");
  }

  function handlePresupuesto(valor: number) {
    actualizarPresupuesto(valor);
    mostrarToast(`Presupuesto actualizado a ${moneda(valor)}`, "exito");
  }

  if (!cargado) {
    return (
      <main className="flex min-h-screen items-center justify-center text-sm text-tinta-suave">
        Cargando...
      </main>
    );
  }

  return (
    <main className="sm:px-6 sm:py-10">
      <ToastContainer toasts={toasts} />

      <div className="hoja mx-auto min-h-screen max-w-5xl bg-hoja pb-12 pl-9 pr-4 pt-6 sm:min-h-0 sm:pl-[4.5rem] sm:pr-10 sm:pt-8">
        <header className="flex items-center justify-between gap-3">
          <h1 className="text-lg font-bold tracking-tight">Gestión de gastos</h1>
          <EstadoConexion enLinea={enLinea} />
        </header>

        <Resumen presupuesto={presupuesto} resumen={resumen} />

        <div className="mt-12 grid gap-12 border-t border-renglon pt-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <MovimientoForm onAgregar={handleAgregar} />
            <PresupuestoForm
              presupuesto={presupuesto}
              onGuardar={handlePresupuesto}
            />
            <div className="space-y-4 border-t border-renglon pt-8">
              <BotonNotificaciones
                permiso={permiso}
                onActivar={activarNotificaciones}
              />
              <InstallPrompt
                onInstalada={() =>
                  mostrarToast("Aplicación instalada", "exito")
                }
              />
            </div>
          </div>

          <ListaMovimientos
            movimientos={movimientos}
            onEliminar={handleEliminar}
          />
        </div>
      </div>
    </main>
  );
}