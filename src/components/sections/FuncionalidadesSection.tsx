"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

import { TelaAtividades, TelaCadastro, TelaDashboard, TelaJurimetria, TelaPrazos } from "@/components/mockups/Telas";
import { Cena } from "@/components/motion/Cena";
import { Revelar } from "@/components/motion/Revelar";
import { RECURSOS } from "@/lib/conteudo";

const TELAS: Record<(typeof RECURSOS)[number]["id"], ComponentType> = {
  cadastro: TelaCadastro,
  prazos: TelaPrazos,
  jurimetria: TelaJurimetria,
  atividades: TelaAtividades,
  dashboard: TelaDashboard,
};

/**
 * Desktop: texto rola à esquerda e a tela do sistema fica fixa à direita,
 * trocando conforme o passo que cruza o meio da janela.
 * Mobile: cada passo traz a própria tela logo abaixo do texto.
 */
export function FuncionalidadesSection() {
  const [ativo, setAtivo] = useState(0);
  const passos = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // Ativo = último passo cujo topo já passou do meio da janela.
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const meio = window.innerHeight / 2;
      let indice = 0;
      passos.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= meio) indice = i;
      });
      setAtivo(indice);
    };
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <section id="funcionalidades" className="scroll-mt-16 border-t border-nm-line bg-nm-card">
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:pt-28">
        <Revelar>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-nm-muted">Funcionalidades</p>
        </Revelar>
        <Revelar ordem={1}>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
            Do número do processo à leitura da carteira.
          </h2>
        </Revelar>
      </div>

      <div className="mx-auto grid max-w-6xl [&>*]:min-w-0 gap-x-16 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:pb-10">
        <ol>
          {RECURSOS.map((recurso, i) => {
            const Tela = TELAS[recurso.id];
            const selecionado = ativo === i;
            return (
              <li
                key={recurso.id}
                ref={(el) => {
                  passos.current[i] = el;
                }}
                data-indice={i}
                className={`py-12 lg:flex lg:flex-col lg:justify-center lg:py-0 ${i === 0 ? "lg:min-h-[64vh]" : "lg:min-h-[78vh]"}`}
              >
                <div
                  className={`transition-opacity duration-500 motion-reduce:transition-none ${selecionado ? "lg:opacity-100" : "lg:opacity-35"}`}
                >
                  <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-nm-muted">
                    <span className="font-display text-base normal-case tracking-normal text-nm-ink tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-8 bg-nm-line" aria-hidden="true" />
                    {recurso.nome}
                  </p>
                  <h3 className="mt-5 max-w-md font-display text-2xl font-semibold leading-snug tracking-tight sm:text-[1.9rem]">
                    {recurso.titulo}
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-nm-muted">{recurso.texto}</p>
                </div>
                <Cena className="mt-8 lg:hidden">
                  <Tela />
                </Cena>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center pt-16">
            <div className="w-full">
              <div className="grid items-center">
              {RECURSOS.map((recurso, i) => {
                const Tela = TELAS[recurso.id];
                const selecionado = ativo === i;
                return (
                  <div
                    key={recurso.id}
                    aria-hidden={!selecionado}
                    className={`nm-troca [grid-area:1/1] ${
                      selecionado ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                  >
                    <Cena ativa={selecionado}>
                      <Tela />
                    </Cena>
                  </div>
                );
              })}
              </div>
              <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
                {RECURSOS.map((recurso, i) => (
                  <span
                    key={recurso.id}
                    className={`h-1 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                      ativo === i ? "w-6 bg-nm-ink" : "w-1.5 bg-nm-line"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
