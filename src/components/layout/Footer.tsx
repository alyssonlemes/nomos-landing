import { BrandMark } from "@/components/layout/BrandMark";
import { BRAND, CONTACT_EMAIL, CONTATO_URL } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-nm-line bg-nm-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <BrandMark />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-nm-muted">{BRAND.tagline}</p>
        </div>
        <div className="text-sm text-nm-muted md:text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.16em]">Comercial</p>
          <a href={CONTATO_URL} className="mt-2 block break-all font-medium text-nm-ink hover:underline">
            {CONTACT_EMAIL}
          </a>
          <p className="mt-6 text-xs">
            © {new Date().getFullYear()} {BRAND.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
