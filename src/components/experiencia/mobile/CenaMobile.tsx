"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import type { IdMomento } from "./momentos";

type Navegador = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

const CELULAR = "(max-width: 767.98px)";

function suportaWebGL(): boolean {
  const nav = navigator as Navegador;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 3) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/**
 * Momento 3D do celular, embutido no fluxo da página (não fica fixo nem prende a rolagem).
 * A cena só existe enquanto o bloco está perto da tela; longe, é descartada.
 * Sem WebGL, mostra `alternativa`; com movimento reduzido, um quadro parado.
 */
export function CenaMobile({
  momento,
  className = "",
  rotulo,
  alternativa,
}: {
  momento: IdMomento;
  className?: string;
  rotulo: string;
  alternativa?: ReactNode;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [modo, setModo] = useState<"aguardando" | "3d" | "sem3d" | "desktop">("aguardando");
  const [perto, setPerto] = useState(false);
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    const celular = window.matchMedia(CELULAR);
    const avaliar = () => setModo(!celular.matches ? "desktop" : suportaWebGL() ? "3d" : "sem3d");
    avaliar();
    celular.addEventListener("change", avaliar);
    return () => celular.removeEventListener("change", avaliar);
  }, []);

  // monta perto da tela, desmonta longe dela
  useEffect(() => {
    if (modo !== "3d" || !caixa.current) return;
    const observador = new IntersectionObserver((e) => setPerto(e.some((x) => x.isIntersecting)), { rootMargin: "90% 0px" });
    observador.observe(caixa.current);
    return () => observador.disconnect();
  }, [modo]);

  useEffect(() => {
    if (modo !== "3d" || !perto || !canvas.current || !caixa.current) return;
    let limpar: (() => void) | undefined;
    let cancelado = false;
    const estatico = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("./motorMobile")
      .then(({ iniciarCenaMobile }) => {
        if (cancelado || !canvas.current || !caixa.current) return;
        limpar = iniciarCenaMobile(canvas.current, caixa.current, momento, {
          estatico,
          aoPrimeiroQuadro: () => setPronta(true),
        });
      })
      .catch(() => !cancelado && setModo("sem3d"));
    return () => {
      cancelado = true;
      limpar?.();
      setPronta(false);
    };
  }, [modo, perto, momento]);

  if (modo === "desktop") return null;
  if (modo === "sem3d") return alternativa ? <div className={`md:hidden ${className}`}>{alternativa}</div> : null;

  return (
    <div ref={caixa} className={`relative md:hidden ${className}`} role="img" aria-label={rotulo}>
      <canvas
        ref={canvas}
        className={`block h-full w-full transition-opacity duration-700 ${pronta ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
