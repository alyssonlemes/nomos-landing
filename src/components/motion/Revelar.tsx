"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";

import { useEmVista } from "@/components/motion/useEmVista";

type Props = {
  children: ReactNode;
  como?: ElementType;
  ordem?: number;
  className?: string;
};

/** Surge com um deslocamento curto quando entra na tela. */
export function Revelar({ children, como: Tag = "div", ordem = 0, className = "" }: Props) {
  const { ref, visivel } = useEmVista<HTMLElement>({ threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  return (
    <Tag ref={ref} data-revelar="" data-visivel={visivel} style={{ "--i": ordem } as CSSProperties} className={className}>
      {children}
    </Tag>
  );
}
