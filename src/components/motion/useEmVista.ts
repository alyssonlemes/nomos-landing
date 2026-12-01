"use client";

import { useEffect, useRef, useState } from "react";

/** Fica `true` na primeira vez que o elemento entra na tela e não volta. */
export function useEmVista<T extends Element>(opcoes: IntersectionObserverInit = { threshold: 0.25 }) {
  const ref = useRef<T | null>(null);
  const [visivel, setVisivel] = useState(false);
  const { threshold, rootMargin } = opcoes;

  useEffect(() => {
    const el = ref.current;
    if (!el || visivel) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [visivel, threshold, rootMargin]);

  return { ref, visivel };
}
