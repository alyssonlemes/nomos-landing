import * as THREE from "three";

import type { Materiais } from "./materiais";

/**
 * Caneta-tinteiro modelada por revolução (LatheGeometry).
 * Origem na ponta da pena; o corpo cresce em +Y. Medidas em unidades da cena.
 */

const v = (r: number, y: number) => new THREE.Vector2(r, y);

function revolucao(perfil: THREE.Vector2[], material: THREE.Material, segmentos = 64, inicio = 0, arco = Math.PI * 2) {
  const malha = new THREE.Mesh(new THREE.LatheGeometry(perfil, segmentos, inicio, arco), material);
  malha.castShadow = true;
  malha.receiveShadow = true;
  return malha;
}

function anel(raio: number, altura: number, y: number, material: THREE.Material) {
  const malha = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio, altura, 64, 1), material);
  malha.position.y = y;
  malha.castShadow = true;
  return malha;
}

export type Caneta = {
  corpo: THREE.Group;
  tampa: THREE.Group;
  /** pose local da tampa cobrindo a pena */
  tampaEncaixada: THREE.Matrix4;
  /** pose local da tampa postada no fim do corpo */
  tampaPostada: THREE.Matrix4;
};

export function criarCaneta(m: Materiais): Caneta {
  const corpo = new THREE.Group();
  corpo.name = "caneta";

  // pena: casca curva de metal com fenda e respiro
  const pena = revolucao(
    [v(0, 0), v(0.012, 0.02), v(0.034, 0.1), v(0.056, 0.22), v(0.07, 0.33), v(0.074, 0.4)],
    m.metal,
    48,
    Math.PI * 0.45,
    Math.PI * 1.1,
  );
  pena.material = m.metal.clone();
  (pena.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
  corpo.add(pena);

  const fenda = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.2, 0.01), m.tinta);
  fenda.position.set(0, 0.11, 0.04);
  fenda.rotation.x = -0.16;
  corpo.add(fenda);
  const respiro = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 20), m.tinta);
  respiro.rotation.x = Math.PI / 2;
  respiro.position.set(0, 0.22, 0.056);
  corpo.add(respiro);

  // alimentador sob a pena
  const alimentador = revolucao([v(0, 0.05), v(0.02, 0.08), v(0.04, 0.3), v(0.052, 0.42), v(0, 0.42)], m.metalEscuro, 32);
  alimentador.position.z = -0.012;
  corpo.add(alimentador);

  // seção (empunhadura) e corpo em laca
  corpo.add(revolucao([v(0.06, 0.38), v(0.078, 0.42), v(0.092, 0.7), v(0.104, 0.94), v(0.104, 0.98), v(0, 0.98)], m.laca));
  corpo.add(anel(0.116, 0.05, 1.0, m.metal));
  corpo.add(
    revolucao(
      [v(0, 1.02), v(0.12, 1.02), v(0.126, 1.4), v(0.128, 2.1), v(0.12, 2.62), v(0.1, 2.86), v(0.06, 2.95), v(0, 2.97)],
      m.laca,
    ),
  );
  corpo.add(anel(0.122, 0.035, 2.66, m.metal));

  // tampa: tubo com cúpula, cinta larga e clipe
  const tampa = new THREE.Group();
  tampa.name = "tampa";
  tampa.add(
    revolucao(
      [v(0.132, 0.26), v(0.136, 0.3), v(0.14, 0.9), v(0.138, 1.42), v(0.12, 1.55), v(0.07, 1.62), v(0, 1.64)],
      m.laca,
    ),
  );
  tampa.add(anel(0.143, 0.09, 0.36, m.metal));
  tampa.add(anel(0.138, 0.016, 0.44, m.metal));
  const topo = new THREE.Mesh(new THREE.SphereGeometry(0.045, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m.metal);
  topo.position.y = 1.625;
  tampa.add(topo);
  const caminho = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.56, 0.11),
    new THREE.Vector3(0, 1.52, 0.17),
    new THREE.Vector3(0, 1.32, 0.18),
    new THREE.Vector3(0, 0.9, 0.172),
    new THREE.Vector3(0, 0.74, 0.158),
  ]);
  const clipe = new THREE.Mesh(new THREE.TubeGeometry(caminho, 48, 0.017, 10, false), m.metal);
  clipe.scale.x = 1.6;
  clipe.castShadow = true;
  tampa.add(clipe);
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 12), m.metal);
  esfera.position.set(0, 0.74, 0.158);
  tampa.add(esfera);

  // Encaixada: cúpula cobre a pena e a boca da tampa encosta no anel do corpo.
  const tampaEncaixada = new THREE.Matrix4()
    .makeTranslation(0, 1.36, 0)
    .multiply(new THREE.Matrix4().makeRotationX(Math.PI));

  // Postada: tampa encaixada no fim do corpo, como se faz ao escrever.
  const tampaPostada = new THREE.Matrix4().makeTranslation(0, 2.06, 0);

  return { corpo, tampa, tampaEncaixada, tampaPostada };
}
