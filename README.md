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
