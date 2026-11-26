import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { Award, ShieldCheck, Building2, Warehouse, MapPin, CheckCircle2 } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const Pixels = ({ cells }: { cells: number[] }) => (
  <div aria-hidden="true" className="grid size-3 shrink-0 grid-cols-3 gap-px">
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : "bg-border/30"} />
    ))}
  </div>
);

export type PartnerBadge = {
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  location: string;
  icon?: "award" | "shield" | "building" | "warehouse" | "mappin" | "check";
};

export type CertificationsPixelStripProps = {
  number?: string;
  label?: string;
  title?: string;
  tag?: string;
  description?: string;
  items?: PartnerBadge[];
  className?: string;
};

const DEFAULT_ITEMS: PartnerBadge[] = [
  {
    title: "IMPIC",
    subtitle: "Licença AMI Mediação Imobiliária",
    badge: "LICENÇA AMI [CONFIRMAR]",
    description: "Regulação e supervisão oficial das atividades de mediação imobiliária e construção em Portugal.",
    location: "Portugal / Algarve",
    icon: "award"
  },
  {
    title: "APEMIP",
    subtitle: "Associação de Mediação Imobiliária",
    badge: "MEMBRO AUTORIZADO",
    description: "Associação dos Profissionais e Empresas de Mediação Imobiliária de Portugal, garantindo ética e transparência.",
    location: "Nacional & Regional",
    icon: "shield"
  },
  {
    title: "ACRAL Faro",
    subtitle: "Associação Empresarial do Algarve",
    badge: "PARCEIRO EMPRESARIAL",
    description: "Associação do Comércio e Serviços da Região do Algarve, promovendo o desenvolvimento económico em Faro.",
    location: "Faro, Algarve",
    icon: "building"
  },
  {
    title: "APSS Portugal",
    subtitle: "Associação Portuguesa de Self Storage",
    badge: "PADRÃO SEGURANÇA",
    description: "Normas de excelência, segurança de acessos 24/7 e gestão de instalações de armazenamento.",
    location: "Portugal",
    icon: "warehouse"
  },
  {
    title: "Município de Faro",
    subtitle: "Desenvolvimento Local & Urbano",
    badge: "AUTORIDADE LOCAL",
    description: "Parceria e investimento continuado na requalificação e infraestrutura do concelho de Faro.",
    location: "Faro, Portugal",
    icon: "mappin"
  },
  {
    title: "CCDR Algarve",
    subtitle: "Desenvolvimento Regional",
    badge: "CONFORMIDADE REGIONAL",
    description: "Alinhamento com as diretrizes de desenvolvimento sustentável e ordenamento do território algarvio.",
    location: "Região do Algarve",
    icon: "check"
  }
];

export default function CertificationsPixelStrip({
  number = "07",
  label = "CREDIBILIDADE",
  title = "Certificações & Parceiros",
  tag = "FARO & ALGARVE",
  description = "Reforçamos a credibilidade profissional do K4Y Group através do rigoroso cumprimento de normas, licenças oficiais do setor e parcerias estratégicas no Distrito de Faro.",
  items = DEFAULT_ITEMS,
  className
}: CertificationsPixelStripProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const renderIcon = (iconName?: string) => {
    switch (iconName) {
      case "award":
        return <Award className="size-5 text-accent" />;
      case "shield":
        return <ShieldCheck className="size-5 text-accent" />;
      case "building":
        return <Building2 className="size-5 text-accent" />;
      case "warehouse":
        return <Warehouse className="size-5 text-accent" />;
      case "mappin":
        return <MapPin className="size-5 text-accent" />;
      case "check":
      default:
        return <CheckCircle2 className="size-5 text-accent" />;
    }
  };

  return (
    <section aria-label={title} data-particle="close" className={cn("relative py-[var(--section-space)] text-foreground", className)}>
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
                className="text-balance uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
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
                className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block"
              />
            )}
            {tag && (
              <ScrambleLabel
                text={tag}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] right-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent lg:block"
              />
            )}
          </div>
          {description && (
            <p className="mt-4 max-w-2xl text-[length:var(--text-body)] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Badges / Logos Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 * index }}
              className="kit-card relative flex flex-col justify-between p-5 bg-card border border-border rounded-none transition-colors duration-300 hover:border-accent/60"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-background border border-border">
                      {renderIcon(item.icon)}
                    </div>
                    <div>
                      <h3 className="font-heading text-[length:var(--text-h3)] font-semibold uppercase tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-widest">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <Pixels cells={[1, 0, 1, 0, 1, 0, 1, 0, 1]} />
                </div>

                <p className="text-[length:var(--text-small)] text-muted-foreground mb-4 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/40 text-[length:var(--text-label)]">
                <span className="font-mono text-accent uppercase tracking-wider font-medium">
                  {item.badge}
                </span>
                <span className="text-muted-foreground uppercase">
                  {item.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
