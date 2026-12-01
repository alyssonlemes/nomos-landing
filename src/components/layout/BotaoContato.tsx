import { ArrowRight } from "lucide-react";

import { CONTATO_URL } from "@/lib/brand";

type Variante = "principal" | "claro" | "contorno";

const estilos: Record<Variante, string> = {
  principal: "bg-nm-accent text-nm-on-accent hover:bg-nm-accent-hover",
  claro: "bg-white text-nm-brand hover:bg-white/85",
  contorno: "border border-white/25 text-white hover:border-white/60",
};

export function BotaoContato({
  children = "Falar com o comercial",
  variante = "principal",
  compacto = false,
  className = "",
}: {
  children?: React.ReactNode;
  variante?: Variante;
  compacto?: boolean;
  className?: string;
}) {
  return (
    <a
      href={CONTATO_URL}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors ${
        compacto ? "min-h-11 px-4 text-[13px]" : "min-h-12 px-6 text-sm"
      } ${estilos[variante]} ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
      <span className="sr-only">(abre o seu aplicativo de e-mail)</span>
    </a>
  );
}
