import { useLang } from "../../context/LangContext";
import { navLinks } from "../../data/navLinks";
import ThemeToggle from "../ui/ThemeToggle";
import LangToggle from "../ui/LangToggle";

function Navbar() {
    const { t } = useLang();

    return (
        <header className="sticky top-0 z-50 bg-surface text-ink border-b border-line">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <a href="#top" className="text-lg font-bold">{t.name}</a>
                    <ul className="hidden gap-6 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`} className="text-muted transition-colors hover:text-ink">
                                {t.nav[link.id]}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <LangToggle />
                </div>
            </nav>
        </header>
    );
}

export default Navbar;