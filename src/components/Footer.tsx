import { motion } from "framer-motion";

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
