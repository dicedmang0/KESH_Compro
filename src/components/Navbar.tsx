"use client";

import { useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Brand from "./Brand";

const links = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang Kami", href: "#about" },
  { label: "Layanan", href: "#services" },
  { label: "Mengapa KESH", href: "#why" },
];

export default function Navbar() {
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
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={open} aria-label="Navigasi utama">
          <ul className="nav-links">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <a className="button button-dark nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Kontak
          </a>
        </nav>
      </div>
    </header>
  );
}
