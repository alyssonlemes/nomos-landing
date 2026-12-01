import { BotaoContato } from "@/components/layout/BotaoContato";
import { Revelar } from "@/components/motion/Revelar";
import { CONTACT_EMAIL } from "@/lib/brand";

export function CtaSection() {
  return (
    <section id="contato" className="px-4 py-20 sm:px-6 lg:py-24">
      <Revelar>
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-nm-brand px-6 py-16 text-white sm:px-14 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Comercial</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
            Vamos apresentar o Nomos ao seu escritório.
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
            Escreva para nós. Marcamos uma conversa curta para entender a rotina do escritório e mostrar o sistema funcionando.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <BotaoContato variante="claro">Falar com o comercial</BotaoContato>
            <span className="break-all text-sm text-white/55">{CONTACT_EMAIL}</span>
          </div>
        </div>
      </Revelar>
    </section>
  );
}
