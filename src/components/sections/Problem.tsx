"use client";

import { XCircle } from "lucide-react";

const PAINS = [
  {
    title: "Falta de acceso real",
    desc: "El 70% de los supercoches más exclusivos nunca llegan al mercado público. Cambian de manos en redes privadas, silenciosamente.",
  },
  {
    title: "Concesionarios impersonales",
    desc: "Comprar un supercoche no debería sentirse como comprar un coche convencional. El proceso estándar es lento, genérico y sin exclusividad.",
  },
  {
    title: "Miedo sin garantía absoluta",
    desc: "Importar un supercoche sin verificación técnica exhaustiva es un riesgo inaceptable. La historia del vehículo lo es todo.",
  },
  {
    title: "Opciones irrelevantes",
    desc: "Horas filtrando opciones que no existen, precios inflados, especificaciones incorrectas. Tu tiempo es demasiado valioso para eso.",
  },
  {
    title: "Unidades únicas ilocalizables",
    desc: "Ese Bugatti en coloración especial de edición limitada. Ese Ferrari sin insignias con interior personalizado. El mercado no lo tiene. Nosotros sí.",
  },
  {
    title: "Sin experiencia concierge",
    desc: "La compra de un supercoche de ultra lujo merece un servicio a la altura. No un número en una lista de espera.",
  },
];

export function Problem() {
  return (
    <section
      id="problema"
      className="relative w-full bg-[#080808] py-28 overflow-hidden"
    >
      {/* Subtle diagonal texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #c8a96e 0px, #c8a96e 1px, transparent 1px, transparent 40px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <p
              className="text-xs tracking-[0.35em] uppercase mb-5"
              style={{ color: "#c8a96e" }}
            >
              El verdadero problema
            </p>
            <h2
              className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6"
              style={{ lineHeight: 0.88 }}
            >
              No es falta
              <br />
              de dinero.
              <br />
              <span style={{ color: "#c8a96e" }}>Es falta</span>
              <br />
              de acceso.
            </h2>
            <div className="gold-line mb-6 w-20" />
            <p
              className="text-lg leading-relaxed"
              style={{ color: "rgba(240,237,232,0.65)" }}
            >
              Los compradores de supercoches de ultra lujo no tienen el problema
              del presupuesto. Tienen el problema del acceso.{" "}
              <span style={{ color: "#f0ede8" }}>
                Los mejores vehículos nunca llegan a los canales convencionales.
              </span>
            </p>
            <p
              className="text-lg leading-relaxed mt-4"
              style={{ color: "rgba(240,237,232,0.65)" }}
            >
              Y cuando aparecen, la experiencia de compra no está a la altura.
              Eso es lo que cambiamos.
            </p>
          </div>

          {/* Right: pain points */}
          <div className="space-y-4">
            {PAINS.map((p, i) => (
              <div
                key={i}
                className="glass-panel rounded-xl p-5 flex gap-4 group transition-all duration-300 hover:border-[rgba(200,169,110,0.25)]"
              >
                <XCircle
                  size={20}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "#c8a96e", opacity: 0.6 }}
                />
                <div>
                  <div className="font-bold text-white text-sm mb-1">
                    {p.title}
                  </div>
                  <div
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(240,237,232,0.55)" }}
                  >
                    {p.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
