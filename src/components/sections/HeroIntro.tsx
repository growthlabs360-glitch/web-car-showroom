"use client";

import { useEffect, useRef } from "react";
import { HeroScrub } from "@/components/ui/hero-scrub";
import { ChevronDown } from "lucide-react";

export function HeroIntro() {
  return (
    <div className="relative">
      {/* Overlay intro text above hero */}
      <div
        className="absolute top-0 left-0 right-0 z-20 pointer-events-none"
        style={{ height: "100vh" }}
      >
        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ color: "rgba(200,169,110,0.5)" }}
          >
            Scroll
          </span>
          <ChevronDown size={16} style={{ color: "rgba(200,169,110,0.5)" }} />
        </div>
      </div>

      <HeroScrub
        frameCount={300}
        frameUrl={(i) =>
          `https://raw.githubusercontent.com/duthiljean/ferrari-hero-demo/main/${String(i + 1).padStart(4, "0")}.webp`
        }
        titleTop="Colección"
        titleBottom="Privada"
        accentHex="#080808"
      />
    </div>
  );
}
