import { Plus } from "lucide-react";

import { Revelar } from "@/components/motion/Revelar";
import { PERGUNTAS } from "@/lib/conteudo";

export function FaqSection() {
  return (
    <section id="faq" data-capitulo="faq" className="relative scroll-mt-16 border-t border-nm-line bg-nm-card py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl [&>*]:min-w-0 gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Revelar>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-nm-muted">Perguntas</p>
          </Revelar>
          <Revelar ordem={1}>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">Antes de conversarmos.</h2>
          </Revelar>
        </div>
        <Revelar ordem={2}>
          <div className="divide-y divide-nm-line border-y border-nm-line">
            {PERGUNTAS.map((item) => (
              <details key={item.pergunta} className="group py-1">
                <summary className="flex min-h-14 list-none items-center justify-between gap-6 py-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  {item.pergunta}
                  <Plus
                    className="size-4 shrink-0 text-nm-muted transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-xl pb-5 text-sm leading-relaxed text-nm-muted">{item.resposta}</p>
              </details>
            ))}
          </div>
        </Revelar>
      </div>
    </section>
  );
}
