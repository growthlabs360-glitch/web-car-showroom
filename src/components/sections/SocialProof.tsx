"use client";

import { useRef } from "react";
import { Shield, Globe, Clock, Star } from "lucide-react";

const STATS = [
  { val: "180+", label: "Supercoches entregados", icon: Shield },
  { val: "23", label: "Países de importación", icon: Globe },
  { val: "8 años", label: "Experiencia exclusiva", icon: Clock },
  { val: "100%", label: "Clientes satisfechos", icon: Star },
];

const TESTIMONIALS = [
  {
    quote:
      "Buscaba un Huracán STO en Verde Selvans. En 6 días tenía una unidad verificada lista para entrega. Imposible encontrarlo en el mercado convencional.",
    author: "M.A.",
    role: "Coleccionista privado · Madrid",
    detail: "Lamborghini Huracán STO · Importación directa Italia",
  },
  {
    quote:
      "El trato fue de otro nivel. Sin presión, con total confidencialidad y accediendo a un SF90 que no figuraba en ningún listado público europeo.",
    author: "R.T.",
    role: "Empresario · Barcelona",
    detail: "Ferrari SF90 Stradale · Unidad ex-colección privada",
  },
  {
    quote:
      "Pude configurar mi McLaren exactamente como quería, incluyendo opciones que el fabricante ya no ofrece. El servicio fue impecable de inicio a fin.",
    author: "J.L.F.",
    role: "Inversor · Marbella",
    detail: "McLaren 720S · Configuración especial",
  },
];

const SEALS = [
  "Acceso Privado",
  "Colección Curada",
  "Vehículos Verificados",
  "Transacciones Confidenciales",
];

export function SocialProof() {
  return (
    <section
      id="prueba-social"
      className="relative w-full bg-[#0a0a0a] py-28 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, #c8a96e 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {STATS.map(({ val, label, icon: Icon }) => (
            <div key={label} className="glass-panel rounded-2xl p-6 text-center">
              <Icon
                size={22}
                className="mx-auto mb-3"
                style={{ color: "#c8a96e" }}
              />
              <div
                className="text-4xl font-black tracking-tight text-white mb-1"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {val}
              </div>
              <div
                className="text-xs uppercase tracking-widest"
                style={{ color: "rgba(240,237,232,0.5)" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "#c8a96e" }}
          >
            Clientes Privados · Testimonios
          </p>
          <h2
            className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white"
            style={{ lineHeight: 0.9 }}
          >
            Lo que dicen
            <br />
            quienes <span style={{ color: "#c8a96e" }}>accedieron</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="glass-panel rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      fill="#c8a96e"
                      style={{ color: "#c8a96e" }}
                    />
                  ))}
                </div>
                <p
                  className="text-base italic leading-relaxed"
                  style={{ color: "rgba(240,237,232,0.85)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(200,169,110,0.12)" }}>
                <div className="font-bold text-white">{t.author}</div>
                <div
                  className="text-xs mt-0.5"
                  style={{ color: "rgba(240,237,232,0.45)" }}
                >
                  {t.role}
                </div>
                <div
                  className="text-xs mt-2 tracking-wide"
                  style={{ color: "#c8a96e" }}
                >
                  {t.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Seals */}
        <div className="flex flex-wrap justify-center gap-4">
          {SEALS.map((s) => (
            <div
              key={s}
              className="px-5 py-2.5 rounded-full text-xs tracking-widest uppercase"
              style={{
                border: "1px solid rgba(200,169,110,0.25)",
                color: "#c8a96e",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
