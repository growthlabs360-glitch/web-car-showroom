"use client";

import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { Check, ChevronDown } from "lucide-react";
import {
  LamborghiniHuracan,
  FerrariSF90,
  McLaren720S,
  BugattiChiron,
} from "./CarModels";

/* ── Config data ───────────────────────────────────────────── */
const MODELS = [
  { id: "huracan", name: "Lamborghini Huracán Tecnica", base: "Desde consulta", Component: LamborghiniHuracan },
  { id: "sf90",    name: "Ferrari SF90 Stradale",        base: "Bajo demanda",    Component: FerrariSF90 },
  { id: "720s",    name: "McLaren 720S",                 base: "Unidad disponible", Component: McLaren720S },
  { id: "chiron",  name: "Bugatti Chiron Super Sport",   base: "Colección privada", Component: BugattiChiron },
];

const COLORS = [
  { id: "rosso",   name: "Rosso Corsa",      hex: "#cc1a1a" },
  { id: "verde",   name: "Verde Mantis",     hex: "#39b54a" },
  { id: "nero",    name: "Nero Nemesis",      hex: "#1a1a1a" },
  { id: "bianco",  name: "Bianco Monocerus", hex: "#f0ece8" },
  { id: "blu",     name: "Blu Aegeus",        hex: "#1e3a8a" },
  { id: "arancio", name: "Arancio McLaren",  hex: "#f47920" },
  { id: "giallo",  name: "Giallo Orion",     hex: "#e8c84a" },
  { id: "titanio", name: "Titanio Matt",     hex: "#6b7280" },
];

const WHEELS = [
  { id: "forged",  name: "Forged Monoblock", desc: "Titanio pulido" },
  { id: "carbon",  name: "Carbon Aerodisc",  desc: "Fibra de carbono" },
  { id: "diamond", name: "Diamond Cut",       desc: "Acabado espejo" },
  { id: "gold",    name: "Gold Edition",      desc: "PVD dorado" },
];

const INTERIORS = [
  { id: "alcantara", name: "Alcantara Negro",   desc: "Full alcantara" },
  { id: "cuero",     name: "Cuero Nappa",        desc: "Costura contrastada" },
  { id: "carbon",    name: "Carbono + Cuero",    desc: "Sport premium" },
  { id: "bicolor",   name: "Bicolor Exclusivo",  desc: "Edición limitada" },
];

const PACKAGES = [
  { id: "track",   name: "Track Pack",        desc: "Roll cage · Telemetría · Slicks" },
  { id: "luxury",  name: "Luxury Concierge",  desc: "Entrega VIP · Seguro premium" },
  { id: "carbon",  name: "Full Carbon Kit",   desc: "Exterior 100% carbono" },
  { id: "stealth", name: "Stealth Edition",   desc: "Sin insignias · Matte full" },
];

/* ── Studio floor ────────────────────────────────────────────── */
function ConfigFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]}>
      <planeGeometry args={[14, 14]} />
      <MeshReflectorMaterial
        blur={[300, 80]}
        resolution={512}
        mixBlur={1}
        mixStrength={40}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#070707"
        metalness={0.7}
        mirror={0}
      />
    </mesh>
  );
}

/* ── 3D Scene with real car model ────────────────────────────── */
function ConfigScene({ modelIdx }: { modelIdx: number }) {
  const CarComp = MODELS[modelIdx].Component;
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight position={[0, 6, 1]} angle={0.25} penumbra={0.5} intensity={4} castShadow color="#fff8f0" />
      <pointLight position={[-3.5, 2.5, 1]} color="#c8a96e" intensity={0.8} distance={7} />
      <pointLight position={[3.5, 2.5, 1]}  color="#c8a96e" intensity={0.8} distance={7} />
      <pointLight position={[0, 1, -3]}      color="#4466aa" intensity={0.4} distance={6} />
      <Environment preset="studio" />
      <CarComp spinning />
      <ConfigFloor />
      <ContactShadows position={[0, -0.41, 0]} opacity={0.6} scale={6} blur={2} far={4} color="#000" />
    </>
  );
}

/* ── Label ───────────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#c8a96e" }}>
      {children}
    </p>
  );
}

/* ── Main ────────────────────────────────────────────────────── */
export function Configurator() {
  const [modelIdx, setModelIdx] = useState(0);
  const [color,    setColor]    = useState(COLORS[0]);
  const [wheel,    setWheel]    = useState(WHEELS[0]);
  const [interior, setInterior] = useState(INTERIORS[0]);
  const [packs,    setPacks]    = useState<string[]>([]);
  const [openModel, setOpenModel] = useState(false);

  const model = MODELS[modelIdx];
  const togglePack = (id: string) =>
    setPacks((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);

  return (
    <section id="configurador" className="relative w-full bg-[#080808] py-24 overflow-hidden">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,169,110,1) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,110,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "#c8a96e" }}>
            Configurador Exclusivo
          </p>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white" style={{ lineHeight: 0.9 }}>
            Tu supercoche,
            <br />
            <span className="shimmer-text">perfecto</span>
          </h2>
          <p className="mt-6 text-lg max-w-xl mx-auto" style={{ color: "rgba(240,237,232,0.6)" }}>
            Configura cada detalle. Nosotros lo hacemos realidad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* ── Left: 3D preview ── */}
          <div className="sticky top-8">
            {/* 3D canvas */}
            <div className="rounded-2xl overflow-hidden glass-panel" style={{ height: 380 }}>
              <Canvas
                camera={{ position: [0, 0.58, 4.0], fov: 38 }}
                shadows
                gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
                dpr={[1, 1.5]}
              >
                <Suspense fallback={null}>
                  <ConfigScene modelIdx={modelIdx} />
                </Suspense>
              </Canvas>
            </div>

            {/* Summary card */}
            <div className="mt-4 glass-panel rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-white font-bold text-lg">{model.name}</div>
                  <div className="text-sm" style={{ color: "#c8a96e" }}>
                    {color.name} · {wheel.name}
                  </div>
                </div>
                <div
                  className="w-8 h-8 rounded-full border-2 shadow-lg flex-shrink-0"
                  style={{ background: color.hex, borderColor: "rgba(255,255,255,0.15)" }}
                />
              </div>
              <div className="gold-line my-3" />
              <div className="text-xs" style={{ color: "rgba(240,237,232,0.5)" }}>
                Interior: {interior.name}
                {packs.length > 0 && ` · ${packs.length} paquete${packs.length > 1 ? "s" : ""}`}
              </div>
              <button
                className="mt-4 w-full py-3 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] glow-btn"
                style={{ background: "#c8a96e", color: "#080808" }}
              >
                Solicitar esta configuración
              </button>
            </div>
          </div>

          {/* ── Right: Options ── */}
          <div className="space-y-10">

            {/* 01 Modelo */}
            <div>
              <SectionLabel>01 · Modelo</SectionLabel>
              <div className="relative">
                <button
                  className="w-full glass-panel rounded-xl p-4 flex items-center justify-between text-white"
                  onClick={() => setOpenModel((o) => !o)}
                >
                  <span className="font-medium">{model.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: "rgba(240,237,232,0.45)" }}>{model.base}</span>
                    <ChevronDown size={16} style={{ color: "#c8a96e" }} className={`transition-transform ${openModel ? "rotate-180" : ""}`} />
                  </div>
                </button>
                {openModel && (
                  <div className="absolute z-30 top-full mt-2 w-full glass-panel rounded-xl overflow-hidden">
                    {MODELS.map((m, i) => (
                      <button
                        key={m.id}
                        className="w-full p-4 text-left flex items-center justify-between transition-all hover:bg-white/5"
                        onClick={() => { setModelIdx(i); setOpenModel(false); }}
                      >
                        <span className="font-medium" style={{ color: i === modelIdx ? "#c8a96e" : "#f0ede8" }}>
                          {m.name}
                        </span>
                        <span className="text-xs" style={{ color: "rgba(240,237,232,0.4)" }}>{m.base}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 02 Color */}
            <div>
              <SectionLabel>02 · Color exterior</SectionLabel>
              <div className="grid grid-cols-4 gap-3">
                {COLORS.map((c) => (
                  <button key={c.id} title={c.name} className="flex flex-col items-center gap-2" onClick={() => setColor(c)}>
                    <div
                      className="w-12 h-12 rounded-full transition-all duration-300"
                      style={{
                        background: c.hex,
                        boxShadow: c.id === color.id ? `0 0 0 3px #080808,0 0 0 5px ${c.hex}` : "none",
                        transform: c.id === color.id ? "scale(1.14)" : undefined,
                      }}
                    />
                    <span className="text-[10px] text-center leading-tight" style={{ color: c.id === color.id ? "#c8a96e" : "rgba(240,237,232,0.38)" }}>
                      {c.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 03 Llantas */}
            <div>
              <SectionLabel>03 · Llantas</SectionLabel>
              <div className="grid grid-cols-2 gap-3">
                {WHEELS.map((w) => (
                  <button
                    key={w.id}
                    className="glass-panel rounded-xl p-4 text-left transition-all duration-200"
                    style={{ borderColor: w.id === wheel.id ? "#c8a96e" : "rgba(200,169,110,0.12)", borderWidth: 1 }}
                    onClick={() => setWheel(w)}
                  >
                    <div className="font-medium text-sm" style={{ color: w.id === wheel.id ? "#c8a96e" : "#f0ede8" }}>{w.name}</div>
                    <div className="text-xs mt-1" style={{ color: "rgba(240,237,232,0.4)" }}>{w.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 04 Interior */}
            <div>
              <SectionLabel>04 · Interior</SectionLabel>
              <div className="grid grid-cols-2 gap-3">
                {INTERIORS.map((it) => (
                  <button
                    key={it.id}
                    className="glass-panel rounded-xl p-4 text-left transition-all duration-200"
                    style={{ borderColor: it.id === interior.id ? "#c8a96e" : "rgba(200,169,110,0.12)", borderWidth: 1 }}
                    onClick={() => setInterior(it)}
                  >
                    <div className="font-medium text-sm" style={{ color: it.id === interior.id ? "#c8a96e" : "#f0ede8" }}>{it.name}</div>
                    <div className="text-xs mt-1" style={{ color: "rgba(240,237,232,0.4)" }}>{it.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 05 Paquetes */}
            <div>
              <SectionLabel>05 · Paquetes exclusivos</SectionLabel>
              <div className="space-y-3">
                {PACKAGES.map((pk) => {
                  const active = packs.includes(pk.id);
                  return (
                    <button
                      key={pk.id}
                      className="w-full glass-panel rounded-xl p-4 flex items-center justify-between transition-all"
                      style={{ borderColor: active ? "#c8a96e" : "rgba(200,169,110,0.12)", borderWidth: 1 }}
                      onClick={() => togglePack(pk.id)}
                    >
                      <div className="text-left">
                        <div className="font-medium text-sm" style={{ color: active ? "#c8a96e" : "#f0ede8" }}>{pk.name}</div>
                        <div className="text-xs mt-0.5" style={{ color: "rgba(240,237,232,0.4)" }}>{pk.desc}</div>
                      </div>
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: active ? "#c8a96e" : "transparent", border: `1.5px solid ${active ? "#c8a96e" : "rgba(200,169,110,0.3)"}` }}
                      >
                        {active && <Check size={12} color="#080808" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
