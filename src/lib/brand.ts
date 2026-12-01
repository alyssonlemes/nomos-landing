export const BRAND = {
  name: "Nomos",
  product: "Gestão jurídica",
  tagline: "Gestão jurídica para escritórios de advocacia.",
} as const;

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "alyssondiamantino@gmail.com";

const ASSUNTO = "Quero conhecer o Nomos";
const MENSAGEM = "Olá! Gostaria de conhecer o Nomos para o meu escritório.";

export const CONTATO_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(ASSUNTO)}&body=${encodeURIComponent(MENSAGEM)}`;
