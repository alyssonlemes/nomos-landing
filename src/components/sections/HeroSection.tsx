import { CenaMobile } from "@/components/experiencia/mobile/CenaMobile";
import { BotaoContato } from "@/components/layout/BotaoContato";
import { TelaAcompanhamento } from "@/components/mockups/Telas";
import { Cena } from "@/components/motion/Cena";
import { Revelar } from "@/components/motion/Revelar";

const PILARES = ["Processos", "Prazos", "Atividades", "Jurimetria", "Dashboard"];

/**
 * Abertura. Desktop/tablet com a cena 3D: a caneta ocupa a metade direita e o texto a esquerda;
 * sem ela, a ficha do processo aparece no lugar. Celular: a caneta numa faixa no alto
 * (cena leve embutida) e o texto com o botão na primeira dobra.
 */
export function HeroSection() {
  return (
    <section id="topo" data-capitulo="hero" className="nm-hero relative flex min-h-[100svh] items-start overflow-hidden pb-10 pt-16 sm:items-center sm:pb-16 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgb(23_23_23/0.07),transparent_65%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-2 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 [&>*]:min-w-0">
        <CenaMobile
          momento="abertura"
          rotulo="Caneta-tinteiro do Nomos girando enquanto a página rola"
          className="-mx-4 h-[27svh]"
          alternativa={
            <Cena>
              <TelaAcompanhamento />
            </Cena>
          }
        />
        <div className="nm-hero-texto">
          <Revelar>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-nm-muted">Nomos · Gestão jurídica</p>
          </Revelar>
          <Revelar ordem={1}>
            <h1 className="mt-4 max-w-xl font-display text-[2.3rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:mt-6 sm:text-6xl lg:text-[4.4rem]">
              O escritório em ordem, do primeiro despacho ao último prazo.
            </h1>
          </Revelar>
          <Revelar ordem={2}>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-nm-muted sm:mt-7 sm:text-[17px]">
              <span className="md:hidden">Processos pelo número CNJ, prazos contados e jurimetria sobre o tempo de tramitação.</span>
              <span className="hidden md:inline">
                O processo se preenche pelo número CNJ, publicações e andamentos chegam à ficha, os prazos são contados e a jurimetria estima quanto a
                tramitação ainda deve durar.
              </span>
            </p>
          </Revelar>
          <Revelar ordem={3}>
            <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <BotaoContato />
              <a
                href="#cadastro"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-nm-line bg-nm-card/80 px-6 text-sm font-semibold text-nm-ink backdrop-blur transition-colors hover:border-nm-ink/40"
              >
                Conhecer o sistema
              </a>
            </div>
          </Revelar>
          <Revelar ordem={4}>
            <ul className="mt-14 hidden flex-wrap gap-x-5 gap-y-2 text-[13px] text-nm-muted sm:flex" aria-label="Módulos">
              {PILARES.map((p, i) => (
                <li key={p} className="flex items-center gap-5">
                  {i > 0 && <span className="size-1 rounded-full bg-nm-line" aria-hidden="true" />}
                  {p}
                </li>
              ))}
            </ul>
          </Revelar>
        </div>

        <Revelar ordem={2} className="nm-so-estatico max-md:hidden">
          <Cena>
            <TelaAcompanhamento />
          </Cena>
        </Revelar>
      </div>
    </section>
  );
}
