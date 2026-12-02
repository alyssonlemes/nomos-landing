"use client";

import { useLeitura } from "@/components/navegacao/useSecaoAtiva";
import { SECOES } from "@/lib/conteudo";

/**
 * Índice dos capítulos na borda direita (desktop). Aparece depois da abertura;
 * o capítulo atual ganha traço longo e nome. Cada item navega com a mesma
 * transição controlada do menu.
 */
export function IndiceLateral() {
  const { ativa } = useLeitura();
  const visivel = ativa !== "hero";

  return (
    <nav
      aria-label="Capítulos"
      className={`fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${
        visivel ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ol className="flex flex-col items-end gap-1">
        {SECOES.map((item) => {
          const atual = ativa === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={atual ? "true" : undefined}
                className="group flex h-7 items-center justify-end gap-3"
              >
                <span
                  className={`whitespace-nowrap text-[11px] font-medium tracking-wide transition-all duration-300 ${
                    atual
                      ? "translate-x-0 text-nm-ink opacity-100"
                      : "translate-x-1 text-nm-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {item.numero ? `${item.numero} · ` : ""}
                  {item.rotulo}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-px transition-all duration-500 ease-out ${
                    atual ? "w-8 bg-nm-ink" : "w-3.5 bg-nm-muted/50 group-hover:w-5 group-hover:bg-nm-ink/70"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
