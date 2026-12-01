import { CtaSection } from "@/components/sections/CtaSection";
import { EquipeSection } from "@/components/sections/EquipeSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FuncionalidadesSection } from "@/components/sections/FuncionalidadesSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FuncionalidadesSection />
      <EquipeSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
