"use client";

import { useRef, useState, useEffect } from "react";
import { DIFFERENTIALS } from "@/components/constants";

export function DifferentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !glowRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate(${x - 192}px, ${y - 192}px)`;
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (!isDesktop) return;
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    const pageCenterX = window.innerWidth / 2;
    const pageCenterY = window.innerHeight / 2;

    const maxRotation = 25;
    const rotateY = ((cardCenterX - pageCenterX) / pageCenterX) * -maxRotation;
    const rotateX = ((cardCenterY - pageCenterY) / pageCenterY) * maxRotation;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
  };

  const handleCardMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="bg-[#0c1222] py-16 sm:py-20 lg:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c1222] via-[#0a1830] to-[#082840]" />

      <div className="absolute inset-0 opacity-[0.1] grid-pattern-bg" />

      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#00A3FF]/25 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#0066FF]/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00A3FF]/15 rounded-full blur-[150px]" />

      <div
        ref={glowRef}
        className="cursor-glow-effect pointer-events-none absolute w-96 h-96 rounded-full transition-transform duration-75 ease-out"
        style={{
          background: "radial-gradient(circle, rgba(0,163,255,0.25) 0%, rgba(0,163,255,0.1) 40%, transparent 70%)",
          transform: "translate(-192px, -192px)",
          zIndex: 1,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ zIndex: 2 }}>
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-4 font-heading">Diferenciais</p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 font-heading leading-tight">
            A Connect não é mais uma agência. É a sua <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">parceira de crescimento</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {DIFFERENTIALS.map((diff, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              tabIndex={0}
              onMouseMove={(e) => handleCardMouseMove(e, index)}
              onMouseLeave={() => handleCardMouseLeave(index)}
              className="touch-card group relative bg-gradient-to-b from-[#151d2e] to-[#0c1222] border border-[#2a3a50] rounded-xl p-5 sm:p-6 lg:p-8 hover:border-[#00A3FF] hover:shadow-[0_0_60px_rgba(0,163,255,0.4)] transition-all duration-300 overflow-hidden"
              style={{
                transformStyle: isDesktop ? "preserve-3d" : "flat",
                transition: "transform 0.3s ease-out, border-color 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <div className="relative flex items-start gap-4" style={{ transform: isDesktop ? "translateZ(20px)" : "none" }}>
                <div className="w-12 h-12 rounded-lg bg-[#00A3FF] flex items-center justify-center flex-shrink-0">
                  <diff.icon className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2 font-heading group-hover:text-[#00A3FF] transition-colors">{diff.title}</h3>
                  <p className="text-[#D0D0D0] leading-relaxed font-body">{diff.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
