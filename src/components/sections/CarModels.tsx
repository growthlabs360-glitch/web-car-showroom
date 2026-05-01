"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ── Shared wheel ────────────────────────────────────────────── */
function Wheel({ pos, caliper = "right" }: { pos: [number, number, number]; caliper?: string }) {
  return (
    <group position={pos}>
      {/* Tyre */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.22, 32]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.85} />
      </mesh>
      {/* Rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.165, 0.165, 0.24, 24]} />
        <meshStandardMaterial color="#b8b8b8" metalness={0.98} roughness={0.03} />
      </mesh>
      {/* 5 spokes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2, (i * Math.PI * 2) / 5, 0]}>
          <boxGeometry args={[0.028, 0.3, 0.038]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.12} />
        </mesh>
      ))}
      {/* Brake caliper */}
      <mesh position={[caliper === "right" ? 0.13 : -0.13, -0.05, 0]}>
        <boxGeometry args={[0.055, 0.09, 0.13]} />
        <meshStandardMaterial color="#cc1a1a" roughness={0.35} metalness={0.25} />
      </mesh>
    </group>
  );
}

/* ── Oscillating rotation (shows 3/4 front) ─────────────────── */
function useShowcaseRotation(ref: React.RefObject<THREE.Group | null>, spinning: boolean) {
  useFrame((state) => {
    if (!ref.current) return;
    if (spinning) {
      // Slow sweep: start from 3/4 front, rotate full 360 slowly
      ref.current.rotation.y = state.clock.elapsedTime * 0.38;
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   LAMBORGHINI HURACÁN TECNICA — Verde Mantis
   Ultra-flat wedge body, sharp angular lines, large rear haunches
───────────────────────────────────────────────────────────── */
export function LamborghiniHuracan({ spinning = false }: { spinning?: boolean }) {
  const g = useRef<THREE.Group>(null);
  useShowcaseRotation(g, spinning ?? false);

  const green = "#39b54a";
  const carbon = "#111111";

  return (
    <group ref={g} scale={[0.92, 0.92, 0.92]}>
      {/* === BODY === */}
      {/* Main body slab — very flat */}
      <mesh castShadow position={[0, 0.10, 0]}>
        <boxGeometry args={[2.3, 0.18, 1.1]} />
        <meshStandardMaterial color={green} metalness={0.96} roughness={0.04} envMapIntensity={4} />
      </mesh>
      {/* Lower rocker panels */}
      <mesh castShadow position={[0, 0.045, 0]}>
        <boxGeometry args={[2.05, 0.09, 1.22]} />
        <meshStandardMaterial color={carbon} metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Front hood — sloped downward from cabin */}
      <mesh castShadow position={[0.82, 0.155, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.56, 0.06, 1.06]} />
        <meshStandardMaterial color={green} metalness={0.95} roughness={0.05} />
      </mesh>
      {/* Rear deck / engine cover — slight rise */}
      <mesh castShadow position={[-0.76, 0.14, 0]} rotation={[0, 0, 0.06]}>
        <boxGeometry args={[0.62, 0.05, 1.06]} />
        <meshStandardMaterial color={green} metalness={0.95} roughness={0.05} />
      </mesh>

      {/* === CABIN — very low and flat === */}
      <mesh castShadow position={[0.1, 0.285, 0]}>
        <boxGeometry args={[0.92, 0.2, 0.88]} />
        <meshStandardMaterial color={green} metalness={0.92} roughness={0.06} />
      </mesh>
      {/* Windshield — steep rake */}
      <mesh position={[0.59, 0.275, 0]} rotation={[0, 0, -0.72]}>
        <boxGeometry args={[0.035, 0.25, 0.84]} />
        <meshStandardMaterial color="#1a2840" metalness={0.05} roughness={0.0} transparent opacity={0.48} />
      </mesh>
      {/* Rear glass */}
      <mesh position={[-0.36, 0.275, 0]} rotation={[0, 0, 0.65]}>
        <boxGeometry args={[0.035, 0.22, 0.84]} />
        <meshStandardMaterial color="#1a2840" transparent opacity={0.42} roughness={0.0} />
      </mesh>
      {/* Roof panel */}
      <mesh castShadow position={[0.1, 0.385, 0]}>
        <boxGeometry args={[0.72, 0.028, 0.84]} />
        <meshStandardMaterial color={green} metalness={0.95} roughness={0.04} />
      </mesh>

      {/* === FRONT AERO === */}
      {/* Front splitter — very aggressive */}
      <mesh castShadow position={[1.22, 0.012, 0]}>
        <boxGeometry args={[0.26, 0.035, 1.18]} />
        <meshStandardMaterial color={carbon} roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Front bumper lower */}
      <mesh castShadow position={[1.14, 0.07, 0]}>
        <boxGeometry args={[0.1, 0.11, 0.88]} />
        <meshStandardMaterial color={carbon} roughness={0.4} />
      </mesh>
      {/* Front aero fins */}
      {[-0.44, 0.44].map((z, i) => (
        <mesh key={i} castShadow position={[1.16, 0.09, z]}>
          <boxGeometry args={[0.18, 0.09, 0.04]} />
          <meshStandardMaterial color={carbon} />
        </mesh>
      ))}

      {/* === REAR AERO === */}
      {/* Rear diffuser */}
      <mesh castShadow position={[-1.14, 0.065, 0]}>
        <boxGeometry args={[0.13, 0.09, 0.98]} />
        <meshStandardMaterial color={carbon} roughness={0.55} />
      </mesh>
      {/* Rear engine vents / louvres */}
      {[-0.3, 0, 0.3].map((z, i) => (
        <mesh key={i} position={[-0.82, 0.22, z]}>
          <boxGeometry args={[0.28, 0.04, 0.08]} />
          <meshStandardMaterial color={carbon} />
        </mesh>
      ))}
      {/* Side air intakes */}
      {[-0.58, 0.58].map((z, i) => (
        <mesh key={i} position={[-0.18, 0.16, z]}>
          <boxGeometry args={[0.32, 0.12, 0.038]} />
          <meshStandardMaterial color={carbon} roughness={0.5} />
        </mesh>
      ))}
      {/* Rear haunches */}
      {[-0.59, 0.59].map((z, i) => (
        <mesh key={i} castShadow position={[-0.55, 0.12, z]}>
          <boxGeometry args={[0.68, 0.14, 0.055]} />
          <meshStandardMaterial color={green} metalness={0.94} roughness={0.05} />
        </mesh>
      ))}

      {/* === LIGHTS === */}
      {/* Headlights — Y-shape approximated as two thin strips */}
      {[0.34, -0.34].map((z, i) => (
        <group key={i}>
          <mesh position={[1.16, 0.1, z]}>
            <boxGeometry args={[0.045, 0.04, 0.24]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffcc" emissiveIntensity={3} />
          </mesh>
          <mesh position={[1.16, 0.08, z + (i === 0 ? -0.1 : 0.1)]}>
            <boxGeometry args={[0.045, 0.035, 0.08]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffcc" emissiveIntensity={2} />
          </mesh>
        </group>
      ))}
      {/* Taillights */}
      {[0.32, -0.32].map((z, i) => (
        <mesh key={i} position={[-1.16, 0.1, z]}>
          <boxGeometry args={[0.038, 0.04, 0.3]} />
          <meshStandardMaterial color="#ff2200" emissive="#ff2200" emissiveIntensity={2.5} />
        </mesh>
      ))}

      <pointLight position={[0, -0.2, 0]} color={green} intensity={1.5} distance={2.5} />

      <Wheel pos={[0.8, -0.12, 0.6]} caliper="right" />
      <Wheel pos={[-0.8, -0.12, 0.6]} caliper="right" />
      <Wheel pos={[0.8, -0.12, -0.6]} caliper="left" />
      <Wheel pos={[-0.8, -0.12, -0.6]} caliper="left" />
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────
   FERRARI SF90 STRADALE — Rosso Corsa
   Mid-engine, racing wing, aggressive aero
───────────────────────────────────────────────────────────── */
export function FerrariSF90({ spinning = false }: { spinning?: boolean }) {
  const g = useRef<THREE.Group>(null);
  useShowcaseRotation(g, spinning ?? false);

  const red = "#cc1a1a";
  const carbon = "#111";

  return (
    <group ref={g} scale={[0.92, 0.92, 0.92]}>
      {/* Main body */}
      <mesh castShadow position={[0, 0.11, 0]}>
        <boxGeometry args={[2.28, 0.19, 1.06]} />
        <meshStandardMaterial color={red} metalness={0.94} roughness={0.05} envMapIntensity={4} />
      </mesh>
      {/* Lower rocker */}
      <mesh castShadow position={[0, 0.045, 0]}>
        <boxGeometry args={[2.05, 0.09, 1.18]} />
        <meshStandardMaterial color={carbon} roughness={0.35} />
      </mesh>
      {/* Front hood — very low nose */}
      <mesh castShadow position={[0.86, 0.12, 0]} rotation={[0, 0, -0.14]}>
        <boxGeometry args={[0.58, 0.05, 1.0]} />
        <meshStandardMaterial color={red} metalness={0.93} roughness={0.05} />
      </mesh>
      {/* Rear engine deck */}
      <mesh castShadow position={[-0.7, 0.15, 0]}>
        <boxGeometry args={[0.72, 0.055, 1.04]} />
        <meshStandardMaterial color={red} metalness={0.93} roughness={0.05} />
      </mesh>

      {/* Cabin — mid-engine pushed forward */}
      <mesh castShadow position={[0.2, 0.285, 0]}>
        <boxGeometry args={[0.88, 0.195, 0.84]} />
        <meshStandardMaterial color={red} metalness={0.91} roughness={0.06} />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.68, 0.27, 0]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.035, 0.26, 0.80]} />
        <meshStandardMaterial color="#1a2233" transparent opacity={0.5} roughness={0.0} />
      </mesh>
      {/* Rear glass */}
      <mesh position={[-0.24, 0.27, 0]} rotation={[0, 0, 0.55]}>
        <boxGeometry args={[0.035, 0.22, 0.80]} />
        <meshStandardMaterial color="#1a2233" transparent opacity={0.44} roughness={0.0} />
      </mesh>
      {/* Roof */}
      <mesh castShadow position={[0.2, 0.385, 0]}>
        <boxGeometry args={[0.7, 0.025, 0.8]} />
        <meshStandardMaterial color={red} metalness={0.92} roughness={0.05} />
      </mesh>

      {/* Front splitter + fins */}
      <mesh castShadow position={[1.2, 0.012, 0]}>
        <boxGeometry args={[0.28, 0.035, 1.22]} />
        <meshStandardMaterial color={carbon} roughness={0.5} />
      </mesh>
      {[-0.46, 0.46].map((z, i) => (
        <mesh key={i} castShadow position={[1.18, 0.1, z]}>
          <boxGeometry args={[0.2, 0.1, 0.04]} />
          <meshStandardMaterial color={carbon} />
        </mesh>
      ))}

      {/* LARGE race wing */}
      <mesh castShadow position={[-0.88, 0.48, 0]}>
        <boxGeometry args={[0.24, 0.05, 1.28]} />
        <meshStandardMaterial color={carbon} roughness={0.28} metalness={0.5} />
      </mesh>
      {[-0.46, 0.46].map((z, i) => (
        <mesh key={i} castShadow position={[-0.88, 0.34, z]}>
          <boxGeometry args={[0.04, 0.28, 0.04]} />
          <meshStandardMaterial color={carbon} />
        </mesh>
      ))}

      {/* Side engine vents */}
      {[-0.56, 0.56].map((z, i) => (
        <mesh key={i} position={[-0.72, 0.22, z]}>
          <boxGeometry args={[0.32, 0.15, 0.04]} />
          <meshStandardMaterial color={carbon} />
        </mesh>
      ))}

      {/* Headlights — narrow LED */}
      {[0.36, -0.36].map((z, i) => (
        <mesh key={i} position={[1.15, 0.13, z]}>
          <boxGeometry args={[0.04, 0.04, 0.28]} />
          <meshStandardMaterial color="#ffffee" emissive="#ffffee" emissiveIntensity={3.5} />
        </mesh>
      ))}
      {/* Taillights */}
      {[0.3, -0.3].map((z, i) => (
        <mesh key={i} position={[-1.15, 0.14, z]}>
          <boxGeometry args={[0.038, 0.04, 0.3]} />
          <meshStandardMaterial color="#ff2200" emissive="#ff2200" emissiveIntensity={2.8} />
        </mesh>
      ))}

      <pointLight position={[0, -0.18, 0]} color={red} intensity={2} distance={2.5} />

      <Wheel pos={[0.8, -0.12, 0.58]} caliper="right" />
      <Wheel pos={[-0.8, -0.12, 0.58]} caliper="right" />
      <Wheel pos={[0.8, -0.12, -0.58]} caliper="left" />
      <Wheel pos={[-0.8, -0.12, -0.58]} caliper="left" />
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────
   McLAREN 720S — McLaren Orange
   Flowing dihedral door cuts, very low sleek profile
───────────────────────────────────────────────────────────── */
export function McLaren720S({ spinning = false }: { spinning?: boolean }) {
  const g = useRef<THREE.Group>(null);
  useShowcaseRotation(g, spinning ?? false);

  const orange = "#f47920";
  const carbon = "#111";

  return (
    <group ref={g} scale={[0.92, 0.92, 0.92]}>
      {/* Main body */}
      <mesh castShadow position={[0, 0.10, 0]}>
        <boxGeometry args={[2.26, 0.17, 1.08]} />
        <meshStandardMaterial color={orange} metalness={0.95} roughness={0.04} envMapIntensity={4} />
      </mesh>
      {/* Lower sill */}
      <mesh castShadow position={[0, 0.042, 0]}>
        <boxGeometry args={[2.06, 0.085, 1.2]} />
        <meshStandardMaterial color={carbon} roughness={0.3} />
      </mesh>
      {/* Front nose — very pointed and low */}
      <mesh castShadow position={[1.06, 0.085, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.48, 0.06, 0.72]} />
        <meshStandardMaterial color={orange} metalness={0.94} roughness={0.05} />
      </mesh>
      {/* Rear */}
      <mesh castShadow position={[-0.8, 0.12, 0]}>
        <boxGeometry args={[0.6, 0.05, 1.04]} />
        <meshStandardMaterial color={orange} metalness={0.93} roughness={0.05} />
      </mesh>

      {/* Cabin — sleekest of all */}
      <mesh castShadow position={[0.08, 0.27, 0]}>
        <boxGeometry args={[0.84, 0.185, 0.80]} />
        <meshStandardMaterial color={orange} metalness={0.92} roughness={0.06} />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.54, 0.26, 0]} rotation={[0, 0, -0.72]}>
        <boxGeometry args={[0.035, 0.24, 0.76]} />
        <meshStandardMaterial color="#1a2233" transparent opacity={0.5} roughness={0.0} />
      </mesh>
      {/* Rear glass */}
      <mesh position={[-0.32, 0.26, 0]} rotation={[0, 0, 0.55]}>
        <boxGeometry args={[0.035, 0.2, 0.76]} />
        <meshStandardMaterial color="#1a2233" transparent opacity={0.44} roughness={0.0} />
      </mesh>
      {/* Roof */}
      <mesh castShadow position={[0.08, 0.365, 0]}>
        <boxGeometry args={[0.68, 0.025, 0.76]} />
        <meshStandardMaterial color={orange} metalness={0.94} roughness={0.04} />
      </mesh>

      {/* DIHEDRAL door cuts — black panel */}
      {[-0.57, 0.57].map((z, i) => (
        <mesh key={i} position={[0.06, 0.2, z]}>
          <boxGeometry args={[0.68, 0.16, 0.038]} />
          <meshStandardMaterial color={carbon} roughness={0.3} />
        </mesh>
      ))}

      {/* Large side air intakes */}
      {[-0.585, 0.585].map((z, i) => (
        <mesh key={i} position={[-0.1, 0.17, z]}>
          <boxGeometry args={[0.52, 0.14, 0.038]} />
          <meshStandardMaterial color={carbon} roughness={0.4} />
        </mesh>
      ))}

      {/* Front splitter */}
      <mesh castShadow position={[1.2, 0.008, 0]}>
        <boxGeometry args={[0.22, 0.03, 1.14]} />
        <meshStandardMaterial color={carbon} roughness={0.5} />
      </mesh>

      {/* Active rear spoiler */}
      <mesh castShadow position={[-1.02, 0.3, 0]}>
        <boxGeometry args={[0.14, 0.04, 1.02]} />
        <meshStandardMaterial color={carbon} roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Rear diffuser */}
      <mesh castShadow position={[-1.14, 0.065, 0]}>
        <boxGeometry args={[0.11, 0.08, 0.9]} />
        <meshStandardMaterial color={carbon} roughness={0.55} />
      </mesh>

      {/* Headlights — ultra narrow slit */}
      {[0.36, -0.36].map((z, i) => (
        <mesh key={i} position={[1.13, 0.12, z]}>
          <boxGeometry args={[0.04, 0.035, 0.3]} />
          <meshStandardMaterial color="#ffffdd" emissive="#ffffdd" emissiveIntensity={3.5} />
        </mesh>
      ))}
      {/* Taillights — full width */}
      <mesh position={[-1.13, 0.12, 0]}>
        <boxGeometry args={[0.038, 0.04, 0.84]} />
        <meshStandardMaterial color="#ff1a00" emissive="#ff1a00" emissiveIntensity={2.8} />
      </mesh>

      <pointLight position={[0, -0.18, 0]} color={orange} intensity={1.8} distance={2.5} />

      <Wheel pos={[0.78, -0.12, 0.6]} caliper="right" />
      <Wheel pos={[-0.78, -0.12, 0.6]} caliper="right" />
      <Wheel pos={[0.78, -0.12, -0.6]} caliper="left" />
      <Wheel pos={[-0.78, -0.12, -0.6]} caliper="left" />
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────
   BUGATTI CHIRON SUPER SPORT — Carbon / Orange
   Wide muscular body, horseshoe grille, carbon stripes
───────────────────────────────────────────────────────────── */
export function BugattiChiron({ spinning = false }: { spinning?: boolean }) {
  const g = useRef<THREE.Group>(null);
  useShowcaseRotation(g, spinning ?? false);

  const carbon = "#161616";
  const orange = "#f47320";

  return (
    <group ref={g} scale={[0.92, 0.92, 0.92]}>
      {/* Main body — wider and more rounded feel */}
      <mesh castShadow position={[0, 0.14, 0]}>
        <boxGeometry args={[2.2, 0.23, 1.2]} />
        <meshStandardMaterial color={carbon} metalness={0.72} roughness={0.13} envMapIntensity={3} />
      </mesh>
      {/* Lower sill */}
      <mesh castShadow position={[0, 0.055, 0]}>
        <boxGeometry args={[2.0, 0.11, 1.32]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.25} />
      </mesh>
      {/* Front hood */}
      <mesh castShadow position={[0.76, 0.195, 0]} rotation={[0, 0, -0.09]}>
        <boxGeometry args={[0.6, 0.055, 1.14]} />
        <meshStandardMaterial color={carbon} metalness={0.7} roughness={0.14} />
      </mesh>
      {/* Rear deck */}
      <mesh castShadow position={[-0.72, 0.18, 0]}>
        <boxGeometry args={[0.65, 0.045, 1.14]} />
        <meshStandardMaterial color={carbon} metalness={0.7} roughness={0.14} />
      </mesh>

      {/* Orange stripes on hood */}
      {[-0.16, 0.16].map((z, i) => (
        <mesh key={i} position={[0.78, 0.228, z]}>
          <boxGeometry args={[0.55, 0.018, 0.2]} />
          <meshStandardMaterial color={orange} metalness={0.3} roughness={0.4} />
        </mesh>
      ))}

      {/* Cabin — more upright than Lambo */}
      <mesh castShadow position={[0.04, 0.335, 0]}>
        <boxGeometry args={[1.05, 0.22, 0.92]} />
        <meshStandardMaterial color={carbon} metalness={0.68} roughness={0.12} />
      </mesh>
      {/* Orange stripe on roof */}
      {[-0.15, 0.15].map((z, i) => (
        <mesh key={i} position={[0.04, 0.45, z]}>
          <boxGeometry args={[0.9, 0.016, 0.2]} />
          <meshStandardMaterial color={orange} />
        </mesh>
      ))}
      {/* Windshield */}
      <mesh position={[0.57, 0.325, 0]} rotation={[0, 0, -0.46]}>
        <boxGeometry args={[0.035, 0.3, 0.88]} />
        <meshStandardMaterial color="#334455" transparent opacity={0.52} roughness={0.0} />
      </mesh>
      {/* Rear glass */}
      <mesh position={[-0.48, 0.32, 0]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.035, 0.26, 0.88]} />
        <meshStandardMaterial color="#334455" transparent opacity={0.46} roughness={0.0} />
      </mesh>
      {/* Roof */}
      <mesh castShadow position={[0.04, 0.455, 0]}>
        <boxGeometry args={[0.82, 0.025, 0.88]} />
        <meshStandardMaterial color={carbon} metalness={0.7} roughness={0.12} />
      </mesh>

      {/* Horseshoe front grille */}
      <mesh castShadow position={[1.1, 0.18, 0]}>
        <boxGeometry args={[0.075, 0.26, 0.74]} />
        <meshStandardMaterial color={carbon} roughness={0.4} />
      </mesh>
      <mesh position={[1.16, 0.15, 0]}>
        <boxGeometry args={[0.04, 0.2, 0.62]} />
        <meshStandardMaterial color="#060606" roughness={0.9} />
      </mesh>

      {/* Muscular haunches */}
      {[-0.64, 0.64].map((z, i) => (
        <mesh key={i} castShadow position={[-0.5, 0.2, z]}>
          <boxGeometry args={[0.78, 0.24, 0.055]} />
          <meshStandardMaterial color={carbon} metalness={0.7} roughness={0.13} />
        </mesh>
      ))}

      {/* Rear diffuser */}
      <mesh castShadow position={[-1.11, 0.09, 0]}>
        <boxGeometry args={[0.11, 0.14, 0.9]} />
        <meshStandardMaterial color="#060606" roughness={0.6} />
      </mesh>

      {/* Quad headlights — Chiron signature */}
      {[[-0.2, 0.36], [0.2, 0.36], [-0.2, -0.36], [0.2, -0.36]].map(([y, z], i) => (
        <mesh key={i} position={[1.13, 0.14 + (y as number) * 0.18, z as number]}>
          <boxGeometry args={[0.05, 0.06, 0.11]} />
          <meshStandardMaterial color="#ffffff" emissive="#eeeeff" emissiveIntensity={2.5} />
        </mesh>
      ))}
      {/* Taillights */}
      <mesh position={[-1.12, 0.16, 0]}>
        <boxGeometry args={[0.038, 0.055, 0.74]} />
        <meshStandardMaterial color="#ff1a00" emissive="#ff1a00" emissiveIntensity={2.5} />
      </mesh>

      <pointLight position={[0, -0.2, 0]} color={orange} intensity={1.3} distance={2.8} />

      <Wheel pos={[0.78, -0.1, 0.64]} caliper="right" />
      <Wheel pos={[-0.78, -0.1, 0.64]} caliper="right" />
      <Wheel pos={[0.78, -0.1, -0.64]} caliper="left" />
      <Wheel pos={[-0.78, -0.1, -0.64]} caliper="left" />
    </group>
  );
}

export const CAR_COMPONENTS = [
  LamborghiniHuracan,
  FerrariSF90,
  McLaren720S,
  BugattiChiron,
];
