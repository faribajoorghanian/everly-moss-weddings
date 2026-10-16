import { useEffect, useRef, useState } from "react";
import { useContent } from "../content/context";
import "./Header.css";

export default function Header() {
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    menuRef.current?.querySelector("a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header className={`site-header ${solid ? "is-solid" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="site-header__inner container">
        <a className="wordmark" href="#top" aria-label={`${content.brand.name} ${content.brand.tag} — home`}>
          <span className="wordmark__name">{content.brand.name}</span>
          <span className="wordmark__tag">{content.brand.tag}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {content.nav.map((link) => (
              <li key={link.id}>
                <a className="site-nav__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="btn btn--header" href={content.headerCta.href}>
            {content.headerCta.label}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle__line" />
            <span className="menu-toggle__line" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          <ul>
            {content.nav.map((link, i) => (
              <li key={link.id} style={{ transitionDelay: `${120 + i * 70}ms` }}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  <span className="mobile-menu__index">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <a href={content.headerCta.href} onClick={() => setMenuOpen(false)} className="btn btn--solid">
            {content.headerCta.label}
          </a>
          <p>
            {content.footer.location}
            <br />
            <a href={`mailto:${content.footer.email}`}>{content.footer.email}</a>
          </p>
        </div>
      </div>
    </header>
  );
}
