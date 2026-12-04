import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import Media from "@/components/kit/Media";
import { formatStephenson } from "@/utils/formatStephenson";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type BookItem = {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  highlights: string[];
  formats: string[];
  purchaseUrl?: string;
  purchaseLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
};

type BooksShowcaseProps = {
  label?: string;
  titleHeavy?: string;
  titleSerif?: string;
  description?: string;
  books?: BookItem[];
  bulkTitle?: string;
  bulkDescription?: string;
  bulkButtonText?: string;
  bulkButtonHref?: string;
  className?: string;
};

const DEFAULT_BOOKS: BookItem[] = [
  {
    id: "finding-my-brother",
    title: "Finding My Brother",
    subtitle: "Family, Secrets, and the Courage to Seek the Truth",
    badge: "Featured Novel & Keynote",
    description:
      "Set in rural East Texas, Finding My Brother is a family mystery inspired by Marcus Lee Stephenson’s Greenville roots. The novel asks a question that feels personal long after the last page: What happens when the truth you’re searching for changes how you see the people you love?\n\nIn his companion keynote, Marcus draws on the novel and his own East Texas upbringing to explore how family stories shape our identity, why some truths are hard to talk about, and what it takes to start those conversations. Through storytelling and reflection, he invites audiences to consider which stories they’ve inherited and which ones they want to pass on.",
    coverImage: "https://storage.googleapis.com/webild/users/user_3MynWtiFJJdcvQrBcs9knovBfeR/uploaded-1796334937318-k6qu42cc.png",
    coverAlt: "Finding My Brother: Family, Secrets, and the Courage to Seek the Truth by Marcus Lee Stephenson",
    highlights: [
      "Recognize how family stories and silences shape what we believe about ourselves.",
      "Approach difficult conversations with curiosity, honesty, and compassion.",
      "Consider how discovering the truth can change our understanding of family and belonging."
    ],
    formats: ["Hardcover", "Paperback", "Audiobook", "eBook"],
    purchaseUrl: "https://www.barnesandnoble.com/w/finding-my-brother-marcus-lee-stephenson/1150792787?ean=9798182516884",
    purchaseLabel: "Explore the Book",
    secondaryUrl: "mailto:marcusstephenson215@gmail.com",
    secondaryLabel: "Book Marcus to Speak"
  },
  {
    id: "media-by-design",
    title: "Media by Design",
    subtitle: "Crafting Stories That Move Markets",
    badge: "Industry Favorite",
    description:
      "Inside the playbook of modern media creation. Marcus shares battle-tested storytelling strategies and broadcasting frameworks to help creators, podcast hosts, and visionary brands capture attention and build dedicated movements.",
    coverImage: "https://img.b2bpic.net/free-vector/abstract-poster-template-set-with-gradient-circles_354956-1231.jpg",
    coverAlt: "Abstract poster template set with gradient circles",
    highlights: [
      "High-Impact Audio & Video Production Frameworks",
      "Audience Retention & Community Building",
      "Scaling Digital Content into Cultural Influence"
    ],
    formats: ["Hardcover", "Paperback", "Digital Edition"],
    purchaseUrl: "mailto:marcusstephenson215@gmail.com",
    purchaseLabel: "Order Book / Info"
  },
  {
    id: "voices-of-influence",
    title: "Voices of Influence",
    subtitle: "Conversations on Leadership & Legacy",
    badge: "New Release",
    description:
      "A curated compilation of pivotal lessons, strategic breakthroughs, and candid reflections distilled from over 150+ high-profile interviews with world-class CEOs, founders, and media pioneers hosted by Marcus Lee Stephenson.",
    coverImage: "https://img.b2bpic.net/free-vector/quote-card-black-background_53876-116051.jpg",
    coverAlt: "Quote card on black background",
    highlights: [
      "Key Lessons from 150+ Top Industry Leaders",
      "Navigating Critical Strategic Crossroads",
      "Building a Sustainable Personal & Brand Legacy"
    ],
    formats: ["Hardcover", "Audiobook", "Signed Collector's Edition"],
    purchaseUrl: "mailto:marcusstephenson215@gmail.com",
    purchaseLabel: "Order Book / Info"
  }
];

export default function BooksShowcase({
  label = "Published Works",
  titleHeavy = "Books By",
  titleSerif = "Marcus Lee Stephenson",
  description = "Explore published books and practical guides on authentic leadership, media influence, and executive storytelling.",
  books = DEFAULT_BOOKS,
  bulkTitle = "Order Books for Your Event or Team",
  bulkDescription = "Bring Marcus Lee Stephenson's books to your next keynote summit, corporate retreat, or executive workshop. Signed copy bundles and bulk event discounts available.",
  bulkButtonText = "Request Bulk Order & Signed Copies",
  bulkButtonHref = "mailto:marcusstephenson215@gmail.com",
  className
}: BooksShowcaseProps) {
  const reduce = useReducedMotion();

  return (
    <section className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-[clamp(3rem,6vw,5rem)]">
          {label && (
            <p className="mb-[clamp(0.75rem,1.5vw,1.25rem)] text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </p>
          )}
          <JetexTitle heavy={titleHeavy} serif={titleSerif} align="center" className="text-[length:clamp(1.85rem,1.15rem+3.1vw,3.85rem)]" />
          {description && (
            <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[54ch] text-[length:var(--text-body)] text-muted-foreground">
              {formatStephenson(description)}
            </p>
          )}
        </div>

        {/* Books List */}
        <div className="flex flex-col gap-[clamp(2.5rem,5vw,4.5rem)]">
          {books.map((book, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={book.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.15 }}
                className={cn(
                  "group relative overflow-hidden rounded-[var(--radius-card)] border border-border/50 bg-card p-[clamp(1.5rem,3.5vw,3rem)] shadow-lg transition-all duration-300 hover:border-accent/40",
                  "grid grid-cols-1 gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12 lg:items-center"
                )}
              >
                {/* Book Cover */}
                <div
                  className={cn(
                    "relative flex items-center justify-center lg:col-span-5",
                    isEven ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <div className="relative aspect-[3/4] w-[min(100%,18rem)] overflow-hidden rounded-[var(--radius-card)] border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                    <Media
                      src={book.coverImage}
                      alt={book.coverAlt}
                      className="size-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                  </div>
                </div>

                {/* Book Details */}
                <div
                  className={cn(
                    "flex flex-col lg:col-span-7",
                    isEven ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  {book.badge && (
                    <div className="mb-3">
                      <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent border border-accent/30">
                        {book.badge}
                      </span>
                    </div>
                  )}

                  <h3 className="text-[length:var(--text-h3)] font-sans font-bold uppercase tracking-tight text-foreground">
                    {book.title}
                  </h3>
                  <p className="font-serif italic text-[length:var(--text-body)] text-muted-foreground mb-4">
                    {book.subtitle}
                  </p>

                  <div className="mb-6 space-y-3 text-[length:var(--text-body)] leading-relaxed text-foreground/90">
                    {book.description.split("\n\n").map((para, pIdx) => (
                      <p key={pIdx}>{formatStephenson(para)}</p>
                    ))}
                  </div>

                  {/* Key Highlights */}
                  {book.highlights.length > 0 && (
                    <div className="mb-6">
                      <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Key Takeaways:
                      </p>
                      <ul className="flex flex-col gap-2">
                        {book.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-[length:var(--text-small)] text-foreground/90">
                            <span className="size-1.5 rounded-full bg-accent mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Formats & Purchase CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-4 mt-auto">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[length:var(--text-small)] text-muted-foreground font-medium">
                        Formats:
                      </span>
                      {book.formats.map((fmt, fIdx) => (
                        <span
                          key={fIdx}
                          className="rounded-md bg-secondary/60 px-2.5 py-0.5 text-[length:var(--text-small)] font-medium text-foreground/80 border border-border/40"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {book.purchaseUrl && (
                        <CharacterStaggerButton
                          unstyled
                          text={book.purchaseLabel || "Explore the Book"}
                          href={book.purchaseUrl}
                          className="btn-primary"
                        />
                      )}
                      {book.secondaryUrl && (
                        <a
                          href={book.secondaryUrl}
                          className="btn-secondary text-[length:var(--text-small)] font-medium inline-flex items-center gap-1.5"
                        >
                          <span>{book.secondaryLabel || "Book Marcus to Speak"}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bulk Orders Banner */}
        {bulkTitle && (
          <div className="mt-[clamp(3rem,6vw,5rem)] rounded-[var(--radius-card)] border border-accent/30 bg-accent/10 p-[clamp(1.75rem,4vw,3rem)] text-center relative overflow-hidden">
            <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
            <div aria-hidden="true" className="absolute -left-12 -bottom-12 size-48 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
            
            <ColorBlockReveal flow direction="right" colorClassName="bg-current" className="mx-auto w-fit">
              <h3 className="text-[length:var(--text-h3)] font-sans font-bold uppercase tracking-tight text-foreground mb-2">
                {bulkTitle}
              </h3>
            </ColorBlockReveal>

            <p className="mx-auto max-w-[60ch] text-[length:var(--text-body)] text-muted-foreground mb-6">
              {formatStephenson(bulkDescription)}
            </p>

            {bulkButtonText && bulkButtonHref && (
              <div className="flex justify-center">
                <a href={bulkButtonHref} className="btn-primary inline-flex items-center gap-2">
                  <span>{bulkButtonText}</span>
                  <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9 L9 3 M4 3 H9 V8" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
