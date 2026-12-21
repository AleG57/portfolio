import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { courses } from "@/data/courses";
import { projects } from "@/data/projects";

const kinds = {
  course: { entries: courses, basePath: "/courses", backLabel: "All courses", backdrop: "courses-backdrop", next: "Next course" },
  project: { entries: projects, basePath: "/projects", backLabel: "All projects", backdrop: "projects-backdrop", next: "Next project" },
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

/** Presentation page of one course or project: title, introduction, picture, GitHub link, credits. */
const EntryPage = ({ kind }: { kind: keyof typeof kinds }) => {
  const { slug } = useParams();
  const { entries, basePath, backLabel, backdrop, next } = kinds[kind];
  const index = entries.findIndex((entry) => entry.slug === slug);
  if (index < 0) return <NotFound />;

  const entry = entries[index];
  const nextEntry = entries[(index + 1) % entries.length];

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Navigation />

      <div data-testid="entry-page" className={`min-h-screen ${backdrop}`}>
        <main>
          {/* 1. Title */}
          <section className="flex flex-col items-center px-8 pt-40 pb-16">
            <motion.div
              key={entry.slug}
              className="text-center w-full max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Link to={basePath} className="rect-button mb-12">
                <ArrowLeft className="w-4 h-4" />
                {backLabel}
              </Link>
              <p className="text-mono text-sm tracking-widest text-foreground/70 uppercase mb-6">{entry.tag}</p>
              <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.95] tracking-tight mb-8">
                {entry.title}
              </h1>
              <p className="body-text max-w-xl mx-auto mb-16">{entry.description}</p>

              {/* 3. Picture */}
              <figure className="w-full max-w-4xl mx-auto">
                <div className="aspect-[2/1] overflow-hidden border border-foreground/10 shadow-[var(--shadow-card)]">
                  <img
                    src={entry.image}
                    alt={entry.imageAlt}
                    className={`w-full h-full ${entry.wholeImage ? "object-contain bg-white p-4" : "object-cover"}`}
                  />
                </div>
                <figcaption className="text-mono text-xs text-foreground/60 mt-4">{entry.imageCaption}</figcaption>
              </figure>
            </motion.div>
          </section>

          {/* 2. Introduction */}
          <section className="max-w-3xl mx-auto px-8 py-16">
            <motion.h2 className="section-header mb-10" {...reveal()}>
              Introduction
            </motion.h2>
            <div className="flex flex-col gap-8">
              {entry.intro.map((paragraph, i) => (
                <motion.p key={i} className="body-text" {...reveal(0.1 * (i + 1))}>
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </section>

          {/* 4. GitHub link */}
          <section className="max-w-3xl mx-auto px-8 py-16">
            <motion.h2 className="section-header mb-10" {...reveal()}>
              Repository
            </motion.h2>
            <motion.div className="flex flex-wrap items-center justify-between gap-6" {...reveal(0.1)}>
              <p className="body-text">Sources, material and instructions are on GitHub.</p>
              <a href={entry.repo} target="_blank" rel="noreferrer" className="rect-button h-12 px-5 text-sm">
                <Github className="w-4 h-4" />
                Open on GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </section>

          {/* Credits */}
          <section className="max-w-3xl mx-auto px-8 py-16">
            <motion.h2 className="section-header mb-10" {...reveal()}>
              Credits
            </motion.h2>
            <motion.dl className="border-t border-foreground/10" {...reveal(0.1)}>
              {entry.credits.map((credit) => (
                <div key={credit.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4 border-b border-foreground/10">
                  <dt className="text-mono text-xs uppercase text-foreground/60 sm:w-40 shrink-0">{credit.label}</dt>
                  <dd className="text-base text-foreground">
                    {credit.href ? (
                      <a href={credit.href} target="_blank" rel="noreferrer" className="external-link">
                        {credit.value}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      credit.value
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </section>

          {/* Next one */}
          <section className="max-w-3xl mx-auto px-8 pt-8 pb-16">
            <Link to={`${basePath}/${nextEntry.slug}`} className="group flex items-end justify-between gap-6">
              <span>
                <span className="block text-mono text-xs uppercase text-foreground/60 mb-2">{next}</span>
                <span className="heading-display text-3xl md:text-4xl text-foreground">{nextEntry.title}</span>
              </span>
              <span className="rect-button w-10 px-0" aria-hidden="true">
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default EntryPage;
