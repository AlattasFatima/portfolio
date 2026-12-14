import { motion } from "framer-motion";
import { useLang } from "../../context/LangContext";
import SectionTitle from "../ui/SectionTitle";

function About() {
  const { t } = useLang();

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
      <SectionTitle>{t.about.title}</SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-8 grid gap-10 md:grid-cols-2"
      >
        <p className="text-lg leading-loose text-muted">{t.about.text}</p>

        <dl className="divide-y divide-line">
          {t.about.facts.map((fact) => (
            <div key={fact.label} className="py-4">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

export default About;