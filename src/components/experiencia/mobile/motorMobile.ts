import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { criarPalco, type Palco } from "../cena/palco";
import { ESTADO_INICIAL, type Estado } from "../estado";
import { criarMomento, poseEstatica, type IdMomento } from "./momentos";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cenas 3D leves do celular.
 *
 * Um único palco WebGL (modo leve: sem sombras, rede menor) é criado uma vez e
 * compartilhado pelos momentos da página. Cada momento desenha nele e copia o
 * quadro para o próprio canvas 2D. Assim, nenhum shader, textura ou ambiente de
 * luz é recriado no meio da rolagem (era isso que causava trancos).
 */

const DPR_MAXIMO = 1.5;
/** depois que nenhum momento usa o palco, espera antes de liberar a GPU */
const LIBERAR_APOS_MS = 120_000;

type Compartilhado = { palco: Palco; canvasGL: HTMLCanvasElement; usos: number; largura: number; altura: number; dpr: number };

let compartilhado: Compartilhado | null = null;
let liberacao = 0;

function obterPalco(): Compartilhado {
  window.clearTimeout(liberacao);
  if (!compartilhado) {
    const canvasGL = document.createElement("canvas");
    const palco = criarPalco(canvasGL, "leve");
    palco.redimensionar(64, 64, 1);
    const tudo = { ...ESTADO_INICIAL, livros: 1, rede: 1, linha: 1, decorrido: 0.5, escrita: 1, tampa: 1 };
    palco.aquecer([
      { ...tudo, folhas: 1.5 },
      { ...tudo, folhas: 4.6 },
      { ...tudo, folhas: 5 },
    ]);
    compartilhado = { palco, canvasGL, usos: 0, largura: 0, altura: 0, dpr: 1 };
  }
  compartilhado.usos++;
  return compartilhado;
}

function devolverPalco() {
  if (!compartilhado) return;
  compartilhado.usos--;
  if (compartilhado.usos > 0) return;
  window.clearTimeout(liberacao);
  liberacao = window.setTimeout(() => {
    if (compartilhado && compartilhado.usos <= 0) {
      compartilhado.palco.descartar();
      compartilhado = null;
    }
  }, LIBERAR_APOS_MS);
}

/**
 * Liga um momento ao seu canvas 2D e ao bloco `gatilho`. Com `estatico`, desenha
 * uma única pose sem ligar ao scroll. Devolve a função de limpeza.
 */
export function iniciarCenaMobile(
  canvas: HTMLCanvasElement,
  gatilho: HTMLElement,
  id: IdMomento,
  opcoes: { estatico: boolean; aoPrimeiroQuadro: () => void },
) {
  const recurso = obterPalco();
  const ctx = canvas.getContext("2d");
  const momento = criarMomento(id);
  const estado: Estado = { ...momento.etapas[0].pose };
  const dpr = Math.min(window.devicePixelRatio || 1, DPR_MAXIMO);

  let sujo = true;
  let visivel = true;
  let primeiro = true;
  let largura = 1;
  let altura = 1;
  const marcar = () => {
    sujo = true;
  };

  const ajustar = () => {
    largura = Math.max(1, canvas.clientWidth);
    altura = Math.max(1, canvas.clientHeight);
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    marcar();
  };
  ajustar();
  const tamanho = new ResizeObserver(ajustar);
  tamanho.observe(canvas);

  // pausa quando o canvas sai da tela
  const visibilidade = new IntersectionObserver(
    (entradas) => {
      visivel = entradas.some((e) => e.isIntersecting);
      if (visivel) marcar();
    },
    { rootMargin: "80px 0px" },
  );
  visibilidade.observe(canvas);

  const quadro = () => {
    if (!sujo || !visivel || !ctx || !compartilhado) return;
    sujo = false;
    const p = compartilhado;
    // o palco é um só: ajusta ao tamanho deste quadro quando ele muda
    if (p.largura !== largura || p.altura !== altura || p.dpr !== dpr) {
      p.palco.redimensionar(largura, altura, dpr);
      p.largura = largura;
      p.altura = altura;
      p.dpr = dpr;
    }
    p.palco.aplicar(estado);
    p.palco.renderizar();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(p.canvasGL, 0, 0, canvas.width, canvas.height);
    if (primeiro) {
      primeiro = false;
      opcoes.aoPrimeiroQuadro();
    }
  };
  gsap.ticker.add(quadro);

  let gatilhoScroll: ScrollTrigger | undefined;
  let tl: gsap.core.Timeline | undefined;

  if (opcoes.estatico) {
    Object.assign(estado, poseEstatica(momento));
  } else {
    tl = gsap.timeline({ paused: true, onUpdate: marcar });
    let t = 0;
    for (let i = 1; i < momento.etapas.length; i++) {
      const { pose, peso } = momento.etapas[i];
      tl.fromTo(estado, { ...momento.etapas[i - 1].pose }, { ...pose, duration: peso, ease: "sine.inOut", immediateRender: false }, t);
      t += peso;
    }
    gatilhoScroll = ScrollTrigger.create({
      trigger: gatilho,
      start: momento.inicio,
      end: momento.fim,
      scrub: 0.8,
      animation: tl,
    });
    tl.progress(gatilhoScroll.progress);
  }
  marcar();

  return () => {
    gsap.ticker.remove(quadro);
    gatilhoScroll?.kill();
    tl?.kill();
    tamanho.disconnect();
    visibilidade.disconnect();
    devolverPalco();
    void recurso;
  };
}
