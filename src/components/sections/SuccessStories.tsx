"use client";

import { ArrowRight } from "lucide-react";

const STORIES = [
  {
    tag: "Búsqueda imposible",
    title: "El Pagani que no existía",
    car: "Pagani Huayra Roadster",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    challenge:
      "Cliente buscaba un Pagani Huayra Roadster en una configuración específica. Solo 100 unidades fabricadas. Ninguna en el mercado europeo.",
    process:
      "Activamos nuestra red privada en Italia, Emiratos y Japón. En tres semanas localizamos una unidad ex-colección con especificaciones casi exactas.",
    result: "Entrega en Marbella. Documentación perfecta. Sin sorpresas.",
    time: "21 días",
  },
  {
    tag: "Importación exclusiva",
    title: "El McLaren de Japón",
    car: "McLaren Senna GTR",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    challenge:
      "Un Senna GTR en configuración de pista homologado para road. Stock zero en Europa. Propietario japonés no interesado en vender públicamente.",
    process:
      "Negociación directa confidencial. Inspección técnica in situ. Importación completa con homologación española. 45 días de gestión.",
    result: "El primer Senna GTR road legal en la Península Ibérica.",
    time: "45 días",
  },
  {
    tag: "Configuración sin límites",
    title: "El Bugatti invisible",
    car: "Bugatti Chiron Pur Sport",
    img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    challenge:
      "60 unidades en el mundo. Lista de espera cerrada. El cliente quería una en coloración Blanc Pur con interior personalizado.",
    process:
      "Acceso a red privada de dealers autorizados. Unidad localizada en colección privada en Ginebra. Confidencialidad absoluta en cada paso.",
    result: "Entrega white glove en domicilio. Historia del vehículo trazable 100%.",
    time: "30 días",
  },
];

export function SuccessStories() {
  return (
    <section
      id="casos"
      className="relative w-full bg-[#0a0a0a] py-28 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "#c8a96e" }}
          >
            Casos de Éxito · Historias Reales
          </p>
          <h2
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white"
            style={{ lineHeight: 0.9 }}
          >
            Acceso a lo
            <br />
            <span style={{ color: "#c8a96e" }}>inalcanzable</span>
          </h2>
        </div>

        {/* Stories */}
        <div className="space-y-8">
          {STORIES.map((s, i) => (
            <div
              key={i}
              className="glass-panel rounded-2xl overflow-hidden group transition-all duration-500"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{ minHeight: 280 }}
                >
                  <img
                    src={s.img}
                    alt={s.car}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60" />
                  {/* Car label */}
                  <div className="absolute bottom-5 left-5">
                    <div
                      className="text-xs tracking-[0.2em] uppercase mb-1"
                      style={{ color: "#c8a96e" }}
                    >
                      {s.tag}
                    </div>
                    <div className="text-white font-bold text-xl">{s.car}</div>
                  </div>
                  {/* Time badge */}
                  <div
                    className="absolute top-5 right-5 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
                    style={{ background: "rgba(200,169,110,0.15)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e" }}
                  >
                    {s.time}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-6">
                    {s.title}
                  </h3>

                  <div className="space-y-5">
                    {[
                      { label: "El reto", text: s.challenge },
                      { label: "El proceso", text: s.process },
                      { label: "El resultado", text: s.result },
                    ].map(({ label, text }) => (
                      <div key={label}>
                        <div
                          className="text-[10px] tracking-[0.3em] uppercase mb-2"
                          style={{ color: "#c8a96e" }}
                        >
                          {label}
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "rgba(240,237,232,0.7)" }}
                        >
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
