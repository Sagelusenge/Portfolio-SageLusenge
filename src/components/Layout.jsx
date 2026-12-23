import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Github, Linkedin, Menu, MessageCircle, Music2, X, Youtube } from "lucide-react";
import InstallPwa from "./InstallPwa";

const links = [
  ["/", "Accueil"],
  ["/a-propos", "À propos"],
  ["/realisations", "Réalisations"],
  ["/ressources", "Ressources"],
  ["/avis", "Avis"],
  ["/contact", "Contact"],
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  if (location.pathname.startsWith("/admin")) return children;
  return (
    <div className="site-shell">
      <div className="noise" aria-hidden="true" />
      <header className="navbar">
        <Link to="/" className="brand" aria-label="Sage Lusenge — Accueil">
          <img className="brand-logo" src="/lwasivanet-logo.svg" alt="" />
          <span>
            SAGE <b>LUSENGE</b>
          </span>
        </Link>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Navigation principale"
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/connexion" className="login-link">
            Se connecter <span>↗</span>
          </NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand">
              <img className="brand-logo" src="/lwasivanet-logo.svg" alt="" />
              <span>
                SAGE <b>LUSENGE</b>
              </span>
            </Link>
            <p>
              Je transforme des idées utiles en expériences numériques solides
              et mémorables.
            </p>
          </div>
          <div className="footer-nav">
            <span>Navigation</span>
            {links.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div className="footer-nav">
            <span>Me retrouver</span>
            <a
              href="https://github.com/Sagelusenge"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/sage-lusenge-a54a6835b" target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href="https://youtube.com/@sage_lusenge" target="_blank" rel="noreferrer">
              <Youtube size={16} /> YouTube
            </a>
            <a href="https://www.tiktok.com/@sage_lus" target="_blank" rel="noreferrer">
              <Music2 size={16} /> TikTok
            </a>
            <a href="https://wa.me/243980208012" target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> WhatsApp · 0980208012
            </a>
            <InstallPwa />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sage Lusenge</span>
        </div>
      </footer>
    </div>
  );
}
