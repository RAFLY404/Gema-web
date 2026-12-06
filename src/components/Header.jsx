import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

function getInitialTheme() {
  const savedTheme = localStorage.getItem("gema-theme");
  return savedTheme
    ? savedTheme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function Header({ profile, content }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("gema-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={content.homeLabel}>
        {profile.initials}
        <span>.</span>
      </a>
      <nav
        className={`nav-links ${menuOpen ? "open" : ""}`}
        aria-label="Main navigation"
      >
        {content.navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="nav-cta"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          {content.contactLabel} <ArrowUpRight size={14} />
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="icon-btn"
          onClick={() => setDark((value) => !value)}
          aria-label={
            dark ? content.themeLabels.light : content.themeLabels.dark
          }
        >
          {dark ? <Sun size={18} /> : <Moon size={17} />}
        </button>
        <button
          className="icon-btn menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={
            menuOpen ? content.menuLabels.close : content.menuLabels.open
          }
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
