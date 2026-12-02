import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import type { Estado } from "../estado";
import { criarLivros, criarRede, criarTrilha } from "./acervo";
import { criarCaneta } from "./caneta";
import { criarDocumentos } from "./documentos";
import { criarMateriais } from "./materiais";

export type Qualidade = "alta" | "leve";

const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Monta renderer, cena, luzes e objetos. Devolve `aplicar(estado)` (posiciona tudo a
 * partir do estado do scroll), `renderizar()`, `redimensionar()` e `descartar()`.
 */
export function criarPalco(canvas: HTMLCanvasElement, qualidade: Qualidade) {
  const alta = qualidade === "alta";
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: alta,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = alta;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const cena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environment = ambiente;
  cena.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  // luz: chave quente vinda do alto à esquerda, contorno frio atrás e preenchimento suave
  const hemisferio = new THREE.HemisphereLight(0xffffff, 0x3a3a3a, 0.45);
  const chave = new THREE.DirectionalLight(0xfff4e6, 2.4);
  chave.position.set(-4.5, 9, 6);
  chave.castShadow = alta;
  chave.shadow.mapSize.set(2048, 2048);
  chave.shadow.camera.left = -7;
  chave.shadow.camera.right = 7;
  chave.shadow.camera.top = 7;
  chave.shadow.camera.bottom = -7;
  chave.shadow.camera.near = 1;
  chave.shadow.camera.far = 30;
  chave.shadow.radius = 6;
  chave.shadow.bias = -0.0004;
  chave.shadow.normalBias = 0.02;
  const contorno = new THREE.DirectionalLight(0xe8eef8, 1.6);
  contorno.position.set(6, 4, -7);
  cena.add(hemisferio, chave, contorno);

  // chão invisível que só recebe sombra: os objetos "pousam" na página
  const chaoMat = new THREE.ShadowMaterial({ opacity: 0.16 });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), chaoMat);
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  cena.add(chao);

  const anisotropia = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const materiais = criarMateriais();
  const caneta = criarCaneta(materiais);
  const documentos = criarDocumentos(materiais, anisotropia);
  const livros = criarLivros(materiais);
  const trilha = criarTrilha();
  const rede = criarRede(alta ? 72 : 40);
  cena.add(caneta.corpo, caneta.tampa, documentos.grupo, livros.grupo, trilha.grupo, rede.grupo);

  // tampa: poses locais (no espaço da caneta) encaixada e postada
  const pEnc = new THREE.Vector3();
  const qEnc = new THREE.Quaternion();
  const pPos = new THREE.Vector3();
  const qPos = new THREE.Quaternion();
  const escalaUm = new THREE.Vector3();
  caneta.tampaEncaixada.decompose(pEnc, qEnc, escalaUm);
  caneta.tampaPostada.decompose(pPos, qPos, escalaUm);
  const pLocal = new THREE.Vector3();
  const qLocal = new THREE.Quaternion();
  const matrizLocal = new THREE.Matrix4();
  const matrizMundo = new THREE.Matrix4();
  const ponta = new THREE.Vector3();
  const alvo = new THREE.Vector3();

  let largura = 1;
  let altura = 1;

  function redimensionar(w: number, h: number, dpr: number) {
    largura = Math.max(1, w);
    altura = Math.max(1, h);
    renderer.setPixelRatio(dpr);
    renderer.setSize(largura, altura, false);
  }

  function aplicar(e: Estado) {
    e0 = e;
    // câmera e enquadramento assimétrico
    camera.fov = e.fov;
    camera.aspect = largura / altura;
    // em telas retrato o campo horizontal encolhe: afasta a câmera do alvo na mesma proporção
    alvo.set(e.alvoX, e.alvoY, e.alvoZ);
    const proporcao = largura / altura;
    const afastar = proporcao < 1.1 ? Math.pow(1.1 / proporcao, 0.78) : 1;
    camera.position.set(e.camX, e.camY, e.camZ).sub(alvo).multiplyScalar(afastar).add(alvo);
    camera.lookAt(alvo);
    camera.setViewOffset(largura, altura, -e.desvioX * largura, e.desvioY * altura, largura, altura);
    camera.updateProjectionMatrix();

    chave.intensity = e.luz;

    // cenário primeiro: a caneta pode seguir o traço da folha 0 ou a trilha
    documentos.aplicar(e.folhas, e.escrita);
    livros.aplicar(e.livros);
    trilha.aplicar(e.linha, e.decorrido);
    rede.aplicar(e.rede, e.redeGiro);

    caneta.corpo.rotation.set(e.canRX, e.canRY, e.canRZ);
    caneta.corpo.scale.setScalar(e.canEscala);
    caneta.corpo.position.set(e.canX, e.canY, e.canZ);
    if (e.canEscrever > 0.0001) {
      documentos.pontoDaEscrita(e.escrita, ponta);
      caneta.corpo.position.lerp(ponta, Math.min(1, e.canEscrever));
    }
    if (e.canTrilha > 0.0001) {
      trilha.pontoDecorrido(e.decorrido, ponta);
      caneta.corpo.position.lerp(ponta, Math.min(1, e.canTrilha));
    }
    caneta.corpo.updateMatrixWorld();

    // tampa: sai da pena deslizando no eixo, contorna o corpo e encaixa no fim dele
    const t = Math.min(1, Math.max(0, e.tampa));
    const sair = suave(Math.min(1, t / 0.3));
    const virar = suave(Math.max(0, (t - 0.3) / 0.7));
    pLocal.copy(pEnc).setY(pEnc.y - 1.55 * sair);
    pLocal.lerp(pPos, virar);
    pLocal.z += Math.sin(virar * Math.PI) * 0.9;
    qLocal.copy(qEnc).slerp(qPos, virar);
    matrizLocal.compose(pLocal, qLocal, escalaUm.set(1, 1, 1));
    matrizMundo.multiplyMatrices(caneta.corpo.matrixWorld, matrizLocal);
    matrizMundo.decompose(caneta.tampa.position, caneta.tampa.quaternion, caneta.tampa.scale);

  }

  /**
   * Diagnóstico (desenvolvimento): amostra o eixo da caneta, com a tampa, e
   * devolve os objetos que ele atravessa. Folhas são testadas no espaço local.
   */
  const amostra = new THREE.Vector3();
  const caixa = new THREE.Box3();
  function colisoes() {
    const achados = new Set<string>();
    const raio = 0.14 * caneta.corpo.scale.x;
    const fim = e0.tampa > 0.5 ? 3.69 : 2.97;
    const pontos: THREE.Vector3[] = [];
    for (let k = 0; k <= 40; k++) {
      pontos.push(new THREE.Vector3(0, 0.05 + (fim - 0.05) * (k / 40), 0).applyMatrix4(caneta.corpo.matrixWorld));
    }
    documentos.folhas.forEach((folha, i) => {
      if (!folha.visible) return;
      folha.updateMatrixWorld();
      const s = folha.scale;
      for (const p of pontos) {
        amostra.copy(p);
        folha.worldToLocal(amostra);
        if (
          Math.abs(amostra.x) * s.x <= 0.7 * s.x + raio &&
          Math.abs(amostra.y) * s.y <= 0.006 * s.y + raio &&
          Math.abs(amostra.z) * s.z <= 0.95 * s.z + raio
        ) {
          achados.add(`folha${i}`);
          break;
        }
      }
    });
    livros.obstaculos.forEach((volume, i) => {
      if (!livros.grupo.visible) return;
      caixa.setFromObject(volume).expandByScalar(raio);
      if (pontos.some((p) => caixa.containsPoint(p))) achados.add(`livro${i}`);
    });
    return [...achados];
  }
  let e0 = { tampa: 0 };

  function renderizar() {
    renderer.render(cena, camera);
  }

  /**
   * Compila shaders e envia texturas antes de precisar delas: desenha, fora da
   * tela, estados com todos os objetos (inclusive papéis meio transparentes).
   */
  function aquecer(estados: Estado[]) {
    for (const e of estados) {
      aplicar(e);
      renderer.compile(cena, camera);
      renderer.render(cena, camera);
    }
  }

  function descartar() {
    cena.traverse((obj) => {
      const malha = obj as THREE.Mesh;
      if (malha.isMesh && malha.geometry) malha.geometry.dispose();
    });
    documentos.descartar();
    livros.descartar();
    trilha.descartar();
    rede.descartar();
    materiais.descartar();
    chaoMat.dispose();
    ambiente.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  return {
    aplicar,
    aquecer,
    colisoes,
    renderizar,
    redimensionar,
    descartar,
  };
}

export type Palco = ReturnType<typeof criarPalco>;
