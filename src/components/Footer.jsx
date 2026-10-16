import { useContent } from "../content/context";
import "./Footer.css";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { footer, nav } = useContent().content;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__brand">
          <p className="footer__wordmark">{footer.wordmark}</p>
          <p className="footer__tagline">{footer.tagline}</p>
        </div>

        <div className="footer__grid">
          <nav className="footer__nav" aria-label="Footer">
            <h3 className="footer__heading">Explore</h3>
            <ul>
              {nav.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__connect">
            <h3 className="footer__heading">Connect</h3>
            <ul>
              <li>
                <a href={footer.instagram} target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a href={`mailto:${footer.email}`}>{footer.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer__location">
            <h3 className="footer__heading">Location</h3>
            <p>{footer.location}</p>
          </div>
        </div>

        <div className="footer__base">
          <p>© {YEAR} {footer.copyrightName}. All rights reserved.</p>
          <p className="footer__credit">{footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
