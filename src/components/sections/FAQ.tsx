"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "¿Podéis conseguir cualquier supercoche?",
    a: "En la mayoría de los casos, sí. Trabajamos con una red privada en más de 23 países que cubre prácticamente todas las marcas de ultra lujo: Bugatti, Pagani, Koenigsegg, Ferrari, Lamborghini, McLaren, Aston Martin y más. Si existe, lo encontramos.",
  },
  {
    q: "¿Trabajáis con unidades limitadas y ediciones especiales?",
    a: "Es precisamente nuestro punto fuerte. Accedemos a unidades de series limitadas, ex-colecciones privadas y configuraciones especiales que nunca llegan al mercado convencional. Cuanto más exclusivo, más útil es nuestro servicio.",
  },
  {
    q: "¿Cómo funciona el proceso de importación internacional?",
    a: "Gestionamos todo: inspección técnica en origen, verificación de titularidad, trámites aduaneros, homologación en el país de destino y transporte asegurado. Recibes el vehículo listo para circular con toda la documentación en regla.",
  },
  {
    q: "¿Se puede personalizar completamente un coche?",
    a: "Absolutamente. Con nuestro configurador exclusivo y acceso directo a los fabricantes y talleres especializados, podemos gestionar personalizaciones únicas: pintura especial, interior a medida, modificaciones técnicas certificadas y más.",
  },
  {
    q: "¿Cuál es el tiempo medio de entrega?",
    a: "Depende del vehículo. Para unidades disponibles en nuestro stock o red inmediata: 7-21 días. Para búsquedas especiales o importaciones: 30-60 días. Para configuraciones bajo demanda desde fábrica: se consulta según el fabricante.",
  },
  {
    q: "¿Cuál es el nivel mínimo de confidencialidad?",
    a: "Absoluto. Cada transacción está protegida por acuerdo de confidencialidad. No publicamos nombres, vehículos ni condiciones de ninguna operación sin el consentimiento explícito del cliente.",
  },
  {
    q: "¿Cuánto cuesta el servicio de sourcing?",
    a: "El proceso de búsqueda y consulta inicial es gratuito. Nuestra comisión se establece sobre la transacción final y se detalla con total transparencia antes de comenzar cualquier gestión.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b transition-colors duration-200"
      style={{ borderColor: "rgba(200,169,110,0.12)" }}
    >
      <button
        className="w-full py-6 flex items-start justify-between gap-4 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span
          className="font-semibold text-base leading-snug pr-4"
          style={{ color: open ? "#c8a96e" : "#f0ede8" }}
        >
          {q}
        </span>
        <div
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all"
          style={{
            background: open ? "rgba(200,169,110,0.15)" : "transparent",
            border: `1px solid ${open ? "#c8a96e" : "rgba(200,169,110,0.25)"}`,
          }}
        >
          {open ? (
            <Minus size={13} style={{ color: "#c8a96e" }} />
          ) : (
            <Plus size={13} style={{ color: "rgba(200,169,110,0.6)" }} />
          )}
        </div>
      </button>
      {open && (
        <div className="pb-6 pr-12">
          <p
            className="text-base leading-relaxed"
            style={{ color: "rgba(240,237,232,0.65)" }}
          >
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  return (
    <section
      id="faq"
      className="relative w-full bg-[#0a0a0a] py-28 overflow-hidden"
    >
      <div className="relative max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: "#c8a96e" }}
          >
            Preguntas frecuentes
          </p>
          <h2
            className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white"
            style={{ lineHeight: 0.9 }}
          >
            Todo lo que
            <br />
            necesitas saber
          </h2>
        </div>

        <div>
          {FAQS.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
