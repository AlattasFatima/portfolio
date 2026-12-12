import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../../context/LangContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const isDark = theme === "dark";

    return (
    <motion.button
      type="button"
      whileHover={{ scale:1.08}}
      whileTap={{ scale:0.9}}
      onClick={toggleTheme}
      aria-label={isDark ? t.toLight : t.toDark}
      className="bg-surface text-ink border border-line p-3 rounded-full">
        <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          className="block"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export default ThemeToggle;