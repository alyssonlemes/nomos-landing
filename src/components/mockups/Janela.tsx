import type { ReactNode } from "react";

/** Moldura discreta de uma tela do sistema. */
export function Janela({ titulo, children, className = "" }: { titulo: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-nm-line bg-nm-card shadow-[0_30px_70px_-40px_rgb(0_0_0/0.45)] ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-3 border-b border-nm-line px-4 py-3">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-nm-line" />
          <span className="size-2 rounded-full bg-nm-line" />
          <span className="size-2 rounded-full bg-nm-line" />
        </span>
        <span className="text-[11px] font-medium tracking-wide text-nm-muted">{titulo}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function Rotulo({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-nm-muted">{children}</p>;
}

export function Selo({ children, forte = false }: { children: ReactNode; forte?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
        forte ? "bg-nm-accent text-nm-on-accent" : "border border-nm-line text-nm-muted"
      }`}
    >
      {children}
    </span>
  );
}
