"use client";

import { useEffect, useRef, useState } from "react";

type Navegador = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** Largura a partir da qual a narrativa 3D de fundo (fixa) é usada. */
export const LARGURA_NARRATIVA = "(min-width: 768px)";

/** Decide se o aparelho comporta a cena 3D. Sem isso, a página fica na versão estática. */
export function podeRenderizar3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navegador;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 3) return false;
  try {
    const teste = document.createElement("canvas");
    return Boolean(teste.getContext("webgl2"));
  } catch {
    return false;
  }
}

/**
 * Canvas fixo atrás do conteúdo, carregado sob demanda (Three.js e GSAP vêm em
 * chunk separado). Com movimento reduzido, sem WebGL2 ou em aparelho fraco, não
 * monta nada e a página mostra as telas estáticas do sistema.
 */
export function Experiencia3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ativa, setAtiva] = useState(false);
  const [pronta, setPronta] = useState(false);

  // Abaixo de 768 px o celular tem a própria versão (cenas leves embutidas, ver CenaMobile).
  useEffect(() => {
    if (!podeRenderizar3D()) return;
    const largura = window.matchMedia(LARGURA_NARRATIVA);
    const avaliar = () => setAtiva(largura.matches);
    avaliar();
    largura.addEventListener("change", avaliar);
    return () => largura.removeEventListener("change", avaliar);
  }, []);

  useEffect(() => {
    if (!ativa || !canvasRef.current) return;
    const raiz = document.documentElement;
    raiz.classList.add("nm-3d");
    let limpar: (() => void) | undefined;
    let cancelado = false;

    // qualquer falha (chunk que não carrega, contexto WebGL negado) volta à versão estática
    const desistir = () => {
      if (cancelado) return;
      raiz.classList.remove("nm-3d");
      setAtiva(false);
    };
    const carregar = () =>
      import("./motor")
        .then(({ iniciarExperiencia }) => {
          if (cancelado || !canvasRef.current) return;
          limpar = iniciarExperiencia(canvasRef.current, () => setPronta(true));
        })
        .catch(desistir);

    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    if (idle) idle(() => void carregar(), { timeout: 900 });
    else window.setTimeout(() => void carregar(), 120);

    // movimento reduzido ativado depois do carregamento: volta para a versão estática
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
    const aoMudar = () => {
      if (consulta.matches) setAtiva(false);
    };
    consulta.addEventListener("change", aoMudar);

    return () => {
      cancelado = true;
      consulta.removeEventListener("change", aoMudar);
      limpar?.();
      raiz.classList.remove("nm-3d");
      setPronta(false);
    };
  }, [ativa]);

  if (!ativa) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh]">
      <canvas
        ref={canvasRef}
        className={`block h-full w-full transition-opacity duration-1000 ${pronta ? "opacity-100" : "opacity-0"}`}
      />
      {/* véu à esquerda no desktop: o texto nunca disputa com a cena */}
      <div className="absolute inset-y-0 left-0 hidden w-[56%] bg-[linear-gradient(90deg,var(--nm-surface)_0%,color-mix(in_srgb,var(--nm-surface)_88%,transparent)_45%,color-mix(in_srgb,var(--nm-surface)_40%,transparent)_75%,transparent_100%)] lg:block" />
    </div>
  );
}
