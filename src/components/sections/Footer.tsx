"use client";

import { MessageCircle, Phone, MapPin, AtSign, Shield } from "lucide-react";

const NAV_LINKS = [
  { href: "#showroom", label: "Showroom" },
  { href: "#configurador", label: "Configurador" },
  { href: "#vip", label: "Experiencia VIP" },
  { href: "#casos", label: "Casos de éxito" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer
      className="relative w-full bg-[#060606] pt-20 pb-10 overflow-hidden"
    >
      {/* Top gold line */}
      <div className="gold-line mb-16" />

      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] opacity-[0.04] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, #c8a96e 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16">
          {/* Brand */}
          <div>
            <div
              className="text-2xl font-black uppercase tracking-tighter text-white mb-4"
              style={{ letterSpacing: "-0.04em" }}
            >
              Apex<span style={{ color: "#c8a96e" }}>Motors</span>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "rgba(240,237,232,0.45)" }}
            >
              Concierge automotriz de ultra lujo. Acceso privado a la colección
              de supercoches más exclusiva de Europa.
            </p>
            <div className="flex gap-3">
              <div
                className="px-3 py-1.5 rounded-full text-[10px] tracking-widest uppercase"
                style={{
                  border: "1px solid rgba(200,169,110,0.2)",
                  color: "rgba(200,169,110,0.6)",
                }}
              >
                <Shield size={10} className="inline mr-1.5" />
                Acceso privado
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="text-[10px] tracking-[0.3em] uppercase mb-5"
              style={{ color: "#c8a96e" }}
            >
              Navegación
            </div>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "rgba(240,237,232,0.45)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              className="text-[10px] tracking-[0.3em] uppercase mb-5"
              style={{ color: "#c8a96e" }}
            >
              Contacto VIP directo
            </div>
            <div className="space-y-4">
              <a
                href="https://wa.me/34600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-white group"
                style={{ color: "rgba(240,237,232,0.55)" }}
              >
                <MessageCircle
                  size={16}
                  className="group-hover:text-[#c8a96e] transition-colors"
                  style={{ color: "rgba(200,169,110,0.5)" }}
                />
                WhatsApp privado
              </a>
              <a
                href="tel:+34600000000"
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-white group"
                style={{ color: "rgba(240,237,232,0.55)" }}
              >
                <Phone
                  size={16}
                  className="group-hover:text-[#c8a96e] transition-colors"
                  style={{ color: "rgba(200,169,110,0.5)" }}
                />
                +34 600 000 000
              </a>
              <div
                className="flex items-start gap-3 text-sm"
                style={{ color: "rgba(240,237,232,0.45)" }}
              >
                <MapPin
                  size={16}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "rgba(200,169,110,0.5)" }}
                />
                Showroom privado · Marbella, España
                <br />
                <span className="text-xs" style={{ color: "rgba(240,237,232,0.3)" }}>
                  Acceso solo con cita previa
                </span>
              </div>
              <a
                href="#"
                className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-white group"
                style={{ color: "rgba(240,237,232,0.55)" }}
              >
                <AtSign
                  size={16}
                  className="group-hover:text-[#c8a96e] transition-colors"
                  style={{ color: "rgba(200,169,110,0.5)" }}
                />
                @apexmotors.es
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(200,169,110,0.08)" }}
        >
          <div
            className="text-xs"
            style={{ color: "rgba(240,237,232,0.25)" }}
          >
            © 2025 Apex Motors. Todos los derechos reservados.
          </div>
          <div
            className="flex gap-6 text-xs"
            style={{ color: "rgba(240,237,232,0.25)" }}
          >
            <a href="#" className="hover:text-white/60 transition-colors">
              Política de privacidad
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Aviso legal
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Confidencialidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
