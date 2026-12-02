"use client";

import { useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import type { Locale, SiteCopy } from "@/content";
import Brand from "./Brand";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "why", href: "#why" },
] as const;

export default function Navbar({ copy, lang }: { copy: SiteCopy["nav"]; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-label={open ? copy.close : copy.open}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={open} aria-label={copy.label}>
          <ul className="nav-links">
            {links.map(({ key, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{copy[key]}</a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a className="button button-dark nav-contact" href="#contact" onClick={() => setOpen(false)}>
              {copy.contact}
            </a>
            <LanguageSwitcher lang={lang} label={copy.language} onSelect={() => setOpen(false)} />
          </div>
        </nav>
      </div>
    </header>
  );
}
