"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { ChevronLeft, ChevronRight, Zap, Gauge, Shield } from "lucide-react";
import {
  LamborghiniHuracan,
  FerrariSF90,
  McLaren720S,
  BugattiChiron,
} from "./CarModels";

const CARS = [
  {
    id: 0,
    name: "Lamborghini Huracán Tecnica",
    tagline: "El rugido del toro",
    hp: "640 CV",
    speed: "325 km/h",
    accel: "2.9s 0-100",
    color: "#39b54a",
    label: "Disponible",
    Component: LamborghiniHuracan,
  },
  {
    id: 1,
    name: "Ferrari SF90 Stradale",
    tagline: "Hybrid hypercar",
    hp: "1000 CV",
    speed: "340 km/h",
    accel: "2.5s 0-100",
    color: "#cc1a1a",
    label: "Bajo demanda",
    Component: FerrariSF90,
  },
  {
    id: 2,
    name: "McLaren 720S",
    tagline: "Pureza aerodinámica",
    hp: "720 CV",
    speed: "341 km/h",
    accel: "2.8s 0-100",
    color: "#f47920",
    label: "Unidad única",
    Component: McLaren720S,
  },
  {
    id: 3,
    name: "Bugatti Chiron Super Sport",
    tagline: "El límite redefinido",
    hp: "1600 CV",
    speed: "420 km/h",
    accel: "2.4s 0-100",
    color: "#f47320",
    label: "Colección privada",
    Component: BugattiChiron,
  },
];

/* ── Studio floor ────────────────────────────────────────────── */
function ShowroomFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]}>
      <planeGeometry args={[20, 20]} />
      <MeshReflectorMaterial
        blur={[300, 100]}
        resolution={512}
        mixBlur={1}
        mixStrength={50}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#060606"
        metalness={0.8}
        mirror={0}
      />
    </mesh>
  );
}

/* ── Camera drift — stays low and cinematic ─────────────────── */
function CameraRig() {
  useFrame((state) => {
    // Gentle x drift, stays low
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      Math.sin(state.clock.elapsedTime * 0.1) * 0.3,
      0.02
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.62 + Math.sin(state.clock.elapsedTime * 0.07) * 0.03,
      0.02
    );
    state.camera.lookAt(0, 0.12, 0);
  });
  return null;
}

/* ── Scene ───────────────────────────────────────────────────── */
function Scene({ activeIdx }: { activeIdx: number }) {
  const CarComp = CARS[activeIdx].Component;
  return (
    <>
      <ambientLight intensity={0.25} />
      {/* Key light — top */}
      <spotLight
        position={[0, 7, 2]}
        angle={0.22}
        penumbra={0.6}
        intensity={4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#fff8f0"
      />
      {/* Fill left */}
      <pointLight position={[-4, 3, 1]} color="#c8a96e" intensity={0.9} distance={8} />
      {/* Fill right */}
      <pointLight position={[4, 3, 1]} color="#c8a96e" intensity={0.9} distance={8} />
      {/* Rim light rear */}
      <pointLight position={[-3, 2, -3]} color="#8899ff" intensity={0.5} distance={6} />

      <Environment preset="studio" />

      {/* Spinning car */}
      <CarComp spinning />

      <ShowroomFloor />

      <ContactShadows
        position={[0, -0.41, 0]}
        opacity={0.65}
        scale={7}
        blur={2.5}
        far={5}
        color="#000"
      />

      <Sparkles
        count={50}
        scale={[10, 5, 10]}
        size={0.7}
        speed={0.25}
        opacity={0.12}
        color="#c8a96e"
      />

      <CameraRig />
    </>
  );
}

/* ── Section ─────────────────────────────────────────────────── */
export function Showroom3D() {
  const [activeIdx, setActiveIdx] = useState(0);
  const car = CARS[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + CARS.length) % CARS.length);
  const next = () => setActiveIdx((i) => (i + 1) % CARS.length);

  return (
    <section
      id="showroom"
      className="relative w-full bg-[#080808] overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-16 pb-8 text-center">
        <p
          className="text-xs tracking-[0.35em] uppercase mb-3"
          style={{ color: "#c8a96e" }}
        >
          Showroom Virtual · Colección Privada
        </p>
        <h2
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white"
          style={{ lineHeight: 0.9 }}
        >
          Explora la{" "}
          <span style={{ color: "#c8a96e" }}>colección</span>
        </h2>
        <div className="gold-line mx-auto mt-6 w-24" />
      </div>

      {/* 3D Canvas */}
      <div className="w-full" style={{ height: "72vh" }}>
        <Canvas
          camera={{ position: [0, 0.62, 4.2], fov: 38 }}
          shadows
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <Scene activeIdx={activeIdx} />
          </Suspense>
        </Canvas>
      </div>

      {/* Info panel */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-panel rounded-2xl p-5 md:p-7">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="text-[10px] tracking-[0.25em] uppercase px-3 py-1 rounded-full"
                    style={{ border: `1px solid ${car.color}`, color: car.color }}
                  >
                    {car.label}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                  {car.name}
                </h3>
                <p className="text-sm mt-1 italic" style={{ color: "#c8a96e" }}>
                  {car.tagline}
                </p>
              </div>

              <div className="flex gap-8 md:gap-10">
                {[
                  { icon: Zap, label: "Potencia", val: car.hp },
                  { icon: Gauge, label: "Velocidad", val: car.speed },
                  { icon: Shield, label: "0–100", val: car.accel },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="text-center">
                    <Icon size={16} className="mx-auto mb-1" style={{ color: "#c8a96e" }} />
                    <div className="text-white font-bold text-base">{val}</div>
                    <div className="text-[10px] uppercase tracking-widest" style={{ color: "rgba(240,237,232,0.45)" }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={prev}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ border: "1px solid #c8a96e", color: "#c8a96e" }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: "#c8a96e", color: "#080808" }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              {CARS.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActiveIdx(i)}
                  className="h-0.5 rounded-full transition-all duration-500"
                  style={{
                    width: i === activeIdx ? 32 : 12,
                    background: i === activeIdx ? car.color : "rgba(200,169,110,0.2)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
