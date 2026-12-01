# nomos-landing

Página pública do Nomos. Apresenta o produto e leva o visitante ao contato comercial por e-mail.

## Desenvolvimento

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abre em [http://localhost:3005](http://localhost:3005).

O e-mail comercial e a mensagem pré-preenchida ficam em `src/lib/brand.ts` (`NEXT_PUBLIC_CONTACT_EMAIL` substitui o e-mail padrão).

## Cena 3D guiada pelo scroll

A narrativa usa Three.js (cena) e GSAP + ScrollTrigger (timeline com `scrub`). Tudo fica em `src/components/experiencia/`:

- `estado.ts`: os números que a timeline anima (câmera, caneta, fases dos papéis…). A cena só lê esse estado, então rolar para cima devolve exatamente a imagem anterior.
- `roteiro.ts`: pose de entrada e de saída de cada capítulo. Os ids batem com `data-capitulo` nas seções.
- `linhaDoTempo.ts`: mede as seções, posiciona as poses em pixels de rolagem e liga a timeline ao ScrollTrigger.
- `cena/`: palco (renderer, luzes, câmera), caneta, documentos e assinatura, livros, trilha da tramitação e rede de dados. Os modelos são procedurais (sem arquivos GLB).
- `motor.ts`: renderiza só quando o estado muda, reconstrói a timeline em redimensionamentos e libera tudo ao desmontar.
- `Experiencia3D.tsx`: carrega o motor sob demanda. Com `prefers-reduced-motion`, sem WebGL2, com economia de dados ou em aparelho fraco, a página fica na versão estática, com as telas do sistema.
