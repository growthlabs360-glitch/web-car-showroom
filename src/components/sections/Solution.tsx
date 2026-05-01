"use client";

import { Search, Globe, CheckCircle, Truck, UserCheck, Sparkles } from "lucide-react";

const SERVICES = [
  {
    icon: Search,
    title: "Sourcing Global",
    desc: "Buscamos en redes privadas de 23 países. Tu supercoche existe. Lo encontramos.",
    tag: "Búsqueda activa",
  },
  {
    icon: Globe,
    title: "Stock Oculto",
    desc: "Acceso a colecciones privadas y unidades que nunca se publicitan. El mercado invisible.",
    tag: "Acceso privilegiado",
  },
  {
    icon: CheckCircle,
    title: "Verificación Exhaustiva",
    desc: "Inspección técnica profesional, historial completo, sin sorpresas. Garantía total.",
    tag: "Due diligence",
  },
  {
    icon: Truck,
    title: "Importación Internacional",
    desc: "Gestión completa: homologación, aduanas, transporte seguro. Llave en mano.",
    tag: "Sin complicaciones",
  },
  {
    icon: Sparkles,
    title: "Entrega VIP",
    desc: "White glove delivery. Tu supercoche llega impecable, en el momento y lugar que elijas.",
    tag: "Experiencia única",
  },
  {
    icon: UserCheck,
    title: "Sourcing Bajo Demanda",
    desc: "¿Buscas algo específico que no existe en ningún catálogo? Nos lo dices. Lo conseguimos.",
    tag: "A tu medida",
  },
];

export function Solution() {
  return (
    <section
      id="solucion"
      className="relative w-full bg-[#0d0d0d] py-28 overflow-hidden"
    >
      {/* Top divider */}
      <div className="gold-line mb-0" />

      {/* Glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, #c8a96e 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "#c8a96e" }}
          >
            Sistema Boutique · Concierge Automotriz
          </p>
          <h2
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white"
            style={{ lineHeight: 0.9 }}
          >
            No es compra.
            <br />
            Es <span className="shimmer-text">acceso.</span>
          </h2>
          <p
            className="mt-6 text-lg max-w-2xl mx-auto"
            style={{ color: "rgba(240,237,232,0.6)" }}
          >
            Un sistema boutique diseñado para quienes exigen lo mejor. Desde el
            primer contacto hasta la entrega de llaves.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className="glass-panel rounded-2xl p-7 group transition-all duration-500 hover:-translate-y-1"
              style={{
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.2)" }}
              >
                <s.icon size={20} style={{ color: "#c8a96e" }} />
              </div>
              <div
                className="text-[10px] tracking-[0.25em] uppercase mb-2"
                style={{ color: "rgba(200,169,110,0.6)" }}
              >
                {s.tag}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(240,237,232,0.55)" }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div className="mt-20 text-center">
          <div className="gold-line mb-8 w-24 mx-auto" />
          <blockquote
            className="text-2xl md:text-3xl font-light italic max-w-3xl mx-auto leading-relaxed"
            style={{ color: "rgba(240,237,232,0.75)" }}
          >
            &ldquo;No todos los supercoches están en el mercado.{" "}
            <span style={{ color: "#f0ede8", fontStyle: "normal", fontWeight: 700 }}>
              Los mejores, nunca.
            </span>
            &rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
