import { useEffect, useRef, type CSSProperties } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

type MetricsSignatureCountProps = {
  title?: string;
  serifTitle?: string;
  description?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const format = (n: number) => Math.round(n).toLocaleString("en-US");

const Count = ({ value, prefix = "", suffix = "", delay }: { value: number; prefix?: string; suffix?: string; delay: number }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduce || !node) return;
    const controls = animate(0, value, {
      duration: 1.6,
      delay,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (n) => {
        node.textContent = `${prefix}${format(n)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix, delay]);

  return (
    <>
      <p className="sr-only">{String(value)}</p>
      <p
        ref={ref}
        aria-hidden="true"
        className="whitespace-nowrap text-[length:min(var(--text-display),22cqi)] font-[number:var(--heading-weight)] uppercase leading-[0.9] tracking-[var(--heading-tracking)] tabular-nums [font-family:var(--font-heading)] [font-stretch:78%]"
      >
        {`${prefix}${format(value)}${suffix}`}
      </p>
    </>
  );
};

const defaultItems: Metric[] = [
  { value: 40, suffix: "+", label: "Private terminals worldwide" },
  { value: 1200, label: "Flights planned each year" },
  { value: 24, suffix: "/7", label: "One founder line, any hour" },
];

const MetricsSignatureCount = ({
  title = "In numbers",
  serifTitle = "Since day one",
  description = "A small house with a long reach, measured the way our guests feel it.",
  items = defaultItems,
  ariaLabel,
  className,
}: MetricsSignatureCountProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const list = items.slice(0, 12);

  return (
    <section aria-label={ariaLabel ?? title ?? "Key figures"} className={cn("relative overflow-hidden bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <svg
        aria-hidden
        viewBox="0 0 900 300"
        fill="none"
        className="pointer-events-none absolute left-[-4%] top-[calc(var(--section-space)-4%)] w-[min(110vw,68rem)] stroke-current opacity-[0.09]"
      >
        <motion.path
          d="M40 230 C120 120 170 40 210 30 C240 24 170 190 150 260 C140 290 230 140 290 70 C330 24 300 200 280 250 C300 180 360 110 400 90 C430 76 380 220 370 250 C400 170 450 120 490 110 C520 104 470 230 470 250 C500 190 540 150 570 140 C600 132 560 230 580 240 C620 250 700 170 760 150 C800 136 860 160 880 190"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2.4, ease: kit.easeInOut }}
        />
      </svg>
      <div className="relative mx-auto w-[var(--container)]">
        <div className="mb-[clamp(3rem,7vw,6rem)] flex flex-col gap-[clamp(1.25rem,2.5vw,2rem)] lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--gap)]">
          <JetexTitle heavy={title} serif={serifTitle} />
          {description && (
            <p className="max-w-[24rem] text-[length:var(--text-body)] leading-[1.4] opacity-80 lg:w-[40%]">{description}</p>
          )}
        </div>
        <ul
          style={{ "--cols": Math.min(list.length, 4) } as CSSProperties}
          className="grid grid-cols-1 gap-y-[clamp(2rem,6vw,3rem)] sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:gap-x-0"
        >
          {list.map((item, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.08 }}
              className="flex min-w-0 flex-1 flex-col gap-[clamp(0.5rem,1vw,0.875rem)] [container-type:inline-size] lg:border-l lg:border-current/15 lg:px-[clamp(1rem,2vw,2rem)] lg:[&:nth-child(4n+1)]:border-l-0 lg:[&:nth-child(4n+1)]:pl-0"
            >
              <Count value={item.value} prefix={item.prefix} suffix={item.suffix} delay={0.15 + i * 0.1} />
              <p className="text-[length:var(--text-small)] leading-[1.4] opacity-75 [overflow-wrap:break-word]">{item.label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MetricsSignatureCount;
