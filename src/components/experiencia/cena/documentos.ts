import * as THREE from "three";

import { texturaDocumento, type Materiais } from "./materiais";

/** Folha A4 em escala da cena (deitada: largura em X, comprimento em Z). */
export const FOLHA = { largura: 1.4, espessura: 0.012, comprimento: 1.9 };
const TOPO = FOLHA.espessura / 2;

type Transf = { p: [number, number, number]; r: [number, number, number]; s: [number, number, number]; o: number };

const deitada = (x: number, z: number, nivel: number, ry = 0, escala = 1): Transf => ({
  p: [x, TOPO + nivel * (FOLHA.espessura + 0.002), z],
  r: [0, ry, 0],
  s: [escala, 1, escala],
  o: 1,
});

const oculta = (x: number, z: number): Transf => ({ p: [x, 4.5, z], r: [0.3, 0.4, -0.2], s: [1, 1, 1], o: 0 });

/** Folha de pé, usada como barra de gráfico. `altura` em fração do comprimento da folha. */
const barra = (x: number, altura: number, largura = 0.42, z = 0): Transf => ({
  p: [x, (FOLHA.comprimento * altura) / 2, z],
  r: [-Math.PI / 2, 0, 0],
  s: [largura, 1, altura],
  o: 1,
});

/**
 * Pose de cada folha em cada fase (índice = fase).
 * 0 oculto · 1 cadastro · 2 pilha · 3 quadro A · 4 quadro B · 5 barras · 6 painel · 7 final
 * A folha 0 é o documento assinado e acompanha toda a narrativa.
 */
const COLUNA = 1.25;
const LINHAS = [-1.0, 0.12, 1.24];
const FASES: Transf[][] = [
  // folha 0
  [oculta(1.2, -1), deitada(0, 0, 0, -0.08), deitada(0.25, 0.1, 4, 0.06), deitada(-COLUNA, LINHAS[1], 0, 0, 0.55), deitada(0, LINHAS[2], 0, 0, 0.55), barra(-0.4, 1.12), barra(-0.4, 0.92), deitada(0, 0, 4, -0.05)],
  // folha 1
  [oculta(-1.5, -2), oculta(-1.5, -2), deitada(0.2, 0.05, 0, -0.14), deitada(-COLUNA, LINHAS[0], 0, 0, 0.55), deitada(-COLUNA, LINHAS[0], 0, 0, 0.55), barra(-1.2, 0.5), barra(-1.2, 0.4), deitada(0.02, 0.01, 0, 0.04)],
  // folha 2
  [oculta(-2.6, -1.4), oculta(-2.6, -1.4), deitada(0.32, 0.16, 1, 0.12), deitada(0, LINHAS[0], 0, 0, 0.55), deitada(0, LINHAS[0], 0, 0, 0.55), barra(0.4, 0.66), barra(0.4, 0.5), deitada(-0.02, 0.02, 1, -0.03)],
  // folha 3
  [oculta(-2.5, 0), oculta(-2.5, 0), deitada(0.15, 0.2, 2, -0.05), deitada(0, LINHAS[1], 0, 0, 0.55), deitada(0, LINHAS[1], 0, 0, 0.55), barra(1.2, 0.4), barra(1.2, 0.3), deitada(0.03, -0.01, 2, 0.05)],
  // folha 4
  [oculta(-1.2, -3.2), oculta(-1.2, -3.2), deitada(0.3, 0.02, 3, 0.2), deitada(COLUNA, LINHAS[0], 0, 0, 0.55), deitada(COLUNA, LINHAS[0], 0, 0, 0.55), barra(2.0, 0.26), barra(2.0, 0.2), deitada(-0.01, 0.03, 3, -0.02)],
];

const suave = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Traço da assinatura sobre a folha 0, em coordenadas locais da folha. */
function curvaAssinatura() {
  const pontos: THREE.Vector3[] = [];
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = -0.36 + 0.72 * t;
    const z =
      0.6 -
      0.05 * Math.sin(t * Math.PI * 5.2) * (1 - t * 0.4) -
      0.02 * Math.sin(t * Math.PI * 13 + 0.6) -
      0.05 * Math.exp(-Math.pow((t - 0.12) / 0.06, 2));
    pontos.push(new THREE.Vector3(x, TOPO + 0.004, z));
  }
  return new THREE.CatmullRomCurve3(pontos, false, "centripetal");
}

export function criarDocumentos(m: Materiais, anisotropia: number) {
  const grupo = new THREE.Group();
  grupo.name = "documentos";

  const geometria = new THREE.BoxGeometry(FOLHA.largura, FOLHA.espessura, FOLHA.comprimento);
  const texturas: THREE.Texture[] = [];
  const materiais: THREE.MeshStandardMaterial[] = [];

  const folhas = FASES.map((_, i) => {
    const textura = texturaDocumento(i, anisotropia);
    texturas.push(textura);
    const face = new THREE.MeshStandardMaterial({ map: textura, roughness: 0.88 });
    const borda = new THREE.MeshStandardMaterial({ color: 0xf3f1ec, roughness: 0.9 });
    materiais.push(face, borda);
    const folha = new THREE.Mesh(geometria, [borda, borda, face, borda, borda, borda]);
    folha.castShadow = true;
    folha.receiveShadow = true;
    grupo.add(folha);
    return folha;
  });

  // assinatura: tubo revelado por drawRange conforme `escrita`
  const curva = curvaAssinatura();
  const tuboGeo = new THREE.TubeGeometry(curva, 420, 0.0065, 6, false);
  const totalIndices = tuboGeo.index ? tuboGeo.index.count : 0;
  tuboGeo.setDrawRange(0, 0);
  const assinatura = new THREE.Mesh(tuboGeo, m.tinta);
  folhas[0].add(assinatura);

  const ponto = new THREE.Vector3();
  // nas fases de gráfico, o papel "vira dado": tinge para grafite
  const branco = new THREE.Color(0xffffff);
  const corDado = new THREE.Color(0x2a2a2a);
  const corAtual = new THREE.Color();

  return {
    grupo,
    folhas,
    curva,
    /** Posição no mundo da ponta do traço para um progresso t. */
    pontoDaEscrita(t: number, alvo: THREE.Vector3) {
      curva.getPointAt(clamp01(t), ponto);
      ponto.y = TOPO;
      folhas[0].updateMatrixWorld();
      return alvo.copy(ponto).applyMatrix4(folhas[0].matrixWorld);
    },
    aplicar(fase: number, escrita: number) {
      const limitada = Math.min(FASES[0].length - 1, Math.max(0, fase));
      const tinta = suave(clamp01(limitada - 4)) * (1 - suave(clamp01(limitada - 6)));
      corAtual.copy(branco).lerp(corDado, tinta);
      folhas.forEach((folha, i) => {
        const base = Math.floor(limitada);
        const prox = Math.min(base + 1, FASES[i].length - 1);
        // escalonamento: cada folha começa um pouco depois da anterior
        const frac = suave(clamp01(((limitada - base) - i * 0.07) / (1 - 0.28)));
        const a = FASES[i][base];
        const b = FASES[i][prox];
        folha.position.set(
          THREE.MathUtils.lerp(a.p[0], b.p[0], frac),
          THREE.MathUtils.lerp(a.p[1], b.p[1], frac),
          THREE.MathUtils.lerp(a.p[2], b.p[2], frac),
        );
        folha.rotation.set(
          THREE.MathUtils.lerp(a.r[0], b.r[0], frac),
          THREE.MathUtils.lerp(a.r[1], b.r[1], frac),
          THREE.MathUtils.lerp(a.r[2], b.r[2], frac),
        );
        folha.scale.set(
          THREE.MathUtils.lerp(a.s[0], b.s[0], frac),
          THREE.MathUtils.lerp(a.s[1], b.s[1], frac),
          THREE.MathUtils.lerp(a.s[2], b.s[2], frac),
        );
        const opacidade = THREE.MathUtils.lerp(a.o, b.o, frac);
        folha.visible = opacidade > 0.01;
        for (const mat of [...new Set(folha.material as THREE.MeshStandardMaterial[])]) {
          const transparente = opacidade < 0.999;
          if (mat.transparent !== transparente) {
            mat.transparent = transparente;
            mat.needsUpdate = true;
          }
          mat.opacity = opacidade;
          mat.depthWrite = opacidade > 0.5;
          mat.color.copy(corAtual);
          // papel fosco; como barra de dados, acetinado
          mat.roughness = 0.88 - 0.5 * tinta;
        }
        folha.castShadow = opacidade > 0.5;
      });
      // a assinatura (e a tinta) acompanham a folha 0
      const contagem = Math.floor(clamp01(escrita) * (totalIndices / 3)) * 3;
      tuboGeo.setDrawRange(0, contagem);
      assinatura.visible = contagem > 0;
    },
    descartar() {
      geometria.dispose();
      tuboGeo.dispose();
      texturas.forEach((t) => t.dispose());
      materiais.forEach((mat) => mat.dispose());
    },
  };
}

export type Documentos = ReturnType<typeof criarDocumentos>;
