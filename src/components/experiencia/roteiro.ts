import type { Pose } from "./estado";

/**
 * Roteiro da narrativa: uma pose de entrada e outra de saída por capítulo.
 * Entre capítulos, a timeline transita da saída de um para a entrada do próximo;
 * dentro do capítulo, da entrada para a saída. As poses são cumulativas.
 * Os ids batem com `data-capitulo` nas seções da página.
 */
export type Capitulo = {
  id: string;
  entrada: Pose;
  saida?: Pose;
  /** pose intermediária da transição de entrada (ex.: erguer a caneta antes de mover) */
  ponte?: Pose;
  /** sobreposições só para telas estreitas (aplicadas depois de `adaptarMobile`) */
  mobile?: { entrada?: Pose; saida?: Pose };
};

const DEITADA = Math.PI / 2;

export const ROTEIRO: Capitulo[] = [
  {
    // Hero: a caneta tampada flutua em diagonal, luz de recorte.
    id: "hero",
    entrada: {
      camX: 2.4, camY: 2.1, camZ: 7.6, alvoX: 0.3, alvoY: 1.25, alvoZ: 0, fov: 30, desvioX: 0.21, desvioY: 0,
      canX: -0.6, canY: 0.95, canZ: 0.1, canRX: 0.3, canRY: 0.5, canRZ: -1.1, canEscala: 1.08,
      canEscrever: 0, tampa: 0, escrita: 0, folhas: 0, livros: 0, linha: 0, decorrido: 0, rede: 0, redeGiro: 0, luz: 2.6,
    },
    saida: { canRY: 1.1, canRX: 0.4, canY: 1.05, camX: 2.0, camZ: 7.2 },
    // no celular a caneta fica maior, quase horizontal e perto da mesa: sombra colada e sem vazio até o título
    mobile: {
      entrada: { canX: -0.95, canY: 0.42, canZ: 0.45, canRX: 0.18, canRY: 0.42, canRZ: -1.42, canEscala: 0.92, alvoY: 0.55, camY: 1.7, desvioY: 0.12 },
      saida: { canRY: 0.95, canY: 0.5, camX: 2.1 },
    },
  },
  {
    // Cadastro: a tampa sai, o documento pousa e a caneta assina.
    id: "cadastro",
    entrada: {
      camX: 1.1, camY: 6.0, camZ: 5.6, alvoX: 0.1, alvoY: 0.2, alvoZ: 0.2, fov: 30,
      canX: 0.2, canY: 0.6, canZ: 0.6, canRX: 0.5, canRY: 0.35, canRZ: -0.42, canEscala: 0.78,
      canEscrever: 1, tampa: 1, escrita: 0, folhas: 1, luz: 2.4,
    },
    saida: { escrita: 1, camX: 0.6, camZ: 4.8 },
  },
  {
    // Prazos: publicações chegam em pilha ao lado dos livros; a caneta descansa.
    id: "prazos",
    // a caneta sobe e se afasta da folha antes de as outras publicações pousarem
    ponte: { canEscrever: 0, canX: 1.3, canY: 1.5, canZ: 1.1, canRX: 0.3, canRY: -0.6, canRZ: 0.6, folhas: 1.25 },
    entrada: {
      camX: 2.6, camY: 3.6, camZ: 6.4, alvoX: 0.5, alvoY: 0.3, alvoZ: -0.5,
      canEscrever: 0, canX: 2.15, canY: 0.11, canZ: 1.45, canRX: 0, canRY: -1.4, canRZ: DEITADA, canEscala: 0.8,
      folhas: 2, livros: 1,
    },
    saida: { camX: 2.4, camY: 3.0, camZ: 5.2 },
  },
  {
    // Atividades: os papéis se alinham em três colunas e um deles muda de coluna.
    id: "atividades",
    entrada: {
      camX: 0.5, camY: 9.0, camZ: 3.4, alvoX: 0.45, alvoY: 0, alvoZ: 0.2, fov: 32,
      canX: 2.2, canY: 0.11, canZ: 1.55, canRY: -1.5, folhas: 3, livros: 0,
    },
    saida: { folhas: 4, camX: -0.2, camZ: 2.9 },
  },
  {
    // Jurimetria: as folhas ficam de pé e viram barras; a trilha mostra o tempo decorrido.
    id: "jurimetria",
    entrada: {
      camX: 3.4, camY: 2.6, camZ: 8.2, alvoX: 0.45, alvoY: 1.0, alvoZ: 0.2, fov: 32,
      canX: -1.4, canY: 0.03, canZ: 1.55, canRX: 1.0, canRY: 0, canRZ: -0.78, canEscala: 0.72, canTrilha: 1,
      folhas: 5, livros: 0, linha: 1, decorrido: 0,
    },
    saida: { decorrido: 0.56, camX: 2.8, camZ: 7.8 },
  },
  {
    // Inteligência: a câmera recua e a rede de dados se forma em volta da caneta.
    id: "inteligencia",
    entrada: {
      camX: 1.2, camY: 3.7, camZ: 10.4, alvoX: 0.2, alvoY: 1.85, alvoZ: -0.2, fov: 32,
      canTrilha: 0, canX: -0.75, canY: 2.45, canZ: 1.0, canRX: 0.1, canRY: 0.25, canRZ: -1.25, canEscala: 0.6,
      rede: 0.15, redeGiro: 0, linha: 0,
    },
    saida: { rede: 1, redeGiro: 1.4, canRZ: -1.1, canY: 2.4, camX: -0.6, camZ: 9.8 },
  },
  {
    // Dashboard: leitura frontal da carteira; a rede recolhe.
    id: "dashboard",
    entrada: {
      camX: 0, camY: 1.9, camZ: 8.6, alvoX: 0.05, alvoY: 0.95, alvoZ: 0, fov: 30,
      canX: 1.75, canY: 0.11, canZ: 3.0, canRX: 0, canRY: 0.05, canRZ: DEITADA, canEscala: 0.8,
      folhas: 6, rede: 0, redeGiro: 1.8, linha: 1, decorrido: 0.56,
    },
    saida: { camX: 0.8, camY: 2.0 },
    // no celular, centraliza o conjunto de barras (que fica à direita da origem)
    mobile: { entrada: { alvoX: 0.45 } },
  },
  {
    // Equipe: tudo volta a uma pilha organizada sobre a mesa.
    id: "equipe",
    entrada: {
      camX: 3.2, camY: 2.8, camZ: 6.2, alvoX: -0.4, alvoY: 0.35, alvoZ: 0, fov: 30,
      canX: 1.0, canY: 0.13, canZ: 1.55, canRX: 0, canRY: 0.35, canRZ: DEITADA,
      folhas: 7, livros: 1, linha: 0, decorrido: 0,
    },
  },
  { id: "faq", entrada: {} },
  {
    // Encerramento: a caneta é tampada e repousa sobre o documento assinado.
    id: "contato",
    entrada: {
      camX: 2.6, camY: 2.3, camZ: 6.6, alvoX: 0.1, alvoY: 0.3, alvoZ: 0.1, fov: 28,
      canX: 0.95, canY: 0.215, canZ: 0.55, canRX: 0, canRY: 0.62, canRZ: DEITADA, canEscala: 0.8,
      tampa: 0, luz: 2.8,
    },
    saida: { camX: 1.9, camY: 1.8, camZ: 5.6 },
  },
];

/** Ajuste para telas estreitas: composição centralizada no alto (o afastamento da câmera vem da proporção da tela). */
export function adaptarMobile(pose: Pose): Pose {
  const p = { ...pose };
  if (p.desvioX !== undefined) p.desvioX = 0;
  if (p.desvioY !== undefined) p.desvioY = 0.24;
  if (p.canEscala !== undefined) p.canEscala *= 0.85;
  return p;
}
