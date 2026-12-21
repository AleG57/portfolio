import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { GENIE_END_EVENT, genieActive } from "@/lib/genie";

/** The word LaTeX, set the way the logo is. */
export const LatexMark = () => (
  <span className="font-serif text-lg leading-none tracking-tight" aria-label="LaTeX">
    <span aria-hidden="true">
      L
      <span className="inline-block text-[0.72em] -ml-[0.2em] -mr-[0.04em] -translate-y-[0.28em] uppercase">a</span>
      T
      <span className="inline-block -ml-[0.06em] -mr-[0.03em] translate-y-[0.18em]">E</span>
      X
    </span>
  </span>
);

export interface GalleryCard {
  title: string;
  tag: string;
  description: string;
  /** GitHub repo or dedicated page. */
  href: string;
  linkLabel: string;
  image: string;
  /** Show the whole picture on white instead of filling the frame (for diagrams). */
  wholeImage?: boolean;
  imageAlt: string;
  /** Symbol shown over the picture. */
  mark: ReactNode;
  /** Three glow tokens from index.css used for the back of the card. */
  colors: [string, string, string];
}

interface CardGalleryProps {
  title: string;
  intro: string;
  /** Class from index.css that paints the colorful page background. */
  backdrop: string;
  testId: string;
  cards: GalleryCard[];
}

/** A page with a heading and a sideways-scrolling row of cards that flip in one by one. */
const CardGallery = ({ title, intro, backdrop, testId, cards }: CardGalleryProps) => {
  const reduceMotion = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  // The cards wait face down until the page has finished pouring out of its button.
  const [shown, setShown] = useState(() => !genieActive());

  useEffect(() => {
    const show = () => setShown(true);
    window.addEventListener(GENIE_END_EVENT, show);
    return () => window.removeEventListener(GENIE_END_EVENT, show);
  }, []);

  const scrollBy = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(320, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const plural = title.toLowerCase();

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Navigation />

      <div data-testid={testId} data-state={shown ? "open" : "closed"} className={`min-h-screen ${backdrop}`}>
        <main className="min-h-screen pt-40 pb-16">
          <div className="max-w-6xl mx-auto px-8">
            <h1 className="heading-display text-5xl md:text-7xl text-foreground mb-6 leading-[0.95]">{title}</h1>
            <div className="flex items-end justify-between gap-6 mb-10">
              <p className="body-text">{intro}</p>
              <div className="hidden sm:flex items-center gap-2">
                <button type="button" className="rect-button w-10 px-0" aria-label={`Previous ${plural}`} onClick={() => scrollBy(-1)}>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button type="button" className="rect-button w-10 px-0" aria-label={`Next ${plural}`} onClick={() => scrollBy(1)}>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={scroller}
            role="list"
            aria-label={title}
            className="flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-8 px-8 pt-6 pb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:px-[max(2rem,calc((100vw-72rem)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          >
            {cards.map((card, index) => {
              const back = {
                "--c1": `var(${card.colors[0]})`,
                "--c2": `var(${card.colors[1]})`,
                "--c3": `var(${card.colors[2]})`,
              } as CSSProperties;

              return (
                <motion.a
                  key={card.title}
                  role="listitem"
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="course-card group w-[280px] sm:w-[340px]"
                  style={{ transformPerspective: 1200 }}
                  // Each card starts face down and flips over, one after the other from left to right.
                  initial={reduceMotion ? { opacity: 0 } : { rotateY: -180 }}
                  animate={shown ? (reduceMotion ? { opacity: 1 } : { rotateY: 0 }) : undefined}
                  transition={{ duration: 0.8, delay: 0.1 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <div className="course-face">
                    <div className="relative h-48">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className={`absolute inset-0 w-full h-full ${card.wholeImage ? "object-contain bg-white p-2" : "object-cover"}`}
                      />
                      <span className="absolute left-5 bottom-5 inline-flex items-center justify-center min-w-[3rem] h-12 px-3 bg-surface/85 backdrop-blur text-foreground">
                        {card.mark}
                      </span>
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <span className="text-mono text-xs text-foreground/50 mb-2">{card.tag}</span>
                      <h2 className="heading-display text-2xl text-foreground mb-3">{card.title}</h2>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-8">{card.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 text-mono text-xs text-foreground">
                        {card.linkLabel}
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="course-back course-cover" style={back} aria-hidden="true" />
                </motion.a>
              );
            })}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default CardGallery;
