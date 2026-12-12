import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../../context/LangContext";

function LangToggle() {
  const { lang, t, toggleLang } = useLang();

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleLang}
      className="bg-surface text-ink border border-line px-4 py-2.5 rounded-full"
    >
      <AnimatePresence mode="wait" initial={false}>
  <motion.span
    key={lang}
    lang={lang === "ar" ? "en" : "ar"}
    className="block"
    initial={{ y: 10, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: -10, opacity: 0 }}
    transition={{ duration: 0.15 }}
  >
    {t.switchLang}
  </motion.span>
</AnimatePresence>
    </motion.button>
  );
}

export default LangToggle;