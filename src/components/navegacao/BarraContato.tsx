"use client";

import { BotaoContato } from "@/components/layout/BotaoContato";
import { useLeitura } from "@/components/navegacao/useSecaoAtiva";

/**
 * Contato fixo no rodapé do celular, ao alcance do polegar. Fica escondido na
 * abertura (o hero já tem o botão) e no bloco de contato (para não repetir).
 */
export function BarraContato() {
  const { ativa } = useLeitura();
  const visivel = ativa !== "hero" && ativa !== "contato";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-nm-surface via-nm-surface/95 to-transparent px-4 pb-[max(env(safe-area-inset-bottom),0.875rem)] pt-6 transition-[transform,opacity] duration-500 ease-out md:hidden ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <BotaoContato className="w-full shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]">Falar com o comercial</BotaoContato>
    </div>
  );
}
