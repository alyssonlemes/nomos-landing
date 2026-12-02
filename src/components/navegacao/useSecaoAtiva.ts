"use client";

import { useSyncExternalStore } from "react";

/**
 * Seção que ocupa a tela e progresso de leitura (0–1), num único ouvinte de scroll
 * compartilhado entre menu, índice lateral e barra de progresso.
 */
type Leitura = { ativa: string; progresso: number };

let atual: Leitura = { ativa: "hero", progresso: 0 };
const ouvintes = new Set<() => void>();
let quadro = 0;
let instalado = false;

function medir() {
  quadro = 0;
  const referencia = window.scrollY + window.innerHeight * 0.4;
  let ativa = "hero";
  document.querySelectorAll<HTMLElement>("[data-capitulo]").forEach((el) => {
    if (el.getBoundingClientRect().top + window.scrollY <= referencia) ativa = el.dataset.capitulo ?? ativa;
  });
  const maximo = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progresso = Math.min(1, Math.max(0, window.scrollY / maximo));
  if (ativa !== atual.ativa || Math.abs(progresso - atual.progresso) > 0.0005) {
    atual = { ativa, progresso };
    ouvintes.forEach((o) => o());
  }
}

function agendar() {
  if (!quadro) quadro = requestAnimationFrame(medir);
}

function inscrever(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  if (!instalado) {
    instalado = true;
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    agendar();
  }
  return () => {
    ouvintes.delete(ouvinte);
    if (ouvintes.size === 0 && instalado) {
      instalado = false;
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    }
  };
}

const inicial: Leitura = { ativa: "hero", progresso: 0 };

export function useLeitura(): Leitura {
  return useSyncExternalStore(
    inscrever,
    () => atual,
    () => inicial,
  );
}
