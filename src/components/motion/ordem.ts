import type { CSSProperties } from "react";

/** Posição da peça na sequência de montagem (atraso escalonado). */
export function ordem(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}
