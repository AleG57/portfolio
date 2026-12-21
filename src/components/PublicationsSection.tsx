import { motion } from "framer-motion";

interface Publication {
  title: string;
  venue: string;
  year: string;
}

// Sample entries - replace with your own publications.
const publications: Publication[] = [
  {
    title: "Designing for Clarity: Patterns in Collaborative Tools",
    venue: "Journal of Interaction Design",
    year: "2024",
  },
  {
    title: "Motion as Meaning in Product Interfaces",
    venue: "Proceedings of the Design Research Conference",
    year: "2022",
  },
  {
    title: "Teaching Design Systems: A Studio Approach",
    venue: "Design Education Review",
    year: "2020",
  },
];

const PublicationsSection = () => {
  return (
    <section id="publications" className="max-w-3xl mx-auto px-8 py-24 scroll-mt-20">
      <motion.h3
        className="section-header mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Publications
      </motion.h3>
      <div className="flex flex-col gap-12">
        {publications.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8"
          >
            <div className="flex items-baseline gap-4 flex-1">
              <span className="text-mono text-xs text-foreground/50">0{index + 1}</span>
              <div>
                <h4 className="heading-display text-xl text-foreground mb-1">{item.title}</h4>
                <p className="text-mono text-sm text-foreground/70">{item.venue}</p>
              </div>
            </div>
            <span className="text-mono text-sm text-foreground/60 md:text-right">{item.year}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PublicationsSection;
