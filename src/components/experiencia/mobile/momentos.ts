import { completar, ESTADO_INICIAL, type Estado, type Pose } from "../estado";
import { ROTEIRO } from "../roteiro";

/**
 * Momentos 3D do celular. Cada um é uma sequência curta de poses tocada enquanto o
 * bloco que contém o canvas atravessa a tela (scroll), sem prender a rolagem.
 * As poses partem do roteiro do desktop, para a caneta e os papéis serem os mesmos.
 */
export type IdMomento = "abertura" | "assinatura" | "jurimetria";

export type Momento = {
  /** etapas em sequência; `peso` é a fração do percurso de cada transição */
  etapas: { pose: Estado; peso: number }[];
  /** início e fim do percurso, no formato do ScrollTrigger */
  inicio: string;
  fim: string;
};

/** Poses de entrada/saída do roteiro já acumuladas (cada capítulo herda o anterior). */
function posesDoRoteiro() {
  const mapa = new Map<string, { entrada: Estado; saida: Estado }>();
  let atual = { ...ESTADO_INICIAL };
  for (const cap of ROTEIRO) {
    const entrada = completar(atual, cap.entrada);
    const saida = cap.saida ? completar(entrada, cap.saida) : entrada;
    mapa.set(cap.id, { entrada, saida });
    atual = saida;
  }
  return mapa;
}

/** Enquadramento para um canvas embutido (sem deslocamento lateral do desktop). */
const EMBUTIDO: Pose = { desvioX: 0, desvioY: 0 };

export function criarMomento(id: IdMomento): Momento {
  const poses = posesDoRoteiro();
  const pose = (base: Estado, extra: Pose = {}) => completar(base, { ...EMBUTIDO, ...extra });
  // câmera mais próxima que a do desktop: o quadro embutido é pequeno
  const CAM_ASSINATURA: Pose = { camX: 0.75, camY: 4.3, camZ: 4.0, alvoX: 0.1, alvoY: 0.15, alvoZ: 0.3 };

  if (id === "abertura") {
    const hero = poses.get("hero")!;
    const inicio = pose(hero.entrada, { camX: 2.1, camY: 1.55, camZ: 5.9, alvoX: 0.15, alvoY: 0.9, canX: -1.05, canY: 0.75, canEscala: 1.02 });
    return {
      inicio: "top top",
      fim: "bottom top",
      etapas: [
        { pose: inicio, peso: 0 },
        { pose: completar(inicio, { canRY: 1.75, canRX: 0.42, canY: 1.05, camX: 1.6 }), peso: 1 },
      ],
    };
  }

  if (id === "assinatura") {
    const cad = poses.get("cadastro")!;
    // a folha pousa e a caneta, ainda tampada, se aproxima; depois destampa e assina
    const chegada = pose(cad.entrada, { ...CAM_ASSINATURA, folhas: 0.45, tampa: 0, canEscrever: 0, canX: 0.9, canY: 1.3, canZ: 0.9, escrita: 0 });
    const pronta = pose(cad.entrada, { ...CAM_ASSINATURA, folhas: 1, tampa: 1, canEscrever: 1, escrita: 0 });
    const assinada = pose(cad.saida, { ...CAM_ASSINATURA, camX: 0.55, camZ: 3.7 });
    return {
      inicio: "top 85%",
      fim: "bottom 30%",
      etapas: [
        { pose: chegada, peso: 0 },
        { pose: pronta, peso: 0.4 },
        { pose: assinada, peso: 0.6 },
      ],
    };
  }

  // jurimetria: as folhas se levantam e viram barras; a caneta traça o tempo decorrido
  const jur = poses.get("jurimetria")!;
  const folhasDeitadas = pose(jur.entrada, { folhas: 4.25, linha: 0, decorrido: 0, tampa: 1, alvoX: 0.25 });
  const barras = pose(jur.entrada, { folhas: 5, linha: 1, decorrido: 0, tampa: 1, alvoX: 0.25 });
  const decorrido = pose(jur.saida, { tampa: 1, alvoX: 0.25 });
  return {
    inicio: "top 85%",
    fim: "bottom 30%",
    etapas: [
      { pose: folhasDeitadas, peso: 0 },
      { pose: barras, peso: 0.45 },
      { pose: decorrido, peso: 0.55 },
    ],
  };
}

/** Pose representativa para a versão estática (movimento reduzido). */
export function poseEstatica(momento: Momento): Estado {
  return momento.etapas[momento.etapas.length - 1].pose;
}
