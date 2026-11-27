import {
  FaGithub,
  FaTelegram,
  FaEnvelope,
  FaHeart,
  FaHome,
  FaUsers,
  FaDownload,
  FaRss,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const socials = [
  { href: "https://github.com/LumineDroid", label: "GitHub", icon: <FaGithub size={18} /> },
  { href: "https://t.me/LumineDroidChat", label: "Telegram", icon: <FaTelegram size={18} /> },
  { href: "mailto:contact@luminedroid.com", label: "Email", icon: <FaEnvelope size={18} /> },
];

const navLinks = [
  { to: "/", label: "Home", icon: <FaHome /> },
  { to: "/team", label: "Team", icon: <FaUsers /> },
  { to: "/download", label: "Download", icon: <FaDownload /> },
];

const resourceLinks = [
  { href: "https://github.com/LumineDroid", label: "GitHub", icon: <FaGithub /> },
  { href: "https://t.me/LumineDroidChat", label: "Telegram Chat", icon: <FaTelegram /> },
  { href: "https://t.me/LumineDroidNews", label: "News Channel", icon: <FaRss /> },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border-t border-white/50 dark:border-white/10 text-slate-600 dark:text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 py-12 sm:py-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                LumineDroid
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Custom ROM
              </p>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Experience the next-gen open-source Android ROM with stability,
              performance, and customization.
            </p>
            <div className="flex gap-3 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/70 dark:bg-white/10 border border-white/60 dark:border-white/10 hover:bg-pink-500 dark:hover:bg-pink-500 hover:text-white hover:border-pink-500 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:scale-110 transition-all duration-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4 lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300"
                  >
                    <span className="text-pink-500/70 group-hover:text-pink-600 transition-colors">
                      {l.icon}
                    </span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4 lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              Resources
            </h3>
            <ul className="space-y-2.5">
              {resourceLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300"
                  >
                    <span className="text-pink-500/70 group-hover:text-pink-600 transition-colors">
                      {l.icon}
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-4 lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              Stay tuned
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Follow the project for new releases and updates.
            </p>
            <a
              href="https://t.me/LumineDroidNews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500 text-white text-sm font-medium hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
            >
              <FaTelegram size={16} />
              Join Updates
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-pink-200 dark:bg-pink-500/30"></div>

        {/* Bottom Section */}
        <div className="py-6 space-y-4 text-center sm:space-y-0 sm:flex sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {currentYear} LumineDroid. All rights reserved.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>Made with</span>
            <FaHeart className="text-pink-500" size={14} />
            <span>by the community</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
