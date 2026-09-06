"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#preorder", label: "Pre-Order" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav>
        <a href="#" className="nav-brand">
          <div className="nav-icon">
            <Image src="/logo.jpg" alt="Rice n Smoke logo" width={36} height={36} />
          </div>
          <span className="nav-name">
            Rice <span>n</span> Smoke
          </span>
        </a>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#preorder" className="nav-btn">
          Pre-Order Now
        </a>

        <button
          className="nav-burger"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#preorder" onClick={() => setOpen(false)} style={{ color: "var(--orange)" }}>
            Pre-Order Now
          </a>
        </div>
      )}
    </>
  );
}
