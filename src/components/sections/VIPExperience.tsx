"use client";

import { Lock, Eye, Handshake, Crown } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Crown,
    title: "Asesor personal",
    desc: "Un único punto de contacto. Tu asesor exclusivo de supercoches. Disponible. Discreto. Experto.",
  },
  {
    n: "02",
    icon: Eye,
    title: "Búsqueda discreta",
    desc: "Rastreamos el mercado privado global sin exposición pública. Cada búsqueda es confidencial.",
  },
  {
    n: "03",
    icon: Handshake,
    title: "Negociación directa",
    desc: "Acceso directo a vendedores privados e importadores internacionales. Sin intermediarios innecesarios.",
  },
  {
    n: "04",
    icon: Lock,
    title: "Acceso antes que el mercado",
    desc: "Unidades limitadas y exclusivas que llegan a ti antes de salir al mercado. Posición única.",
  },
];

export function VIPExperience() {
  return (
    <section
      id="vip"
      className="relative w-full bg-[#080808] py-28 overflow-hidden"
    >
      {/* Large background number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-black text-white opacity-[0.012] leading-none select-none pointer-events-none"
        style={{ lineHeight: 1 }}
      >
        VIP
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <p
              className="text-xs tracking-[0.35em] uppercase mb-5"
              style={{ color: "#c8a96e" }}
            >
              Experiencia Privada · Concierge
            </p>
            <h2
              className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6"
              style={{ lineHeight: 0.88 }}
            >
              No estás
              <br />
              comprando.
              <br />
              <span style={{ color: "#c8a96e" }}>Estás siendo</span>
              <br />
              seleccionado.
            </h2>
            <div className="gold-line mb-6 w-20" />
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "rgba(240,237,232,0.65)" }}
            >
              Acceder a nuestra colección no es como entrar a cualquier
              concesionario. Es una relación de confianza entre personas que
              comparten el mismo nivel de exigencia.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "rgba(240,237,232,0.65)" }}
            >
              Confidencialidad total. Trato de igual a igual. Sin presión, sin
              urgencias. Solo la búsqueda perfecta del supercoche perfecto.
            </p>

            <div className="mt-10">
              <a
                href="#cta"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 glow-btn"
                style={{ background: "#c8a96e", color: "#080808" }}
              >
                Solicitar acceso privado
              </a>
            </div>
          </div>

          {/* Right: Steps */}
          <div className="space-y-6">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className="glass-panel rounded-2xl p-6 flex gap-5 group transition-all duration-500 hover:-translate-x-1"
              >
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"
                    style={{
                      background: "rgba(200,169,110,0.08)",
                      border: "1px solid rgba(200,169,110,0.2)",
                    }}
                  >
                    <step.icon size={20} style={{ color: "#c8a96e" }} />
                  </div>
                  <div
                    className="text-[10px] font-bold tracking-widest"
                    style={{ color: "rgba(200,169,110,0.4)" }}
                  >
                    {step.n}
                  </div>
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(240,237,232,0.55)" }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
