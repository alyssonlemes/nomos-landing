import type { CSSProperties, ReactNode } from "react";

import { Cena } from "@/components/motion/Cena";
import { Revelar } from "@/components/motion/Revelar";

/**
 * Seção-capítulo da narrativa.
 * - Com a cena 3D (desktop): o texto fica fixo à esquerda enquanto a cena evolui à
 *   direita; a altura da seção (`duracao`) define quanto scroll o capítulo dura.
 * - Com a cena 3D (mobile): um respiro no topo deixa a cena à vista e o conteúdo
 *   sobe num painel legível.
 * - Sem 3D (movimento reduzido, aparelho fraco): duas colunas, texto e tela do sistema.
 */
export function Capitulo({
  id,
  ancora,
  numero,
  rotulo,
  titulo,
  texto,
  textoCurto,
  tela,
  cenaMobile,
  extra,
  duracao = "175vh",
}: {
  id: string;
  ancora?: string;
  numero?: string;
  rotulo: string;
  titulo: string;
  texto: string;
  /** versão enxuta do texto para o celular */
  textoCurto?: string;
  tela?: ReactNode;
  /** momento 3D do celular, entre o texto e a tela do sistema */
  cenaMobile?: ReactNode;
  extra?: ReactNode;
  duracao?: string;
}) {
  return (
    <section
      id={ancora ?? id}
      data-capitulo={id}
      className="nm-capitulo relative scroll-mt-16"
      style={{ "--duracao": duracao } as CSSProperties}
    >
      <div className="nm-respiro" aria-hidden="true" />
      <div className="nm-fixo mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nm-grade w-full py-16 lg:py-24">
          <div className="nm-painel">
            <Revelar>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-nm-muted">
                {numero && (
                  <span className="font-display text-base normal-case tracking-normal text-nm-ink tabular-nums">{numero}</span>
                )}
                {numero && <span className="h-px w-8 bg-nm-line" aria-hidden="true" />}
                {rotulo}
              </p>
            </Revelar>
            <Revelar ordem={1}>
              <h2 className="mt-4 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:mt-5 sm:text-[2.6rem]">{titulo}</h2>
            </Revelar>
            <Revelar ordem={2}>
              <p className="mt-4 text-[15px] leading-relaxed text-nm-muted sm:mt-5 sm:text-base">
                {textoCurto ? (
                  <>
                    <span className="md:hidden">{textoCurto}</span>
                    <span className="hidden md:inline">{texto}</span>
                  </>
                ) : (
                  texto
                )}
              </p>
            </Revelar>
            {extra}
          </div>
          {cenaMobile}
          {tela && (
            <Revelar ordem={3} className="nm-tela">
              <Cena>{tela}</Cena>
            </Revelar>
          )}
        </div>
      </div>
    </section>
  );
}
