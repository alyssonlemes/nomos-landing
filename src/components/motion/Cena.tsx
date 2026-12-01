"use client";

import type { ReactNode } from "react";

import { useEmVista } from "@/components/motion/useEmVista";

/**
 * Container de um mockup. As peças internas (`.nm-peca`, `.nm-barra`...) se
 * montam quando `ativa` vira true. Sem `ativa`, ativa sozinha ao entrar na tela.
 */
export function Cena({ children, ativa, className = "" }: { children: ReactNode; ativa?: boolean; className?: string }) {
  const { ref, visivel } = useEmVista<HTMLDivElement>({ threshold: 0.35 });
  return (
    <div ref={ref} data-cena="" data-ativa={ativa ?? visivel} className={className}>
      {children}
    </div>
  );
}
