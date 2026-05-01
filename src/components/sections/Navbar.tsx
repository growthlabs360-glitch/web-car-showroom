"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const LINKS = [
  { href: "#showroom", label: "Showroom" },
  { href: "#configurador", label: "Configurador" },
  { href: "#vip", label: "VIP" },
  { href: "#casos", label: "Éxitos" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8,8,8,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(200,169,110,0.08)"
          : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-black uppercase tracking-tighter text-white"
          style={{ letterSpacing: "-0.04em" }}
        >
          Apex<span style={{ color: "#c8a96e" }}>Motors</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] uppercase transition-colors duration-200 hover:text-white"
              style={{ color: "rgba(240,237,232,0.5)" }}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#cta"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:scale-105"
            style={{ background: "#c8a96e", color: "#080808" }}
          >
            <MessageCircle size={13} />
            Acceso privado
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menú"
          style={{ color: "#c8a96e" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-6 pb-6 pt-2 space-y-4"
          style={{ background: "rgba(8,8,8,0.98)", borderTop: "1px solid rgba(200,169,110,0.08)" }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block text-sm tracking-widest uppercase py-2"
              style={{ color: "rgba(240,237,232,0.6)" }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            className="block text-center py-3 rounded-xl text-xs font-bold tracking-widest uppercase"
            style={{ background: "#c8a96e", color: "#080808" }}
            onClick={() => setOpen(false)}
          >
            Acceso privado
          </a>
        </div>
      )}
    </nav>
  );
}
