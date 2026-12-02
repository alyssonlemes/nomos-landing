"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BotaoContato } from "@/components/layout/BotaoContato";
import { BrandMark } from "@/components/layout/BrandMark";
import { useLeitura } from "@/components/navegacao/useSecaoAtiva";
import { SECOES } from "@/lib/conteudo";
import { instalarNavegacao, irPara } from "@/lib/navegacao";

const FUNCIONALIDADES = SECOES.filter((s) => s.grupo === "funcionalidades");
const IDS_FUNCIONALIDADES = new Set<string>(FUNCIONALIDADES.map((s) => s.id));
const LINKS = [
  { id: "equipe", rotulo: "Equipe" },
  { id: "faq", rotulo: "Perguntas" },
  { id: "contato", rotulo: "Contato" },
];

export function Navbar() {
  const { ativa, progresso } = useLeitura();
  const [painel, setPainel] = useState(false);
  const [mobile, setMobile] = useState(false);
  const cabecalho = useRef<HTMLElement>(null);
  const fecharPainel = useRef<number>(0);
  // aberto pelo mouse: o clique no mesmo botão não deve fechar logo em seguida
  const pairando = useRef(false);

  useEffect(() => instalarNavegacao(), []);

  // fecha o painel com Esc ou clique fora
  useEffect(() => {
    if (!painel) return;
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setPainel(false);
    const aoClicar = (e: MouseEvent) => {
      if (!cabecalho.current?.contains(e.target as Node)) setPainel(false);
    };
    window.addEventListener("keydown", aoTeclar);
    document.addEventListener("mousedown", aoClicar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("mousedown", aoClicar);
    };
  }, [painel]);

  // menu mobile: trava o scroll da página enquanto aberto
  useEffect(() => {
    if (!mobile) return;
    const raiz = document.documentElement;
    const anterior = raiz.style.overflow;
    raiz.style.overflow = "hidden";
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setMobile(false);
    window.addEventListener("keydown", aoTeclar);
    return () => {
      raiz.style.overflow = anterior;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [mobile]);

  const abrirPainel = () => {
    pairando.current = true;
    window.clearTimeout(fecharPainel.current);
    setPainel(true);
  };
  const adiarFechamento = () => {
    pairando.current = false;
    fecharPainel.current = window.setTimeout(() => setPainel(false), 160);
  };

  const navegarMobile = (id: string) => {
    setMobile(false);
    // espera o menu sair de cena antes de navegar
    window.setTimeout(() => void irPara(id), 280);
  };

  const emFuncionalidades = IDS_FUNCIONALIDADES.has(ativa);

  return (
    <header ref={cabecalho} className="fixed inset-x-0 top-0 z-40 bg-nm-brand text-white">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <a href="#topo" aria-label="Nomos — início" className="shrink-0">
          <BrandMark clara />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
          <div onMouseEnter={abrirPainel} onMouseLeave={adiarFechamento}>
            <button
              type="button"
              aria-expanded={painel}
              aria-controls="painel-funcionalidades"
              onClick={() => setPainel((v) => (pairando.current ? true : !v))}
              className={`group relative inline-flex min-h-11 items-center gap-1.5 px-3.5 text-[13px] font-medium transition-colors ${
                emFuncionalidades || painel ? "text-white" : "text-white/65 hover:text-white"
              }`}
            >
              Funcionalidades
              <ChevronDown className={`size-3.5 transition-transform duration-300 ${painel ? "rotate-180" : ""}`} aria-hidden="true" />
              <Sublinhado ativo={emFuncionalidades} />
            </button>
          </div>
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={ativa === link.id ? "true" : undefined}
              className={`relative inline-flex min-h-11 items-center px-3.5 text-[13px] font-medium transition-colors ${
                ativa === link.id ? "text-white" : "text-white/65 hover:text-white"
              }`}
            >
              {link.rotulo}
              <Sublinhado ativo={ativa === link.id} />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <BotaoContato variante="claro" compacto>
            Falar com o comercial
          </BotaoContato>
        </div>

        <button
          type="button"
          onClick={() => setMobile((v) => !v)}
          aria-label={mobile ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobile}
          aria-controls="menu-mobile"
          className="inline-flex size-11 items-center justify-center rounded-xl text-white lg:hidden"
        >
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* painel de funcionalidades (desktop) */}
      <div
        id="painel-funcionalidades"
        onMouseEnter={abrirPainel}
        onMouseLeave={adiarFechamento}
        className={`absolute inset-x-0 top-full hidden border-t border-white/10 bg-nm-brand shadow-[0_24px_40px_-24px_rgba(0,0,0,0.6)] transition-[opacity,transform,visibility] duration-300 ease-out lg:block ${
          painel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-x-6 gap-y-1 px-6 pb-7 pt-5">
          {FUNCIONALIDADES.map((item) => {
            const atual = ativa === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setPainel(false)}
                aria-current={atual ? "true" : undefined}
                className={`group flex items-start gap-4 rounded-xl px-3 py-3.5 transition-colors ${
                  atual ? "bg-white/[0.07]" : "hover:bg-white/[0.05]"
                }`}
              >
                <span className="pt-0.5 font-display text-[15px] tabular-nums text-white/45 transition-colors group-hover:text-white/80">
                  {item.numero}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{item.rotulo}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-white/55">{item.resumo}</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* progresso da leitura */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" aria-hidden="true">
        <div className="h-full origin-left bg-white/70" style={{ transform: `scaleX(${progresso})` }} />
      </div>

      {/* menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-nm-brand transition-[opacity,visibility] duration-300 lg:hidden ${
          mobile ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Seções" className="px-6 pb-10 pt-4">
          <p className="pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">Funcionalidades</p>
          <ul>
            {SECOES.map((item, i) => {
              const atual = ativa === item.id;
              return (
                <li
                  key={item.id}
                  className={`border-b border-white/10 transition-[opacity,transform] duration-500 ease-out ${
                    mobile ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  } ${item.id === "equipe" ? "mt-6 border-t" : ""}`}
                  style={{ transitionDelay: mobile ? `${60 + i * 35}ms` : "0ms" }}
                >
                  <button
                    type="button"
                    onClick={() => navegarMobile(item.id)}
                    aria-current={atual ? "true" : undefined}
                    className="flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className="w-6 shrink-0 font-display text-sm tabular-nums text-white/40">{item.numero ?? ""}</span>
                    <span className="flex-1">
                      <span className={`block font-display text-[1.35rem] leading-tight ${atual ? "text-white" : "text-white/85"}`}>
                        {item.rotulo}
                      </span>
                      <span className="mt-1 block text-[13px] text-white/50">{item.resumo}</span>
                    </span>
                    {atual && <span className="size-1.5 shrink-0 self-center rounded-full bg-white" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
          <div
            className={`mt-8 transition-[opacity,transform] duration-500 ease-out ${mobile ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            style={{ transitionDelay: mobile ? "420ms" : "0ms" }}
          >
            <BotaoContato variante="claro" className="w-full">
              Falar com o comercial
            </BotaoContato>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Sublinhado({ ativo }: { ativo: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-3.5 bottom-2 h-px origin-left bg-white transition-transform duration-500 ease-out ${
        ativo ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}
