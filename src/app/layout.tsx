import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BRAND } from "@/lib/brand";

import "./globals.css";

// Fontes servidas pelo próprio site (arquivos em ./fontes, licença OFL-1.1).
// O build não depende de baixar nada do Google Fonts.
const sans = localFont({
  src: "./fontes/plus-jakarta-sans-latin.woff2",
  variable: "--font-nomos-sans",
  weight: "200 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const display = localFont({
  src: "./fontes/source-serif-4-latin.woff2",
  variable: "--font-nomos-display",
  weight: "200 900",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

// Marca que o JS está ativo: só então as animações de entrada escondem o estado inicial.
const jsAtivoScript = `document.documentElement.classList.add("nm-js");`;

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description:
    "Gestão jurídica para escritórios de advocacia: processos preenchidos pelo DataJud, prazos contados, atividades da equipe, dashboard e jurimetria sobre o tempo de tramitação.",
  keywords: ["Nomos", "gestão jurídica", "escritório de advocacia", "jurimetria", "DataJud"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-nm-surface text-nm-ink antialiased">
        <Script id="nomos-js" strategy="beforeInteractive">
          {jsAtivoScript}
        </Script>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
