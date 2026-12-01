/**
 * Estado numérico da cena. A timeline do GSAP anima só estes números
 * (controlados pelo scroll) e a cena lê o estado a cada quadro renderizado.
 * Nada se move fora do scroll: mesmo estado = mesma imagem.
 */
export const CHAVES = [
  // câmera
  "camX",
  "camY",
  "camZ",
  "alvoX",
  "alvoY",
  "alvoZ",
  "fov",
  /** desloca o enquadramento (fração da tela): >0 empurra a composição para a direita */
  "desvioX",
  /** >0 sobe a composição na tela (usado no mobile) */
  "desvioY",
  // caneta (origem na ponta da pena, eixo +Y em direção ao corpo)
  "canX",
  "canY",
  "canZ",
  "canRX",
  "canRY",
  "canRZ",
  "canEscala",
  /** 0 = caneta livre, 1 = ponta presa ao traço da assinatura */
  "canEscrever",
  /** 0 = ponta livre, 1 = ponta presa ao fim da parte decorrida da trilha */
  "canTrilha",
  /** 0 = tampada, 1 = tampa postada no fim do corpo */
  "tampa",
  /** progresso da assinatura (0–1) */
  "escrita",
  // documentos
  /** fase contínua dos papéis: 0 oculto · 1 cadastro · 2 pilha · 3 quadro A · 4 quadro B · 5 barras · 6 painel · 7 final */
  "folhas",
  /** 0–1 livros fora / em cena */
  "livros",
  /** 0–1 trilha da tramitação visível */
  "linha",
  /** 0–1 parte decorrida da tramitação */
  "decorrido",
  /** 0–1 rede de dados revelada */
  "rede",
  /** giro da rede (radianos) */
  "redeGiro",
  /** intensidade da luz principal */
  "luz",
] as const;

export type Chave = (typeof CHAVES)[number];
export type Estado = Record<Chave, number>;
export type Pose = Partial<Estado>;

export const ESTADO_INICIAL: Estado = {
  camX: 2.6,
  camY: 2.1,
  camZ: 6.4,
  alvoX: 0,
  alvoY: 1.2,
  alvoZ: 0,
  fov: 32,
  desvioX: 0.2,
  desvioY: 0,
  canX: 0,
  canY: 0.6,
  canZ: 0,
  canRX: 0,
  canRY: 0,
  canRZ: 0,
  canEscala: 1,
  canEscrever: 0,
  canTrilha: 0,
  tampa: 0,
  escrita: 0,
  folhas: 0,
  livros: 0,
  linha: 0,
  decorrido: 0,
  rede: 0,
  redeGiro: 0,
  luz: 2.4,
};

export function completar(base: Estado, parcial: Pose): Estado {
  return { ...base, ...parcial };
}
