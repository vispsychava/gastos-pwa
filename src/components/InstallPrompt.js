"use client";

import { useState, useEffect } from "react";

export default function InstallPrompt({ onInstalada }) {
  const [eventoInstalacion, setEventoInstalacion] = useState(null);
  const [instalada, setInstalada] = useState(false);
  const [esIOS, setEsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    if (standalone) setInstalada(true);

    const ua = window.navigator.userAgent;
    setEsIOS(/iphone|ipad|ipod/i.test(ua));

    const alPrompt = (e) => {
      e.preventDefault();
      setEventoInstalacion(e);
    };

    const alInstalar = () => {
      setInstalada(true);
      setEventoInstalacion(null);
      if (onInstalada) onInstalada();
    };

    window.addEventListener("beforeinstallprompt", alPrompt);
    window.addEventListener("appinstalled", alInstalar);

    return () => {
      window.removeEventListener("beforeinstallprompt", alPrompt);
      window.removeEventListener("appinstalled", alInstalar);
    };
  }, [onInstalada]);

  async function instalar() {
    if (!eventoInstalacion) return;
    eventoInstalacion.prompt();
    await eventoInstalacion.userChoice;
    setEventoInstalacion(null);
  }

  if (instalada) return null;

  if (eventoInstalacion) {
    return (
      <button
        onClick={instalar}
        className="w-full bg-tinta px-4 py-3 text-sm font-bold text-hoja transition-opacity hover:opacity-90 active:translate-y-px"
      >
        Instalar aplicación
      </button>
    );
  }

  if (esIOS) {
    return (
      <p className="text-sm text-tinta-suave">
        Para instalar en iPhone, toca <strong>Compartir</strong> y elige{" "}
        <strong>Agregar a pantalla de inicio</strong>.
      </p>
    );
  }

  return null;
}