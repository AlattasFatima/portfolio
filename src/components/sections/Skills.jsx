import { motion } from "framer-motion";
import { useLang } from "../../context/LangContext";
import { skills } from "../../data/skills";
import SectionTitle from "../ui/SectionTitle";
import Badge from "../ui/Badge";

function Skills() {
    const { t, lang } = useLang();

    return (
        <section id="skills" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20">
            <SectionTitle>{t.nav.skills}</SectionTitle>

            <div className="mt-8 divide-y divide-line">
                {skills.map((group) => (
                    <motion.div
                        key={group.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="grid gap-4 py-6 md:grid-cols-[200px_1fr]"
                    >
                        <h3 className="text-lg font-semibold">{group.title[lang]}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {group.items[lang].map((item) => (
                                <li key={item}>
                                    <Badge color={group.color}>{item}</Badge>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default Skills;