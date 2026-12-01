import { BotaoContato } from "@/components/layout/BotaoContato";
import { Revelar } from "@/components/motion/Revelar";
import { Capitulo } from "@/components/sections/Capitulo";
import { CONTACT_EMAIL, CONTATO_URL } from "@/lib/brand";

/** Encerramento: a cena tampa a caneta sobre o documento assinado; aqui, o convite. */
export function CtaSection() {
  return (
    <Capitulo
      id="contato"
      rotulo="Comercial"
      titulo="Vamos apresentar o Nomos ao seu escritório."
      texto="Escreva para nós. Marcamos uma conversa curta para entender a rotina do escritório e mostrar o sistema funcionando."
      duracao="175vh"
      extra={
        <Revelar ordem={3}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <BotaoContato>Falar com o comercial</BotaoContato>
            <a href={CONTATO_URL} className="break-all text-sm text-nm-muted hover:text-nm-ink">
              {CONTACT_EMAIL}
            </a>
          </div>
        </Revelar>
      }
    />
  );
}
