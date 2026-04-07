"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { SITE_URLS } from "@/components/constants";

// Deterministic pseudo-random based on seed (avoids hydration mismatch)
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// Round to 2 decimal places to ensure consistent SSR/client rendering
function round2(n: number) {
  return Math.round(n * 100) / 100;
}

// Pre-defined deterministic particle positions (rounded for hydration safety)
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  width: round2(seededRandom(i * 5) * 4 + 2),
  height: round2(seededRandom(i * 5 + 1) * 4 + 2),
  left: round2(seededRandom(i * 5 + 2) * 100),
  top: round2(seededRandom(i * 5 + 3) * 100),
  duration: round2(seededRandom(i * 5 + 4) * 6 + 4),
  delay: round2(seededRandom(i * 7) * 3),
}));

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const startFadeOut = () => {
      fadeTimerRef.current = setTimeout(() => {
        setIsFadingOut(true);
        removeTimerRef.current = setTimeout(() => {
          setIsVisible(false);
        }, 800);
      }, 600);
    };

    if (document.readyState === "complete") {
      startFadeOut();
    } else {
      window.addEventListener("load", startFadeOut);
    }

    return () => {
      window.removeEventListener("load", startFadeOut);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a192f] transition-opacity duration-700 ease-out ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="alert"
      aria-live="polite"
      aria-label="Carregando página"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#00A3FF]/20"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationName: "float-particle",
              animationDuration: `${p.duration}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Logo / Brand */}
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated ring */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#00A3FF]/30 animate-[spin_3s_linear_infinite]" />
          {/* Inner ring */}
          <div
            className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#00A3FF] border-r-[#00A3FF]/50 animate-[spin_1.5s_linear_infinite]"
          />
          {/* Center dot with glow */}
          <div className="w-4 h-4 rounded-full bg-[#00A3FF] shadow-[0_0_20px_rgba(0,163,255,0.6),0_0_40px_rgba(0,163,255,0.3)] animate-[pulse-glow_2s_ease-in-out_infinite]" />
        </div>

        {/* Brand */}
        <div className="flex flex-col items-center">
          {/* Logo image */}
          <Image
            src={SITE_URLS.logo}
            alt="Connect"
            width={280}
            height={95}
            className="h-12 w-auto"
            priority
          />
          <p className="mt-2 text-sm text-[#8A8A8A] tracking-widest uppercase text-center">
            Marketing para seu negócio
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-0.5 bg-[#1a2538] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00A3FF] to-[#0066FF] rounded-full animate-[loading-progress_1.8s_ease-in-out_infinite]"
          />
        </div>
      </div>
    </div>
  );
}
