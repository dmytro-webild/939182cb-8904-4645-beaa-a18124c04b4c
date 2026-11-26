import { motion, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  title: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  button?: { text: string; href: string };
};

type PricingPixelPlansProps = {
  number?: string;
  title?: string;
  label?: string;
  items?: Plan[];
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  {
    title: "Pre-seed",
    price: "$500k",
    period: "First check",
    description: "For technical founders with a prototype and a sharp thesis.",
    features: ["Lead or co-lead", "Weekly partner time", "Hiring support"],
    button: { text: "Pitch us", href: "#contact" },
  },
  {
    title: "Seed",
    price: "$2M",
    period: "Lead check",
    description: "For teams with early users and a clear path to revenue.",
    features: ["Board seat", "Go-to-market sprint", "Follow-on reserves"],
    button: { text: "Pitch us", href: "#contact" },
  },
  {
    title: "Series A",
    price: "$8M",
    period: "Up to",
    description: "For companies scaling a product the market already wants.",
    features: ["Board seat", "Executive hiring", "Pro rata through B"],
    button: { text: "Pitch us", href: "#contact" },
  },
];

const GLYPHS = " .:*+<>/oO#";

const hash = (a: number) => {
  const s = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const columns = (count: number) => {
  if (count <= 1) return "lg:grid-cols-1 lg:max-w-[28rem] lg:mx-auto";
  if (count === 2) return "lg:grid-cols-2";
  if (count === 4) return "lg:grid-cols-2 xl:grid-cols-4";
  return "lg:grid-cols-3";
};

const PricingPixelPlans = ({ number = "08", title = "Programs", label = "SEC-08", items = DEFAULT_ITEMS, className }: PricingPixelPlansProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const cardVariants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 48 },
    show: (delay: number) => ({
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      transition: { duration: kit.slow, ease: kit.easeInOut, delay },
    }),
  };

  return (
    <section aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <ScrambleLabel
            text={number}
            chars={GLYPHS}
            duration={0.5}
            className="text-[length:var(--text-h3)] leading-none text-accent"
          />
          <div className="relative mt-[0.5rem] w-full py-[0.35em] text-[length:var(--text-h1)]">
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
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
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
          </div>
        </div>

        <ul className={cn("mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-2", columns(items.length))}>
          {items.map((item, index) => (
            <motion.li
              key={index}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="flex min-w-0"
            >
              <DepthTiltCard maxTilt={6} className="flex w-full min-w-0">
              <motion.div
                custom={hash(index + 1) * 0.3}
                variants={cardVariants}
                className="kit-card flex h-full w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]"
              >
                <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{item.title}</h3>
                <div className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-col gap-2">
                  {item.period && (
                    <ScrambleLabel
                      text={item.period}
                      chars={GLYPHS}
                      duration={0.5}
                      delay={0.4}
                      className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent"
                    />
                  )}
                  <p className="whitespace-nowrap text-[length:calc(var(--text-h2)*0.85)] font-light uppercase leading-[0.9] tracking-[-0.05em]">
                    {item.price}
                  </p>
                </div>
                {item.description && (
                  <p className="mt-4 max-w-[30ch] text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">
                    {item.description}
                  </p>
                )}
                {item.features && item.features.length > 0 && (
                  <ul className="mt-[clamp(1.5rem,2.5vw,2rem)] flex flex-col">
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 border-t border-border py-3 last:border-b">
                        <div aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
                        <p className="text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.01em]">{feature}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {item.button && (
                  <div className="mt-auto pt-[clamp(1.5rem,2.5vw,2rem)]">
                    <a href={item.button.href} className="btn-secondary w-full bg-background">
                      <p className="btn-label">{item.button.text}</p>
                    </a>
                  </div>
                )}
              </motion.div>
              </DepthTiltCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingPixelPlans;
