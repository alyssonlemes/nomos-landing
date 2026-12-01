import { BotaoContato } from "@/components/layout/BotaoContato";
import { TelaAcompanhamento } from "@/components/mockups/Telas";
import { Cena } from "@/components/motion/Cena";
import { Revelar } from "@/components/motion/Revelar";

const PILARES = ["Processos", "Prazos", "Jurimetria", "Atividades", "Dashboard"];

export function HeroSection() {
  return (
    <section id="topo" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgb(23_23_23/0.07),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgb(255_255_255/0.05),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl [&>*]:min-w-0 gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-32">
        <div>
          <Revelar>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-nm-muted">Gestão jurídica</p>
          </Revelar>
          <Revelar ordem={1}>
            <h1 className="mt-5 max-w-xl font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              O escritório em ordem, do primeiro despacho ao último prazo.
            </h1>
          </Revelar>
          <Revelar ordem={2}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-nm-muted sm:text-[17px]">
              O processo se preenche pelo número CNJ, publicações e andamentos chegam à ficha, os prazos são contados e a jurimetria estima quanto a
              tramitação ainda deve durar.
            </p>
          </Revelar>
          <Revelar ordem={3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BotaoContato />
              <a
                href="#funcionalidades"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-nm-line bg-nm-card px-6 text-sm font-semibold text-nm-ink transition-colors hover:border-nm-ink/40"
              >
                Conhecer o sistema
              </a>
            </div>
          </Revelar>
          <Revelar ordem={4}>
            <ul className="mt-12 hidden flex-wrap sm:flex gap-x-5 gap-y-2 text-[13px] text-nm-muted" aria-label="Módulos">
              {PILARES.map((p, i) => (
                <li key={p} className="flex items-center gap-5">
                  {i > 0 && <span className="size-1 rounded-full bg-nm-line" aria-hidden="true" />}
                  {p}
                </li>
              ))}
            </ul>
          </Revelar>
        </div>

        <Revelar ordem={2}>
          <Cena>
            <TelaAcompanhamento />
          </Cena>
        </Revelar>
      </div>
    </section>
  );
}
