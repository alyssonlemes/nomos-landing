import * as THREE from "three";

/** Materiais da cena. Paleta neutra da marca: laca preta, metal paládio, papel e couro grafite. */
export function criarMateriais() {
  const laca = new THREE.MeshPhysicalMaterial({
    color: 0x0f0f0f,
    roughness: 0.22,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8d8d6, roughness: 0.16, metalness: 1 });
  const metalEscuro = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.6 });
  const tinta = new THREE.MeshStandardMaterial({ color: 0x121212, roughness: 0.9, metalness: 0 });
  const couro = (cor: number) =>
    new THREE.MeshStandardMaterial({ color: cor, roughness: 0.78, metalness: 0, transparent: true });
  const paginas = new THREE.MeshStandardMaterial({ color: 0xeeeae2, roughness: 0.95, transparent: true });

  const todos = [laca, metal, metalEscuro, tinta, paginas];
  return {
    laca,
    metal,
    metalEscuro,
    tinta,
    couro,
    paginas,
    descartar() {
      todos.forEach((m) => m.dispose());
    },
  };
}

export type Materiais = ReturnType<typeof criarMateriais>;

/** Textura de papel desenhada em canvas: cabeçalho, blocos de texto e linha de assinatura. */
export function texturaDocumento(variante: number, anisotropia: number): THREE.CanvasTexture {
  const largura = 512;
  const altura = 696;
  const canvas = document.createElement("canvas");
  canvas.width = largura;
  canvas.height = altura;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#fbfaf7";
  ctx.fillRect(0, 0, largura, altura);

  // fibra discreta do papel
  for (let i = 0; i < 1400; i++) {
    const tom = 236 + Math.floor(Math.random() * 14);
    ctx.fillStyle = `rgba(${tom},${tom - 2},${tom - 6},0.35)`;
    ctx.fillRect(Math.random() * largura, Math.random() * altura, 1.4, 1.4);
  }

  const margem = 54;
  ctx.fillStyle = "#171717";
  ctx.font = "600 15px 'Segoe UI', system-ui, sans-serif";
  const titulos = ["PROCESSO Nº 0001234-56.2024.8.26.0100", "PUBLICAÇÃO · INTIMAÇÃO", "PETIÇÃO · RÉPLICA", "DESPACHO", "SENTENÇA"];
  ctx.fillText(titulos[variante % titulos.length], margem, 78);
  ctx.fillStyle = "#c9c9c9";
  ctx.fillRect(margem, 94, largura - margem * 2, 1.5);

  let y = 132;
  const blocos = 4 + (variante % 3);
  for (let b = 0; b < blocos; b++) {
    const linhas = 3 + ((variante + b) % 3);
    for (let l = 0; l < linhas; l++) {
      const fim = l === linhas - 1 ? 0.45 + ((b * 7 + variante) % 5) * 0.08 : 1;
      ctx.fillStyle = l === 0 && b === 1 ? "#5a5a5a" : "#b5b5b5";
      ctx.fillRect(margem, y, (largura - margem * 2) * fim, 5);
      y += 15;
    }
    y += 16;
    if (y > altura - 190) break;
  }

  // linha de assinatura
  ctx.fillStyle = "#9a9a9a";
  ctx.fillRect(largura * 0.27, altura - 92, largura * 0.46, 1.5);
  ctx.font = "500 11px 'Segoe UI', system-ui, sans-serif";
  ctx.fillStyle = "#8a8a8a";
  ctx.textAlign = "center";
  ctx.fillText("ADVOGADO(A) · OAB/SP", largura / 2, altura - 72);

  const textura = new THREE.CanvasTexture(canvas);
  textura.colorSpace = THREE.SRGBColorSpace;
  textura.anisotropy = anisotropia;
  return textura;
}
