import { useState } from "react";
import { ShieldCheck, Newspaper, Building2, ChevronRight, X } from "lucide-react";

export type TrustItem = {
  label: string;
  type: "media" | "client" | "badge";
  detail: string;
};

const DEFAULT_ITEMS: TrustItem[] = [
  { label: "Sul Informação", type: "media", detail: "Destaque Reabilitação em Faro" },
  { label: "Jornal do Algarve", type: "media", detail: "Referência Steel Frame & Infraestruturas" },
  { label: "RTP Algarve", type: "media", detail: "Inovação Self Storage no Sul" },
  { label: "Algarve Business Club", type: "client", detail: "Parceiro Corporativo" },
  { label: "Solpor Investimentos", type: "client", detail: "Investidor de Referência" },
  { label: "Faro Logistics Hub", type: "client", detail: "Cliente Self Storage" },
];

export default function FloatingTrustBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      aria-label="Barra de Confiança e Média"
      className="sticky top-16 z-30 w-full border-y border-border bg-card/95 backdrop-blur-md px-4 py-2.5 shadow-sm transition-all"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Left Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex size-6 items-center justify-center bg-accent text-accent-foreground rounded-none font-mono text-xs font-bold">
            <ShieldCheck className="size-4" />
          </span>
          <span className="hidden sm:inline font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-foreground">
            Confiança & Imprensa:
          </span>
        </div>

        {/* Ticker / Highlights list */}
        <div className="flex flex-1 items-center overflow-x-auto no-scrollbar gap-6 py-0.5 text-[length:var(--text-small)]">
          {DEFAULT_ITEMS.map((item, index) => (
            <a
              key={`${item.label}-${index}`}
              href="#trust"
              className="group flex items-center gap-2 whitespace-nowrap text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.type === "media" ? (
                <Newspaper className="size-3.5 text-accent shrink-0" />
              ) : (
                <Building2 className="size-3.5 text-accent shrink-0" />
              )}
              <span className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors">
                {item.label}
              </span>
              <span className="hidden md:inline font-mono text-[length:var(--text-label)] text-muted-foreground uppercase border-l border-border/60 pl-2">
                {item.detail}
              </span>
            </a>
          ))}
        </div>

        {/* Action & Dismiss */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#trust"
            className="flex items-center gap-1 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-accent hover:underline"
          >
            Ver Destaques <ChevronRight className="size-3.5" />
          </a>
          <button
            onClick={() => setVisible(false)}
            aria-label="Fechar barra de confiança"
            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
