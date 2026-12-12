import { useLang } from "../../context/LangContext";
import { navLinks } from "../../data/navLinks";

function BottomBar() {
  const { t } = useLang();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface md:hidden">
      <ul className="flex">
{navLinks.map((link) => {
  const Icon = link.icon;
  return (
    <li key={link.id} className="flex-1">
      <a
        href={`#${link.id}`}
        className="flex flex-col items-center gap-1 py-2 text-xs text-muted transition-colors hover:text-ink"
      >
        <Icon size={20} />
        {t.nav[link.id]}
      </a>
    </li>
  );
})}
      </ul>
    </nav>
  );
}

export default BottomBar;