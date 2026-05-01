"use client";

import { MessageCircle, Phone, Lock } from "lucide-react";

export function CTASection() {
  return (
    <section
      id="cta"
      className="relative w-full bg-[#080808] py-36 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,169,110,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-10 text-xs tracking-widest uppercase"
          style={{
            border: "1px solid rgba(200,169,110,0.25)",
            color: "#c8a96e",
          }}
        >
          <Lock size={11} />
          Acceso bajo validación · Unidades limitadas
        </div>

        <h2
          className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white mb-6"
          style={{ lineHeight: 0.88 }}
        >
          Solicita
          <br />
          <span className="shimmer-text">acceso</span>
          <br />
          privado
        </h2>

        <div className="gold-line mb-8 w-20 mx-auto" />

        <p
          className="text-xl leading-relaxed mb-12 max-w-xl mx-auto"
          style={{ color: "rgba(240,237,232,0.65)" }}
        >
          Habla con un asesor personal. Sin formularios genéricos. Sin esperas.
          Una conversación privada sobre el supercoche que buscas.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 glow-btn"
            style={{ background: "#c8a96e", color: "#080808" }}
          >
            <MessageCircle size={18} />
            WhatsApp Privado
          </a>
          <a
            href="tel:+34600000000"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105"
            style={{
              border: "1px solid rgba(200,169,110,0.35)",
              color: "#c8a96e",
            }}
          >
            <Phone size={18} />
            Llamada directa
          </a>
        </div>

        {/* Trust lines */}
        <div
          className="flex flex-wrap justify-center gap-8 text-xs tracking-widest uppercase"
          style={{ color: "rgba(240,237,232,0.3)" }}
        >
          {[
            "Confidencialidad total",
            "Sin compromiso",
            "Respuesta en &lt;2h",
          ].map((t) => (
            <span key={t} dangerouslySetInnerHTML={{ __html: t }} />
          ))}
        </div>
      </div>
    </section>
  );
}
