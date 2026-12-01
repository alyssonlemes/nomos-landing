import * as THREE from "three";

import type { Materiais } from "./materiais";

const suave = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Três volumes encadernados em couro, empilhados. Entram e saem conforme `livros`. */
export function criarLivros(m: Materiais) {
  const grupo = new THREE.Group();
  grupo.name = "livros";
  const specs = [
    { l: 1.75, a: 0.26, p: 1.22, cor: 0x1c1c1c, ry: 0.05 },
    { l: 1.6, a: 0.22, p: 1.14, cor: 0x2b2927, ry: -0.08 },
    { l: 1.5, a: 0.24, p: 1.08, cor: 0x161616, ry: 0.12 },
  ];
  const materiais: THREE.Material[] = [];
  const geometrias: THREE.BufferGeometry[] = [];
  let y = 0;
  const volumes = specs.map((s, i) => {
    const volume = new THREE.Group();
    const couro = m.couro(s.cor);
    materiais.push(couro);
    const capa = new THREE.BoxGeometry(s.l, s.a, s.p);
    const miolo = new THREE.BoxGeometry(s.l - 0.06, s.a - 0.06, s.p - 0.08);
    geometrias.push(capa, miolo);
    const malhaCapa = new THREE.Mesh(capa, couro);
    malhaCapa.castShadow = true;
    malhaCapa.receiveShadow = true;
    // miolo de páginas aparece pelo lado aberto
    const malhaMiolo = new THREE.Mesh(miolo, m.paginas);
    malhaMiolo.position.set(0, 0, 0.05);
    malhaMiolo.scale.set(1, 1, 1);
    volume.add(malhaCapa, malhaMiolo);
    // frisos de metal na lombada
    for (const dx of [-0.7, 0.7]) {
      const friso = new THREE.Mesh(new THREE.BoxGeometry(0.03, s.a + 0.004, 0.004), m.metal);
      geometrias.push(friso.geometry);
      friso.position.set(dx * (s.l / 1.75), 0, -s.p / 2 - 0.002);
      volume.add(friso);
    }
    volume.position.y = y + s.a / 2;
    volume.rotation.y = s.ry;
    y += s.a;
    grupo.add(volume);
    return { volume, couro, base: volume.position.clone(), i };
  });
  const obstaculos = volumes.map(({ volume }) => volume);

  const presente = new THREE.Vector3(-0.15, 0, -2.75);
  const ausente = new THREE.Vector3(5.5, 0, -4.2);

  return {
    grupo,
    obstaculos,
    aplicar(valor: number) {
      grupo.visible = valor > 0.001;
      volumes.forEach(({ volume, couro, base, i }) => {
        const t = suave(clamp01(valor * 1.3 - i * 0.15));
        volume.position.set(
          THREE.MathUtils.lerp(ausente.x, presente.x, t),
          base.y + (1 - t) * 1.2,
          THREE.MathUtils.lerp(ausente.z, presente.z, t),
        );
        couro.transparent = t < 0.999;
        couro.opacity = t;
      });
      m.paginas.opacity = Math.min(1, valor * 1.3);
      m.paginas.transparent = valor < 0.999;
    },
    descartar() {
      materiais.forEach((x) => x.dispose());
      geometrias.forEach((g) => g.dispose());
    },
  };
}

/**
 * Trilha da tramitação: uma guia clara rente à mesa e, por cima, o traço de tinta
 * da parte decorrida. Nenhuma face das duas fica no mesmo plano (sem z-fighting),
 * e a tinta é fosca para não formar um reflexo claro ao longo do traço.
 */
export function criarTrilha() {
  const grupo = new THREE.Group();
  const comprimento = 3.6;

  const guiaMat = new THREE.MeshStandardMaterial({
    color: 0xd6d6d6,
    roughness: 0.95,
    transparent: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const guiaGeo = new THREE.PlaneGeometry(comprimento + 0.08, 0.055);
  guiaGeo.rotateX(-Math.PI / 2);
  const guia = new THREE.Mesh(guiaGeo, guiaMat);
  guia.position.y = 0.002;
  guia.receiveShadow = true;

  const tintaMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.92, metalness: 0 });
  const tintaGeo = new THREE.BoxGeometry(comprimento, 0.014, 0.034);
  tintaGeo.translate(comprimento / 2, 0.011, 0);
  const tinta = new THREE.Mesh(tintaGeo, tintaMat);
  tinta.position.x = -comprimento / 2;
  tinta.castShadow = true;

  grupo.add(guia, tinta);
  grupo.position.set(0.4, 0, 1.55);
  const local = new THREE.Vector3();

  return {
    grupo,
    /** Ponto no mundo onde termina o traço (a ponta da caneta fica ali). */
    pontoDecorrido(decorrido: number, alvo: THREE.Vector3) {
      grupo.updateMatrixWorld();
      local.set(-comprimento / 2 + comprimento * clamp01(decorrido), 0.02, 0);
      return alvo.copy(local).applyMatrix4(grupo.matrixWorld);
    },
    aplicar(visivel: number, decorrido: number) {
      grupo.visible = visivel > 0.001;
      grupo.scale.set(Math.max(0.0001, suave(clamp01(visivel))), 1, 1);
      tinta.visible = decorrido > 0.0005;
      tinta.scale.x = Math.max(0.0001, clamp01(decorrido));
      guiaMat.opacity = visivel;
    },
    descartar() {
      guiaGeo.dispose();
      tintaGeo.dispose();
      guiaMat.dispose();
      tintaMat.dispose();
    },
  };
}

/**
 * Rede de dados: nós distribuídos numa esfera (Fibonacci) ligados aos vizinhos.
 * `rede` revela nós e ligações em ordem; `giro` roda o conjunto.
 */
export function criarRede(quantidade: number) {
  const grupo = new THREE.Group();
  grupo.position.set(0.2, 1.75, -0.3);
  const raio = 2.5;
  const pontos: THREE.Vector3[] = [];
  const aureo = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < quantidade; i++) {
    const y = 1 - (i / (quantidade - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = aureo * i;
    const jitter = 0.85 + ((i * 37) % 17) / 60;
    pontos.push(new THREE.Vector3(Math.cos(theta) * r, y * 0.72, Math.sin(theta) * r).multiplyScalar(raio * jitter));
  }
  // ordem de revelação: de dentro para fora em altura
  const ordem = pontos.map((p, i) => ({ p, i })).sort((a, b) => a.p.y - b.p.y);

  const noGeo = new THREE.SphereGeometry(0.045, 14, 10);
  const noMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.3, metalness: 0.2 });
  const nos = new THREE.InstancedMesh(noGeo, noMat, quantidade);
  nos.castShadow = false;
  grupo.add(nos);

  const segmentos: number[] = [];
  ordem.forEach(({ p }, k) => {
    const vizinhos = ordem
      .slice(0, k)
      .map((o) => ({ o, d: o.p.distanceToSquared(p) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    vizinhos.forEach(({ o }) => segmentos.push(o.p.x, o.p.y, o.p.z, p.x, p.y, p.z));
  });
  const linhaGeo = new THREE.BufferGeometry();
  linhaGeo.setAttribute("position", new THREE.Float32BufferAttribute(segmentos, 3));
  const linhaMat = new THREE.LineBasicMaterial({ color: 0x171717, transparent: true, opacity: 0.35 });
  const linhas = new THREE.LineSegments(linhaGeo, linhaMat);
  grupo.add(linhas);
  const totalVertices = segmentos.length / 3;

  const matriz = new THREE.Matrix4();
  const escala = new THREE.Vector3();
  const quat = new THREE.Quaternion();

  return {
    grupo,
    aplicar(valor: number, giro: number) {
      grupo.visible = valor > 0.001;
      if (!grupo.visible) return;
      grupo.rotation.y = giro;
      ordem.forEach(({ p }, k) => {
        const t = suave(clamp01(valor * quantidade * 1.15 - k * 1.0));
        escala.setScalar(Math.max(0.0001, t));
        matriz.compose(p, quat, escala);
        nos.setMatrixAt(k, matriz);
      });
      nos.instanceMatrix.needsUpdate = true;
      // cada nó k (k>0) adiciona até 2 segmentos; revelamos proporcionalmente
      const visiveis = Math.floor(clamp01(valor * 1.1) * (totalVertices / 2)) * 2;
      linhaGeo.setDrawRange(0, visiveis);
      linhaMat.opacity = 0.32 * clamp01(valor * 1.5);
    },
    descartar() {
      noGeo.dispose();
      noMat.dispose();
      linhaGeo.dispose();
      linhaMat.dispose();
    },
  };
}
