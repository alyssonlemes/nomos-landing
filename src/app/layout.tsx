import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import Script from "next/script";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BRAND } from "@/lib/brand";

import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-nomos-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const display = Source_Serif_4({
  variable: "--font-nomos-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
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
    <html lang="pt-BR" className={`${sans.variable} ${display.variable} scroll-smooth`} suppressHydrationWarning>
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
