import { useLang } from "../../context/LangContext";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const line = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

function Hero() {
    const { t } = useLang();

    return (
        <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mx-auto flex min-h-[85svh] max-w-5xl flex-col justify-center px-4 py-16">
            
            <motion.p variants={item} className="text-lg text-muted">
                {t.hero.greeting}
            </motion.p>
            <motion.h1 variants={item} className="mt-2 text-5xl font-bold md:text-7xl">
                {t.name}
            </motion.h1>
            <motion.div
  variants={line}
  className="mt-6 h-2 w-32 origin-left rounded-full bg-(image:--gradient) rtl:origin-right"
/>
            <motion.p variants={item} className="mt-6 text-2xl font-semibold">
                {t.role}
            </motion.p>
            <motion.p variants={item} className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
                {t.hero.tagline}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
  <Button href="#projects">{t.hero.viewProjects}</Button>
  <Button href="#contact" variant="secondary">{t.hero.contactMe}</Button>
</motion.div>
        </motion.section>
    );
}

export default Hero;