import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { Newspaper, Tv, Building2, Quote, Radio, Award } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const Pixels = ({ cells }: { cells: number[] }) => (
  <div aria-hidden="true" className="grid size-3 shrink-0 grid-cols-3 gap-px">
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : "bg-border/30"} />
    ))}
  </div>
);

export type MediaMention = {
  outlet: string;
  category: string;
  quote: string;
  date: string;
  badge: string;
  type?: "newspaper" | "tv" | "radio";
};

export type ClientProfile = {
  name: string;
  sector: string;
  description: string;
  badge: string;
  location: string;
};

export type TrustMediaPixelSectionProps = {
  number?: string;
  label?: string;
  title?: string;
  tag?: string;
  description?: string;
  mediaItems?: MediaMention[];
  clientItems?: ClientProfile[];
  className?: string;
};

const DEFAULT_MEDIA: MediaMention[] = [
  {
    outlet: "Sul Informação",
    category: "Mídia Digital Algarve",
    quote: "K4Y Group impulsiona a reabilitação urbana e o setor de armazenamento moderno com padrões de excelência em Faro.",
    date: "2025",
    badge: "DESTAQUE REGIONAL",
    type: "newspaper"
  },
  {
    outlet: "Jornal do Algarve",
    category: "Imprensa Regional",
    quote: "Referência no desenvolvimento de infraestruturas sustentáveis e projetos de construção em Steel Frame no Algarve.",
    date: "2025",
    badge: "EDICAO ESPECIAL",
    type: "newspaper"
  },
  {
    outlet: "RTP Algarve",
    category: "Televisão Regional",
    quote: "Crescimento da procura de Self Storage em Faro reflete novas soluções de apoio a empresas e famílias na região.",
    date: "2024",
    badge: "COBERTURA MÍDIA",
    type: "tv"
  },
  {
    outlet: "Algarve Resident",
    category: "Imprensa Internacional",
    quote: "Projetos imobiliários inovadores em Faro atraem residentes e investidores com visão de longo prazo no Algarve.",
    date: "2025",
    badge: "IMPRENSA GLOBAL",
    type: "newspaper"
  },
  {
    outlet: "Barlavento",
    category: "Economia & Negócios",
    quote: "Modelos de gestão transparente e segurança avançada afirmam o K4Y Group como parceiro de confiança no sul do país.",
    date: "2024",
    badge: "ANALISE MERCADO",
    type: "radio"
  }
];

const DEFAULT_CLIENTS: ClientProfile[] = [
  {
    name: "Algarve Business Club",
    sector: "Rede Empresarial Regional",
    description: "Parceria de armazenamento estratégico e suporte logístico para empresas associadas no Distrito de Faro.",
    badge: "PARCEIRO CORPORATIVO",
    location: "Faro, Algarve"
  },
  {
    name: "Solpor Investimentos Imobiliários",
    sector: "Investimento Patrimonial",
    description: "Co-desenvolvimento de ativos residenciais e assessoria técnica em projetos no mercado algarvio.",
    badge: "INVESTIDOR CHAVE",
    location: "Algarve"
  },
  {
    name: "Faro Logistics & Mobility",
    sector: "Transporte e Distribuição",
    description: "Utilização das soluções de Self Storage para gestão de inventário e arquivo empresarial seguro.",
    badge: "CLIENTE SELF STORAGE",
    location: "Faro"
  },
  {
    name: "Loulé Prime Properties",
    sector: "Promoção Imobiliária",
    description: "Colaboração em soluções construtivas modulares de alta eficiência para empreendimentos de relevo.",
    badge: "PARCEIRO REAL ESTATE",
    location: "Loulé & Faro"
  },
  {
    name: "Algarve Tech Hub Network",
    sector: "Inovação & Tecnologia",
    description: "Apoio a startups e empresas tecnológicas com espaços flexíveis de arquivo e arrumação de equipamentos.",
    badge: "CLIENTE DESTAQUE",
    location: "Faro, Portugal"
  }
];

export default function TrustMediaPixelSection({
  number = "03",
  label = "CREDIBILIDADE",
  title = "Média & Clientes de Destaque",
  tag = "FARO & ALGARVE",
  description = "A confiança nos nossos serviços de Real Estate e Self Storage é comprovada pelas referências na comunicação social regional e por clientes corporativos de topo.",
  mediaItems = DEFAULT_MEDIA,
  clientItems = DEFAULT_CLIENTS,
  className
}: TrustMediaPixelSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [activeTab, setActiveTab] = useState<"all" | "media" | "clients">("all");

  const renderMediaIcon = (type?: string) => {
    switch (type) {
      case "tv":
        return <Tv className="size-5 text-accent" />;
      case "radio":
        return <Radio className="size-5 text-accent" />;
      case "newspaper":
      default:
        return <Newspaper className="size-5 text-accent" />;
    }
  };

  return (
    <section id="trust" aria-label={title} data-particle="close" className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-10">
          <ScrambleLabel
            text={number}
            chars={GLYPHS}
            duration={0.5}
            className="text-[length:var(--text-h3)] leading-none text-accent tabular-nums"
          />
          <div className="relative mt-2 w-full py-[0.35em] text-[length:var(--text-h1)]">
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 top-0 h-px origin-center bg-border"
            />
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h2
                initial={reduce ? false : { y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="text-balance uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-heading font-normal"
              >
                {title}
              </motion.h2>
            </div>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
            />
            {label && (
              <ScrambleLabel
                text={label}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block font-mono"
              />
            )}
            {tag && (
              <ScrambleLabel
                text={tag}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] right-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent lg:block font-mono"
              />
            )}
          </div>
          {description && (
            <p className="mt-4 max-w-2xl text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveTab("all")}
              className={cn(
                "px-4 py-1.5 text-[length:var(--text-small)] font-mono uppercase transition-colors border",
                activeTab === "all"
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent"
              )}
            >
              Todos ({mediaItems.length + clientItems.length})
            </button>
            <button
              onClick={() => setActiveTab("media")}
              className={cn(
                "px-4 py-1.5 text-[length:var(--text-small)] font-mono uppercase transition-colors border flex items-center gap-2",
                activeTab === "media"
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent"
              )}
            >
              <Newspaper className="size-3.5" /> Imprensa Regional ({mediaItems.length})
            </button>
            <button
              onClick={() => setActiveTab("clients")}
              className={cn(
                "px-4 py-1.5 text-[length:var(--text-small)] font-mono uppercase transition-colors border flex items-center gap-2",
                activeTab === "clients"
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent"
              )}
            >
              <Building2 className="size-3.5" /> Clientes de Referência ({clientItems.length})
            </button>
          </div>
        </div>

        {/* Media Mentions Block */}
        {(activeTab === "all" || activeTab === "media") && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-border">
              <Newspaper className="size-5 text-accent" />
              <h3 className="font-heading text-[length:var(--text-h3)] font-semibold uppercase tracking-tight text-foreground">
                Referências na Comunicação Social Regional
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mediaItems.map((item, index) => (
                <motion.div
                  key={`media-${item.outlet}-${index}`}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 * index }}
                  className="kit-card relative flex flex-col justify-between p-5 bg-card border border-border rounded-none transition-colors duration-300 hover:border-accent/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-background border border-border">
                          {renderMediaIcon(item.type)}
                        </div>
                        <div>
                          <h4 className="font-heading text-[length:var(--text-h3)] font-semibold uppercase tracking-tight text-foreground">
                            {item.outlet}
                          </h4>
                          <p className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-widest font-mono">
                            {item.category}
                          </p>
                        </div>
                      </div>
                      <Pixels cells={[1, 1, 0, 0, 1, 0, 0, 1, 1]} />
                    </div>

                    <div className="relative my-3 pl-3 border-l-2 border-accent/70">
                      <Quote className="size-4 text-accent/50 mb-1" />
                      <p className="text-[length:var(--text-small)] text-foreground italic leading-relaxed">
                        "{item.quote}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/40 text-[length:var(--text-label)]">
                    <span className="font-mono text-accent uppercase tracking-wider font-medium">
                      {item.badge}
                    </span>
                    <span className="text-muted-foreground uppercase font-mono">
                      {item.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* High-Profile Clients Block */}
        {(activeTab === "all" || activeTab === "clients") && (
          <div>
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-border">
              <Building2 className="size-5 text-accent" />
              <h3 className="font-heading text-[length:var(--text-h3)] font-semibold uppercase tracking-tight text-foreground">
                Clientes de Destaque & Parceiros Institucionais
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clientItems.map((client, index) => (
                <motion.div
                  key={`client-${client.name}-${index}`}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 * index }}
                  className="kit-card relative flex flex-col justify-between p-5 bg-card border border-border rounded-none transition-colors duration-300 hover:border-accent/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-background border border-border">
                          <Award className="size-5 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-heading text-[length:var(--text-h3)] font-semibold uppercase tracking-tight text-foreground">
                            {client.name}
                          </h4>
                          <p className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-widest font-mono">
                            {client.sector}
                          </p>
                        </div>
                      </div>
                      <Pixels cells={[1, 0, 1, 1, 1, 1, 1, 0, 1]} />
                    </div>

                    <p className="text-[length:var(--text-small)] text-muted-foreground mb-4 leading-relaxed">
                      {client.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/40 text-[length:var(--text-label)]">
                    <span className="font-mono text-accent uppercase tracking-wider font-medium">
                      {client.badge}
                    </span>
                    <span className="text-muted-foreground uppercase font-mono">
                      {client.location}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
