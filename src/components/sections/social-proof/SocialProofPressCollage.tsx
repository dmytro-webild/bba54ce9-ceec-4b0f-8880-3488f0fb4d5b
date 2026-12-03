import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { formatStephenson } from "@/utils/formatStephenson";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cover = { imageSrc: string; imageAlt?: string };
type Logo = { name: string; imageSrc?: string };

type SocialProofPressCollageProps = {
  label?: string;
  titleHeavy?: string;
  titleSerif?: string;
  text?: string;
  buttonText?: string;
  buttonHref?: string;
  covers?: Cover[];
  partnersHeavy?: string;
  partnersSerif?: string;
  partnersText?: string;
  logos?: Logo[];
  signaturePath?: string;
  ariaLabel?: string;
  className?: string;
};

const SIGNATURE =
  "M8 86 C 30 40 52 8 46 30 S 30 96 44 88 S 78 20 92 14 S 70 92 84 86 S 120 40 132 44 S 118 84 132 80 S 168 36 178 40 S 162 82 178 78 S 214 38 226 44 S 212 82 228 76 S 270 46 292 52";

const SLOTS = [
  { left: 30, top: 0, width: 42, rotate: 0 },
  { left: 72, top: 4, width: 22, rotate: 3 },
  { left: 2, top: 46, width: 25, rotate: -4 },
  { left: 46, top: 52, width: 25, rotate: 6 },
  { left: 70, top: 48, width: 24, rotate: -2 },
  { left: 10, top: 6, width: 19, rotate: -7 },
];

const defaultCovers: Cover[] = [
  { imageSrc: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Founder portrait on a magazine cover" },
  { imageSrc: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Founder interview cover" },
  { imageSrc: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Leaders list cover" },
  { imageSrc: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Top 100 travel leaders cover" },
];

const defaultLogos: Logo[] = [{ name: "Altitude" }, { name: "Geneva Ledger" }, { name: "Voyager" }, { name: "Le Jet" }, { name: "Monarch" }, { name: "Skyline" }];

const LOGO_STYLES = [
  "font-serif text-[length:var(--text-h3)] italic",
  "text-[length:var(--text-h3)] font-[number:var(--heading-weight)] uppercase [font-stretch:78%]",
  "text-[length:var(--text-body-lg)] font-semibold uppercase tracking-[0.3em]",
  "font-serif text-[length:var(--text-h3)]",
  "text-[length:var(--text-h3)] font-light italic tracking-[-0.03em]",
];

const SocialProofPressCollage = ({
  label = "In the press",
  titleHeavy = "Top 100",
  titleSerif = "Leaders",
  text = "Aurel Vance founded Aurel Vance Aviation in Geneva and still takes the first call on every new charter. Today the company flies guests to more than 40 private terminals worldwide, and the travel press has named him among Europe's Top 100 travel leaders three years running.",
  buttonText = "Read the press",
  buttonHref = "#",
  covers = defaultCovers,
  partnersHeavy = "Partners",
  partnersSerif = "& Press",
  partnersText = "Organisations that share our standard for precision, discretion and five star service.",
  logos = defaultLogos,
  signaturePath = SIGNATURE,
  ariaLabel,
  className,
}: SocialProofPressCollageProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const run = logos.length ? Array.from({ length: Math.ceil(8 / logos.length) }).flatMap(() => logos) : [];

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? label ?? "In the press"} className={cn("relative overflow-hidden bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[5fr_7fr]">
        <div className="order-2 flex flex-col items-start gap-[clamp(1.25rem,2vw,1.75rem)] lg:order-1">
          {label && (
            <div className="flex items-center gap-2">
              <svg aria-hidden viewBox="0 0 30 24" className="h-5 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M8 22 L16 2 M14 22 L22 2 M3 13 L27 10" />
              </svg>
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] opacity-70">{label}</p>
            </div>
          )}
          <JetexTitle heavy={titleHeavy} serif={titleSerif} />
          {text && <p className="max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.35] opacity-80">{formatStephenson(text)}</p>}
          {buttonText && (
            <a href={buttonHref} className="btn-primary">
              <p className="btn-label">{buttonText}</p>
              <svg aria-hidden viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9 L9 3 M4 3 H9 V8" />
              </svg>
            </a>
          )}
        </div>
        {covers.length > 0 && (
          <div className="relative order-1 mx-auto aspect-[5/4] w-full max-w-[26rem] lg:order-2 lg:max-w-none">
            {covers.slice(0, 12).map((cover, index) => {
              const slot = SLOTS[index % SLOTS.length];
              const lap = Math.floor(index / SLOTS.length) * 4;
              return (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{ width: `${slot.width}%`, zIndex: index === 0 ? 1 : index + 1 }}
                  initial={reduce ? false : { left: "38%", top: "14%", rotate: (index % 3) * 4 - 4 }}
                  whileInView={{ left: `${slot.left + lap}%`, top: `${slot.top + lap}%`, rotate: slot.rotate }}
                  animate={reduce ? { left: `${slot.left + lap}%`, top: `${slot.top + lap}%`, rotate: slot.rotate } : undefined}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.1 + index * 0.06 }}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_55%,transparent)]">
                    <Media src={cover.imageSrc} alt={cover.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {(partnersHeavy || partnersSerif || run.length > 0) && (
        <div className="relative mt-[clamp(4rem,9vw,8rem)]">
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-start gap-[var(--gap)] lg:flex-row lg:items-center lg:gap-[clamp(3rem,10vw,10rem)]">
            <svg aria-hidden viewBox="0 0 300 100" className="pointer-events-none absolute -top-[30%] left-0 h-[160%] w-[min(100%,46rem)] text-muted-foreground opacity-35" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d={signaturePath}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.6, ease: kit.ease }}
              />
            </svg>
            <JetexTitle heavy={partnersHeavy} serif={partnersSerif} className="relative text-[length:var(--text-h2)]" />
            {partnersText && <p className="relative max-w-[22rem] text-[length:var(--text-body)] leading-[1.4] opacity-80">{formatStephenson(partnersText)}</p>}
          </div>
          {run.length > 0 && (
            <div className="relative mt-[clamp(2.5rem,5vw,4rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-[marquee-horizontal_36s_linear_infinite] motion-reduce:animate-none">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-[clamp(3rem,6vw,5.5rem)] pr-[clamp(3rem,6vw,5.5rem)]">
                    {run.map((logo, index) => (
                      <li key={index} className="shrink-0">
                        {logo.imageSrc ? (
                          <Media src={logo.imageSrc} alt={copy === 0 ? logo.name : ""} loading="lazy" decoding="async" className="h-[clamp(1.75rem,3vw,2.5rem)] w-auto object-contain" />
                        ) : (
                          <p className={cn("whitespace-nowrap leading-none", LOGO_STYLES[index % LOGO_STYLES.length])}>{logo.name}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default SocialProofPressCollage;
