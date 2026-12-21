import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { sections, scrollToSection } from "@/lib/sections";

const Footer = () => {
  return (
    <motion.footer
      className="py-16 px-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {sections.map((section) => (
            <Link
              key={section.id}
              to={`/#${section.id}`}
              className="rect-button"
              onClick={() => scrollToSection(section.id)}
            >
              <span className="text-foreground/50">{section.number}</span>
              <span>{section.label}</span>
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-foreground/10">
          <p className="text-mono text-xs text-foreground/60">© Maya Chen 2024</p>
          <p className="text-mono text-xs text-foreground/60">Made in California</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
