import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { EVENTO_SINCRONIZAR } from "@/lib/navegacao";

import { criarPalco } from "./cena/palco";
import { ESTADO_INICIAL } from "./estado";
import { montarLinhaDoTempo } from "./linhaDoTempo";

gsap.registerPlugin(ScrollTrigger);

const LARGURA_MOBILE = 1024;

/**
 * Liga a cena ao canvas e ao scroll. Renderiza só quando o estado muda
 * (scroll ou redimensionamento). Devolve a função de limpeza.
 */
export function iniciarExperiencia(canvas: HTMLCanvasElement, aoPrimeiroQuadro: () => void) {
  const leve = window.innerWidth < LARGURA_MOBILE || (navigator.hardwareConcurrency ?? 8) <= 4;
  const palco = criarPalco(canvas, leve ? "leve" : "alta");
  const estado = { ...ESTADO_INICIAL };
  const dpr = Math.min(window.devicePixelRatio || 1, leve ? 1.25 : 1.5);

  let sujo = true;
  let primeiro = true;
  const marcar = () => {
    sujo = true;
  };

  const ajustarTamanho = () => {
    palco.redimensionar(canvas.clientWidth, canvas.clientHeight, dpr);
    marcar();
  };
  ajustarTamanho();

  const quadro = () => {
    if (!sujo) return;
    sujo = false;
    palco.aplicar(estado);
    palco.renderizar();
    if (primeiro) {
      primeiro = false;
      aoPrimeiroQuadro();
    }
  };
  gsap.ticker.add(quadro);

  let linha = montarLinhaDoTempo(estado, { mobile: window.innerWidth < LARGURA_MOBILE, aoAtualizar: marcar });

  // Reconstrói a timeline quando a largura ou a altura do documento mudam
  // (fontes carregando, FAQ aberto, rotação). A barra de endereço do mobile só redimensiona o canvas.
  let ultimaLargura = window.innerWidth;
  let ultimaAltura = document.documentElement.scrollHeight;
  let espera = 0;
  const reconstruir = () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(() => {
      linha.destruir();
      ScrollTrigger.refresh();
      linha = montarLinhaDoTempo(estado, { mobile: window.innerWidth < LARGURA_MOBILE, aoAtualizar: marcar });
    }, 180);
  };
  const aoRedimensionar = () => {
    ajustarTamanho();
    if (window.innerWidth !== ultimaLargura) {
      ultimaLargura = window.innerWidth;
      reconstruir();
    }
  };
  const observador = new ResizeObserver(() => {
    const altura = document.documentElement.scrollHeight;
    if (Math.abs(altura - ultimaAltura) > 2) {
      ultimaAltura = altura;
      reconstruir();
    }
  });
  observador.observe(document.body);

  window.addEventListener("resize", aoRedimensionar);
  // navegação por menu (corte): coloca a cena direto no estado do destino, sem atravessar os capítulos
  const sincronizar = () => {
    linha.sincronizar();
    quadro();
  };
  window.addEventListener(EVENTO_SINCRONIZAR, sincronizar);

  // gancho de inspeção, só em desenvolvimento
  const depuracao = window as Window & { __nomos3d?: { sincronizar: () => void; colisoes: () => string[] } };
  if (process.env.NODE_ENV !== "production") {
    depuracao.__nomos3d = {
      sincronizar,
      colisoes: () => palco.colisoes(),
    };
  }

  return () => {
    window.clearTimeout(espera);
    observador.disconnect();
    window.removeEventListener("resize", aoRedimensionar);
    window.removeEventListener(EVENTO_SINCRONIZAR, sincronizar);
    gsap.ticker.remove(quadro);
    delete depuracao.__nomos3d;
    linha.destruir();
    palco.descartar();
  };
}
