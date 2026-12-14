import { motion } from "framer-motion";

function SectionTitle({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-3xl font-bold md:text-4xl">{children}</h2>
      <div className="mt-3 h-1.5 w-16 rounded-full bg-(image:--gradient)" />
    </motion.div>
  );
}

export default SectionTitle;