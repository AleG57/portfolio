import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface Course {
  title: string;
  level: string;
  term: string;
  description: string;
}

// Sample entries - replace with your own courses.
const courses: Course[] = [
  {
    title: "Introduction to Interaction Design",
    level: "Undergraduate",
    term: "Autumn",
    description: "Foundations of designing for people: research, prototyping and critique.",
  },
  {
    title: "Design Systems Studio",
    level: "Graduate",
    term: "Spring",
    description: "A project-based studio on building and maintaining shared design languages.",
  },
  {
    title: "Research Methods in Design",
    level: "Graduate",
    term: "Autumn",
    description: "Qualitative and quantitative methods for studying how products are used.",
  },
];

const Courses = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="min-h-screen pt-40 pb-16 px-8">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            className="heading-display text-5xl md:text-6xl text-foreground mb-6 leading-[0.95]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Courses
          </motion.h1>
          <motion.p
            className="body-text mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Courses I currently teach.
          </motion.p>

          <div className="flex flex-col">
            {courses.map((course, index) => (
              <motion.article
                key={course.title}
                className="py-8 border-b border-foreground/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8 mb-3">
                  <div className="flex items-baseline gap-4">
                    <span className="text-mono text-xs text-foreground/50">0{index + 1}</span>
                    <h2 className="heading-display text-xl md:text-2xl text-foreground">{course.title}</h2>
                  </div>
                  <span className="text-mono text-sm text-foreground/60 whitespace-nowrap">
                    {course.level} · {course.term}
                  </span>
                </div>
                <p className="body-text text-base md:pl-9">{course.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
