import { createContext, useContext, useState, useEffect } from "react";
import ar from "../data/ar.json";
import en from "../data/en.json";

const LangContext = createContext(null);
const translations = { ar, en };

function getInitialLang() {
  const saved = localStorage.getItem("lang");
  if (saved === "ar" || saved === "en") return saved;
  return navigator.language.startsWith("ar") ? "ar" : "en";
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);
  const t = translations[lang];

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    setLang(next);
    localStorage.setItem("lang", next);
};

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);