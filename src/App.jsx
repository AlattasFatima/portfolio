import Navbar from "./components/layout/Navbar";
import { useLang } from "./context/LangContext";
import { navLinks } from "./data/navLinks";
import BottomBar from "./components/layout/BottomBar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";

function App() {
  const { t } = useLang();
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <About />
        <Skills />
        {navLinks.slice(2).map((link)=>(
          <section key={link.id} id={link.id} className="min-h-screen scroll-mt-20 p-6">
            <h2 className="text-2xl font-bold">{t.nav[link.id]}</h2>
          </section>
        ))}
      </main>
      <BottomBar />
    </>
  );
}

export default App;