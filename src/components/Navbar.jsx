import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaSun,
  FaMoon,
  FaDesktop,
  FaBars,
  FaTimes,
  FaGithub,
  FaHome,
  FaUsers,
  FaDownload,
  FaHistory,
  FaChartBar,
} from "react-icons/fa";
import { THEMES, getStoredTheme, setTheme, resolveTheme } from "../lib/theme";

const GITHUB_URL = "https://github.com/LumineDroid";

const links = [
  { to: "/", label: "Home", icon: <FaHome /> },
  { to: "/team", label: "Team", icon: <FaUsers /> },
  { to: "/download", label: "Download", icon: <FaDownload /> },
  { to: "/changelog", label: "Changelog", icon: <FaHistory /> },
  { to: "/stats", label: "Stats", icon: <FaChartBar /> },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setThemeState] = useState(getStoredTheme);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  const isDark = resolveTheme(theme) === "dark";

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("click", handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const cycleTheme = () => {
    const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    setThemeState(next);
    setTheme(next);
  };

  const themeIcon =
    theme === "system" ? (
      <FaDesktop size={18} />
    ) : theme === "light" ? (
      <FaSun size={18} />
    ) : (
      <FaMoon size={18} />
    );
  const themeLabel = `Theme: ${theme}`;

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `inline-flex items-center px-3.5 lg:px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 whitespace-nowrap active:scale-95 ${
      isActive(path)
        ? isDark
          ? "bg-pink-500/20 text-pink-300 shadow-sm"
          : "bg-pink-500/10 text-pink-600 shadow-sm"
        : isDark
          ? "text-slate-300 hover:bg-white/10 hover:text-white"
          : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
    }`;

  const glassIconClass = `p-2.5 rounded-full transition-all duration-300 flex-shrink-0 border active:scale-90 ${
    isDark
      ? "bg-white/10 hover:bg-white/20 text-pink-300 border-white/10"
      : "bg-white/80 hover:bg-white/80 text-pink-600 border-white/60"
  }`;

  return (
    <nav ref={navRef} className="fixed top-0 inset-x-0 z-50">
      <div
        className={`w-full border-b backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "bg-white/70 dark:bg-glass-dark/65 shadow-lg shadow-pink-500/10 border-white/50 dark:border-white/10"
            : "bg-white/45 dark:bg-glass-dark/40 border-white/40 dark:border-white/5"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between h-16 px-4 sm:px-6">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 transition-all duration-300"
          >
            <h1 className="text-base sm:text-lg lg:text-xl font-bold tracking-tight leading-none text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors duration-200 whitespace-nowrap">
              LumineDroid
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={navLinkClass(l.to)}
                aria-current={isActive(l.to) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 flex-shrink-0">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500 text-white font-medium text-sm transition-all duration-300 hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-500/40 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <FaGithub size={16} />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              onClick={(e) => {
                e.stopPropagation();
                cycleTheme();
              }}
              className={glassIconClass}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {themeIcon}
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                cycleTheme();
              }}
              className={glassIconClass}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {themeIcon}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={glassIconClass}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen
              ? "max-h-[30rem] opacity-100"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={`relative mx-3 mb-3 mt-2 rounded-2xl border p-2.5 space-y-1 shadow-xl backdrop-blur-2xl transition-colors duration-300 ${
              isDark
                ? "bg-slate-900/70 border-white/10 shadow-pink-500/10"
                : "bg-white/70 border-white/60 shadow-pink-500/10"
            }`}
          >
            <div className="absolute inset-x-10 top-0 h-px bg-pink-400/60" />

            {links.map((l, i) => (
              <Link
                key={l.to}
                to={l.to}
                style={{ transitionDelay: isOpen ? `${i * 40}ms` : "0ms" }}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-base transition-all duration-300 ${
                  isActive(l.to)
                    ? isDark
                      ? "bg-pink-500/15 text-pink-200"
                      : "bg-pink-500/10 text-pink-600"
                    : isDark
                      ? "text-slate-300 hover:bg-white/10 hover:text-white"
                      : "text-slate-700 hover:bg-white/70 hover:text-slate-900"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition-colors duration-300 ${
                    isActive(l.to)
                      ? isDark
                        ? "bg-pink-500/25 text-pink-200"
                        : "bg-pink-500/15 text-pink-600"
                      : isDark
                        ? "bg-white/10 text-slate-300 group-hover:bg-white/20"
                        : "bg-white/70 text-slate-600 group-hover:bg-white"
                  }`}
                >
                  {l.icon}
                </span>
                <span className="font-medium">{l.label}</span>
              </Link>
            ))}

            <div className="h-px my-2 bg-black/5 dark:bg-white/10"></div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-pink-500 text-white font-medium text-base transition-all duration-300 hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-500/30 active:translate-y-0.5"
              onClick={() => setIsOpen(false)}
            >
              <FaGithub size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
