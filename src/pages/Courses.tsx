import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Braces, BrainCircuit, Terminal } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { COURSES_CLOSE_EVENT, coursesButtonOrigin } from "@/lib/coursesTransition";
import machineLearningImage from "@/assets/course-machine-learning.jpg.asset.json";
import deepLearningImage from "@/assets/course-deep-learning.jpg.asset.json";
import latexImage from "@/assets/course-latex.jpg.asset.json";
import bashImage from "@/assets/course-bash.jpg.asset.json";
import softwareEngineeringImage from "@/assets/course-software-engineering.jpg.asset.json";

/** Small neural network: three layers of connected nodes. */
const NeuralNetworkIcon = ({ className }: { className?: string }) => {
  const layers = [
    [7, 17],
    [4, 12, 20],
    [7, 17],
  ];
  const xs = [4, 12, 20];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" className={className} aria-hidden="true">
      {layers.slice(0, -1).map((layer, i) =>
        layer.map((y1) =>
          layers[i + 1].map((y2) => (
            <line key={`${i}-${y1}-${y2}`} x1={xs[i]} y1={y1} x2={xs[i + 1]} y2={y2} strokeWidth={0.7} />
          )),
        ),
      )}
      {layers.map((layer, i) =>
        layer.map((y) => <circle key={`${i}-${y}`} cx={xs[i]} cy={y} r={1.8} fill="currentColor" stroke="none" />),
      )}
    </svg>
  );
};

/** The word LaTeX, set the way the logo is. */
const LatexMark = () => (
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

interface Course {
  title: string;
  tag: string;
  description: string;
  /** GitHub repo or dedicated course page. */
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  /** Symbol shown over the picture. */
  mark: ReactNode;
  /** Three glow tokens from index.css used for the back of the card. */
  colors: [string, string, string];
}

// Sample entries - replace the text and links with your own.
const courses: Course[] = [
  {
    title: "Machine Learning",
    tag: "Course 01",
    description: "Regression, classification, model selection and evaluation, with hands-on notebooks.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: machineLearningImage.url,
    imageAlt: "Laptop showing a scatter plot next to a notebook of charts",
    mark: <BrainCircuit className="w-6 h-6" />,
    colors: ["--glow-blue", "--glow-orange", "--glow-pink"],
  },
  {
    title: "Deep Learning",
    tag: "Course 02",
    description: "Neural networks from the ground up: optimisation, convolutional and sequence models.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: deepLearningImage.url,
    imageAlt: "Layered neural network made of glass spheres and glowing threads",
    mark: <NeuralNetworkIcon className="w-7 h-7" />,
    colors: ["--glow-violet", "--glow-pink", "--glow-blue"],
  },
  {
    title: "LaTeX",
    tag: "Course 03",
    description: "Writing reports, slides and a thesis: structure, maths, figures and bibliographies.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: latexImage.url,
    imageAlt: "Typeset academic paper with formulas and a fountain pen",
    mark: <LatexMark />,
    colors: ["--glow-teal", "--glow-yellow", "--glow-blue"],
  },
  {
    title: "Bash",
    tag: "Course 04",
    description: "The command line day to day: files, pipes, scripts and automating repetitive work.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: bashImage.url,
    imageAlt: "Keyboard in front of a terminal window",
    mark: <Terminal className="w-6 h-6" />,
    colors: ["--glow-orange", "--glow-yellow", "--glow-pink"],
  },
  {
    title: "Software Engineering",
    tag: "Course 05",
    description: "Version control, testing, code review and the habits behind maintainable projects.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: softwareEngineeringImage.url,
    imageAlt: "Whiteboard with a branching diagram and sticky notes",
    mark: <Braces className="w-6 h-6" />,
    colors: ["--glow-pink", "--glow-violet", "--glow-orange"],
  },
];

const OPEN_SECONDS = 0.6;
const CLOSE_SECONDS = 0.5;

const Courses = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  // Where the page grows from and shrinks into: the Courses button.
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    setOrigin(coursesButtonOrigin());
  }, []);

  useEffect(() => {
    const close = () => {
      setOrigin(coursesButtonOrigin());
      setClosing(true);
    };
    window.addEventListener(COURSES_CLOSE_EVENT, close);
    return () => window.removeEventListener(COURSES_CLOSE_EVENT, close);
  }, []);

  const scrollBy = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(320, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const shown = origin !== null && !closing;
  const hidden = reduceMotion ? { opacity: 0, scale: 1 } : { opacity: 0, scale: 0 };

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Navigation />

      <motion.div
        data-testid="courses-page"
        data-state={shown ? "open" : "closed"}
        className="min-h-screen courses-backdrop"
        style={{ transformOrigin: origin ? `${origin.x}px ${origin.y}px` : "100% 0%" }}
        initial={hidden}
        animate={shown ? { opacity: 1, scale: 1 } : hidden}
        transition={
          closing
            ? { duration: CLOSE_SECONDS, ease: [0.7, 0, 0.84, 0], opacity: { duration: CLOSE_SECONDS, ease: "easeIn" } }
            : { duration: OPEN_SECONDS, ease: [0.16, 1, 0.3, 1] }
        }
        onAnimationComplete={() => {
          if (closing) navigate("/");
        }}
      >
        <main className="min-h-screen pt-40 pb-16">
          <div className="max-w-6xl mx-auto px-8">
            <h1 className="heading-display text-5xl md:text-7xl text-foreground mb-6 leading-[0.95]">Courses</h1>
            <div className="flex items-end justify-between gap-6 mb-10">
              <p className="body-text">Courses I currently teach.</p>
              <div className="hidden sm:flex items-center gap-2">
                <button type="button" className="rect-button w-10 px-0" aria-label="Previous courses" onClick={() => scrollBy(-1)}>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button type="button" className="rect-button w-10 px-0" aria-label="Next courses" onClick={() => scrollBy(1)}>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={scroller}
            role="list"
            aria-label="Courses"
            className="flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-8 px-8 pt-6 pb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:px-[max(2rem,calc((100vw-72rem)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          >
            {courses.map((course, index) => {
              const back = {
                "--c1": `var(${course.colors[0]})`,
                "--c2": `var(${course.colors[1]})`,
                "--c3": `var(${course.colors[2]})`,
              } as CSSProperties;

              return (
                <motion.a
                  key={course.title}
                  role="listitem"
                  href={course.href}
                  target="_blank"
                  rel="noreferrer"
                  className="course-card group w-[280px] sm:w-[340px]"
                  style={{ transformPerspective: 1200 }}
                  // Each card starts face down and flips over, one after the other from left to right.
                  initial={reduceMotion ? { opacity: 0 } : { rotateY: -180 }}
                  animate={shown ? (reduceMotion ? { opacity: 1 } : { rotateY: 0 }) : undefined}
                  transition={{ duration: 0.8, delay: OPEN_SECONDS * 0.7 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <div className="course-face">
                    <div className="relative h-48">
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <span className="absolute left-5 bottom-5 inline-flex items-center justify-center min-w-[3rem] h-12 px-3 bg-surface/85 backdrop-blur text-foreground">
                        {course.mark}
                      </span>
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <span className="text-mono text-xs text-foreground/50 mb-2">{course.tag}</span>
                      <h2 className="heading-display text-2xl text-foreground mb-3">{course.title}</h2>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-8">{course.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 text-mono text-xs text-foreground">
                        {course.linkLabel}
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
      </motion.div>
    </div>
  );
};

export default Courses;
