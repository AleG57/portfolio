import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Braces, BrainCircuit, Network, Sigma, Terminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface Course {
  title: string;
  tag: string;
  description: string;
  /** GitHub repo or dedicated course page. */
  href: string;
  linkLabel: string;
  icon: LucideIcon;
  /** Three glow tokens from index.css used for the cover. */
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
    icon: BrainCircuit,
    colors: ["--glow-blue", "--glow-orange", "--glow-pink"],
  },
  {
    title: "Deep Learning",
    tag: "Course 02",
    description: "Neural networks from the ground up: optimisation, convolutional and sequence models.",
    href: "https://github.com",
    linkLabel: "Open repository",
    icon: Network,
    colors: ["--glow-violet", "--glow-pink", "--glow-blue"],
  },
  {
    title: "LaTeX",
    tag: "Course 03",
    description: "Writing reports, slides and a thesis: structure, maths, figures and bibliographies.",
    href: "https://github.com",
    linkLabel: "Open repository",
    icon: Sigma,
    colors: ["--glow-teal", "--glow-yellow", "--glow-blue"],
  },
  {
    title: "Bash",
    tag: "Course 04",
    description: "The command line day to day: files, pipes, scripts and automating repetitive work.",
    href: "https://github.com",
    linkLabel: "Open repository",
    icon: Terminal,
    colors: ["--glow-orange", "--glow-yellow", "--glow-pink"],
  },
  {
    title: "Software Engineering",
    tag: "Course 05",
    description: "Version control, testing, code review and the habits behind maintainable projects.",
    href: "https://github.com",
    linkLabel: "Open repository",
    icon: Braces,
    colors: ["--glow-pink", "--glow-violet", "--glow-orange"],
  },
];

const Courses = () => {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(320, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="min-h-screen courses-backdrop">
      <Navigation />

      <main className="min-h-screen pt-40 pb-16">
        <div className="max-w-6xl mx-auto px-8">
          <motion.h1
            className="heading-display text-5xl md:text-7xl text-foreground mb-6 leading-[0.95]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Courses
          </motion.h1>
          <div className="flex items-end justify-between gap-6 mb-10">
            <motion.p
              className="body-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Courses I currently teach.
            </motion.p>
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
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-8 px-8 pt-2 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:px-[max(2rem,calc((100vw-72rem)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {courses.map((course, index) => {
            const Icon = course.icon;
            const cover = {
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
              >
                <div className="course-cover h-44 flex items-end p-5" style={cover}>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-surface/80 backdrop-blur text-foreground">
                    <Icon className="w-6 h-6" />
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
              </motion.a>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
