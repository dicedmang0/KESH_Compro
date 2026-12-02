import type { SiteCopy } from "@/content";
import Brand from "./Brand";

export default function Footer({ copy }: { copy: SiteCopy }) {
  const { footer, nav } = copy;

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{footer.description}</p>
          </div>
          <nav className="footer-nav" aria-label={footer.label}>
            <a href="#about">{nav.about}</a>
            <a href="#services">{nav.services}</a>
            <a href="#why">{nav.why}</a>
            <a href="#contact">{nav.contact}</a>
          </nav>
        </div>
        <p className="footer-legal">© 2026 KESH Indonesia. {footer.rights}</p>
      </div>
    </footer>
  );
}
