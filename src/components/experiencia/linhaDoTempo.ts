import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { completar, ESTADO_INICIAL, type Estado } from "./estado";
import { adaptarMobile, ROTEIRO } from "./roteiro";

gsap.registerPlugin(ScrollTrigger);

type Marco = { em: number; pose: Estado; transicao: boolean; ease?: string };

/**
 * Converte o roteiro em marcos posicionados em pixels de rolagem, a partir da
 * posição real de cada seção `[data-capitulo]`.
 * - transição para o capítulo: enquanto a seção sobe de 100% a 5% da tela;
 * - dentro do capítulo: do topo da seção até o fim dela sair da tela.
 */
function calcularMarcos(mobile: boolean): Marco[] {
  const vh = window.innerHeight;
  const rolagem = window.scrollY;
  const marcos: Marco[] = [];
  let atual = { ...ESTADO_INICIAL };
  // garante segmentos em sequência, sem sobreposição entre tweens
  let cursor = 0;
  const segmento = (inicio: number, fim: number) => {
    const de = Math.max(inicio, cursor);
    const ate = Math.max(fim, de + 1);
    cursor = ate;
    return [de, ate] as const;
  };

  ROTEIRO.forEach((cap, i) => {
    const secao = document.querySelector<HTMLElement>(`[data-capitulo="${cap.id}"]`);
    if (!secao) return;
    const caixa = secao.getBoundingClientRect();
    const topo = caixa.top + rolagem;
    const ajustar = mobile ? adaptarMobile : (p: typeof cap.entrada) => p;
    const extraEntrada = mobile ? cap.mobile?.entrada ?? {} : {};
    const extraSaida = mobile ? cap.mobile?.saida ?? {} : {};

    const entrada = completar(atual, { ...ajustar(cap.entrada), ...extraEntrada });
    if (i === 0) {
      atual = entrada;
      marcos.push({ em: 0, pose: entrada, transicao: true }, { em: 0, pose: entrada, transicao: true });
    } else {
      const [de, ate] = segmento(topo - vh * 1.0, topo - vh * 0.05);
      if (cap.ponte) {
        const meio = (de + ate) / 2;
        const ponte = completar(atual, ajustar(cap.ponte));
        // acelera até a ponte e desacelera depois dela: o movimento não para no meio
        marcos.push({ em: de, pose: atual, transicao: true, ease: "sine.in" }, { em: meio, pose: ponte, transicao: true });
        marcos.push({ em: meio, pose: ponte, transicao: true, ease: "sine.out" }, { em: ate, pose: entrada, transicao: true });
      } else {
        marcos.push({ em: de, pose: atual, transicao: true }, { em: ate, pose: entrada, transicao: true });
      }
      atual = entrada;
    }

    if (cap.saida) {
      const saida = completar(atual, { ...ajustar(cap.saida), ...extraSaida });
      const fimDesejado = i === 0 ? topo + caixa.height * 0.45 : topo + caixa.height - vh * 0.95;
      const [de, ate] = segmento(i === 0 ? 0 : topo - vh * 0.05, fimDesejado);
      marcos.push({ em: de, pose: atual, transicao: false }, { em: ate, pose: saida, transicao: false });
      atual = saida;
    }
  });
  return marcos;
}

/**
 * Monta a timeline principal (duração = pixels de rolagem) e liga ao ScrollTrigger com scrub.
 * A cena só lê `estado`; ao rolar para cima, cada tween volta exatamente ao valor anterior.
 */
export function montarLinhaDoTempo(estado: Estado, opcoes: { mobile: boolean; aoAtualizar: () => void }) {
  const marcos = calcularMarcos(opcoes.mobile);
  const maximo = Math.max(1, ScrollTrigger.maxScroll(window));
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: false }, onUpdate: opcoes.aoAtualizar });

  // estado inicial = primeira pose
  if (marcos[0]) Object.assign(estado, marcos[0].pose);

  for (let i = 0; i < marcos.length; i += 2) {
    const de = marcos[i];
    const ate = marcos[i + 1];
    if (!ate) break;
    const inicio = Math.min(de.em, maximo);
    const duracao = Math.max(0.0001, Math.min(ate.em, maximo) - inicio);
    tl.fromTo(
      estado,
      { ...de.pose },
      { ...ate.pose, duration: duracao, ease: de.ease ?? (de.transicao ? "sine.inOut" : "none"), immediateRender: false },
      inicio,
    );
  }
  // garante duração exata = rolagem máxima (mapeamento 1 px ↔ 1 unidade de tempo)
  tl.set({}, {}, maximo);

  const gatilho = ScrollTrigger.create({
    animation: tl,
    start: 0,
    end: () => ScrollTrigger.maxScroll(window),
    // suavização: a cena alcança o scroll em ~1,6 s (desktop), absorvendo trancos da roda do mouse
    scrub: opcoes.mobile ? 1.1 : 1.6,
  });
  // posiciona já no ponto atual da página, sem animar desde o topo
  tl.progress(gatilho.progress);
  opcoes.aoAtualizar();

  return {
    /** Leva a timeline direto ao ponto do scroll, sem a suavização do scrub. */
    sincronizar() {
      ScrollTrigger.update();
      const suavizacao = gatilho.getTween();
      if (suavizacao) suavizacao.progress(1);
      tl.progress(gatilho.progress);
      opcoes.aoAtualizar();
    },
    destruir() {
      gatilho.kill();
      tl.kill();
    },
  };
}
