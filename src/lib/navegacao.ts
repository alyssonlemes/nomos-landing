/**
 * Navegação entre seções sem "atropelar" a cena 3D.
 *
 * O scroll da página controla a narrativa. Um salto rápido de milhares de pixels
 * faria a cena atravessar todos os capítulos em um segundo. Por isso:
 * - destino vizinho (até um capítulo de distância): rolagem lenta e suave, a cena acompanha;
 * - destino distante: corte, ou seja, a tela esmaece, a página vai direto ao destino,
 *   a cena é posicionada no estado daquele capítulo e a tela volta.
 * Com movimento reduzido, o salto é imediato.
 */

export const EVENTO_SINCRONIZAR = "nomos-sincronizar";

let rolagemAtiva = 0;
let cortina: HTMLDivElement | null = null;

const movimentoReduzido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esperar = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const quadros = (n: number) =>
  new Promise<void>((r) => {
    const passo = (k: number) => (k <= 0 ? r() : requestAnimationFrame(() => passo(k - 1)));
    passo(n);
  });

function secoes(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("[data-capitulo]")];
}

function topoDe(el: HTMLElement) {
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY);
}

/** Índice da seção que ocupa a tela agora. */
function indiceAtual(lista: HTMLElement[]) {
  const referencia = window.scrollY + window.innerHeight * 0.4;
  let indice = 0;
  lista.forEach((el, i) => {
    if (topoDe(el) <= referencia) indice = i;
  });
  return indice;
}

const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Rolagem animada própria (cancelável pela roda, toque ou teclado). */
function rolarSuave(destino: number, duracao: number) {
  return new Promise<void>((resolver) => {
    const id = ++rolagemAtiva;
    const inicio = window.scrollY;
    const delta = destino - inicio;
    const t0 = performance.now();
    const cancelar = () => {
      rolagemAtiva++;
    };
    const opcoes = { passive: true, once: true } as const;
    window.addEventListener("wheel", cancelar, opcoes);
    window.addEventListener("touchstart", cancelar, opcoes);
    window.addEventListener("keydown", cancelar, opcoes);
    const passo = (agora: number) => {
      if (id !== rolagemAtiva) return resolver();
      const t = Math.min(1, (agora - t0) / duracao);
      window.scrollTo({ top: inicio + delta * suave(t), behavior: "instant" });
      if (t < 1) requestAnimationFrame(passo);
      else {
        window.removeEventListener("wheel", cancelar);
        window.removeEventListener("touchstart", cancelar);
        window.removeEventListener("keydown", cancelar);
        resolver();
      }
    };
    requestAnimationFrame(passo);
  });
}

function obterCortina() {
  if (cortina) return cortina;
  cortina = document.createElement("div");
  cortina.setAttribute("aria-hidden", "true");
  cortina.className = "nm-cortina";
  document.body.appendChild(cortina);
  return cortina;
}

/** Corte: esmaece, posiciona página e cena no destino, revela. */
async function cortar(destino: number) {
  const veu = obterCortina();
  veu.dataset.visivel = "true";
  await esperar(380);
  window.scrollTo({ top: destino, behavior: "instant" });
  window.dispatchEvent(new Event(EVENTO_SINCRONIZAR));
  await quadros(3);
  window.dispatchEvent(new Event(EVENTO_SINCRONIZAR));
  await esperar(120);
  veu.dataset.visivel = "false";
}

/** Vai até a seção `id` (id do elemento ou `data-capitulo`). */
export async function irPara(id: string) {
  const alvo =
    document.getElementById(id) ?? document.querySelector<HTMLElement>(`[data-capitulo="${CSS.escape(id)}"]`);
  if (!alvo) return;
  const destino = topoDe(alvo);
  history.replaceState(null, "", id === "topo" ? location.pathname : `#${id}`);

  if (movimentoReduzido()) {
    window.scrollTo({ top: destino, behavior: "instant" });
    window.dispatchEvent(new Event(EVENTO_SINCRONIZAR));
    return;
  }

  const lista = secoes();
  const secaoAlvo = alvo.closest<HTMLElement>("[data-capitulo]") ?? alvo;
  const distanciaCapitulos = Math.abs(lista.indexOf(secaoAlvo) - indiceAtual(lista));
  const distanciaPx = Math.abs(destino - window.scrollY);

  if (distanciaPx < 4) return;
  if (distanciaCapitulos <= 1 && distanciaPx < window.innerHeight * 3.2) {
    // vizinho: rolagem lenta, proporcional à distância
    const duracao = Math.min(3000, Math.max(1400, distanciaPx * 0.95));
    await rolarSuave(destino, duracao);
  } else {
    await cortar(destino);
  }
}

/** Intercepta links internos (#secao) da página inteira. Devolve a função de limpeza. */
export function instalarNavegacao() {
  const aoClicar = (evento: MouseEvent) => {
    if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey) return;
    const link = (evento.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
    if (!link) return;
    const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
    if (!id) return;
    evento.preventDefault();
    void irPara(id);
  };
  document.addEventListener("click", aoClicar);

  // link direto (ex.: /#jurimetria): vai ao destino sem animar a narrativa inteira
  if (location.hash.length > 1) {
    const id = decodeURIComponent(location.hash.slice(1));
    window.setTimeout(() => {
      const alvo = document.getElementById(id) ?? document.querySelector<HTMLElement>(`[data-capitulo="${CSS.escape(id)}"]`);
      if (alvo) {
        window.scrollTo({ top: topoDe(alvo), behavior: "instant" });
        window.dispatchEvent(new Event(EVENTO_SINCRONIZAR));
      }
    }, 60);
  }

  return () => document.removeEventListener("click", aoClicar);
}
