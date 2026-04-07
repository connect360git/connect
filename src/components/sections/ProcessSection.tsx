"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, SITE_URLS } from "@/components/constants";

export function ProcessSection() {
  const [rotation, setRotation] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const lastXRef = useRef(0);
  const autoRotateInterval = useRef<NodeJS.Timeout | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!isHovering && !isDragging) {
      autoRotateInterval.current = setInterval(() => {
        setRotation(prev => prev - 1.0);
      }, 30);
    }
    return () => {
      if (autoRotateInterval.current) {
        clearInterval(autoRotateInterval.current);
      }
    };
  }, [isHovering, isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastXRef.current;
    setRotation(prev => prev + deltaX * 0.15);
    lastXRef.current = e.clientX;
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [handleMouseMove, handleMouseUp]);

  // Sync cursor styles with drag state
  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
    }
  }, [isDragging]);

  return (
    <section
      id="como-funciona"
      className="py-16 sm:py-20 lg:py-28 relative parallax-bg"
      style={{
        backgroundImage: `url('${SITE_URLS.bgCiano}')`,
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#0a192f]/90 -z-[1]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-4 font-heading">Como Funciona</p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 font-heading leading-tight">
            Do diagnóstico ao crescimento real. <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">Sem enrolação</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#D0D0D0] max-w-2xl mx-auto font-body leading-relaxed">
            Com a Connect, o processo é 100% transparente, prático e focado em resultados que realmente escalam o seu negócio.
          </p>
        </div>

        <style>{`
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(0,163,255,0.4), 0 0 40px rgba(0,163,255,0.2); }
            50% { box-shadow: 0 0 30px rgba(0,163,255,0.6), 0 0 60px rgba(0,163,255,0.3); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fillLine {
            from { height: 0%; }
            to { height: 100%; }
          }
          @keyframes glowPulse {
            0%, 100% { box-shadow: 0 0 10px rgba(0,163,255,0.5), 0 0 20px rgba(0,163,255,0.3); }
            50% { box-shadow: 0 0 20px rgba(0,163,255,0.8), 0 0 40px rgba(0,163,255,0.5); }
          }
          @keyframes dotPulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.8; }
          }
          .process-card {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
          }
          .process-card:nth-child(1) { animation-delay: 0.1s; }
          .process-card:nth-child(2) { animation-delay: 0.2s; }
          .process-card:nth-child(3) { animation-delay: 0.3s; }
          .process-card:nth-child(4) { animation-delay: 0.4s; }
          .icon-glow { animation: pulseGlow 3s ease-in-out infinite; }
          .timeline-dot { animation: dotPulse 2s ease-in-out infinite; }
          .timeline-dot-glow { animation: glowPulse 2s ease-in-out infinite; }
          .carousel-card { transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease; }
          .carousel-container { transition: transform 0.1s linear; }
          .center-glow { animation: centerGlow 3s ease-in-out infinite; }
          @keyframes centerGlow {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.1); }
          }
        `}</style>

        {/* Desktop 3D Carousel */}
        <div className="hidden lg:block">
          <div
            className="relative h-[500px] w-full cursor-grab"
            style={{ perspective: '1200px' }}
            onMouseDown={handleMouseDown}
          >
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full center-glow"
              style={{
                background: 'radial-gradient(circle, rgba(0,163,255,0.4) 0%, rgba(0,163,255,0.1) 40%, transparent 70%)',
                boxShadow: '0 0 60px 20px rgba(0,163,255,0.2)',
              }}
            />

            <div
              className="carousel-container absolute left-1/2 top-1/2"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translate(-50%, -50%) rotateY(${rotation}deg)`,
              }}
            >
              {PROCESS_STEPS.map((step, index) => {
                const angle = (index * 90);
                const radius = 200;

                return (
                  <div
                    key={index}
                    className="carousel-card absolute w-72"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                      left: '-144px',
                      top: '-160px',
                    }}
                  >
                    <div
                      className="relative bg-gradient-to-b from-[#151d2e] to-[#111827] rounded-2xl p-6 h-80 border border-[#2a3a50]/50 hover:border-[#00A3FF]/50 transition-all duration-500 overflow-hidden"
                      style={{
                        transformStyle: 'preserve-3d',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.4), 0 0 30px rgba(0,163,255,0.1)',
                      }}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      <div className="absolute -top-4 -right-2 text-[120px] font-black text-white/[0.03] leading-none pointer-events-none select-none font-heading">
                        {step.number}
                      </div>

                      <div className="relative mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00A3FF] to-[#0066FF] flex items-center justify-center icon-glow">
                          <step.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full border border-[#00A3FF]/30 font-heading">
                          PASSO {step.number}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 font-heading">{step.title}</h3>

                      <p className="text-[#A0A0A0] leading-relaxed font-body text-sm">{step.description}</p>

                      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-[#00A3FF]/30 to-transparent" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#00A3FF]/50 via-[#00A3FF]/30 to-[#00A3FF]/10">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 rounded-full"
              style={{
                background: 'linear-gradient(to bottom, transparent, #00A3FF, transparent)',
                animation: 'fillLine 3s ease-in-out infinite alternate',
              }}
            />
          </div>

          <div className="space-y-6">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={index}
                className="process-card relative pl-16"
              >
                <div className="absolute left-0 top-6 flex flex-col items-center">
                  <div className="absolute w-12 h-12 rounded-full bg-[#00A3FF]/20 timeline-dot-glow" />
                  <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#00A3FF] to-[#0066FF] flex items-center justify-center timeline-dot z-10">
                    <step.icon className="h-5 w-5 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="w-8 h-[2px] bg-gradient-to-r from-[#00A3FF] to-transparent absolute left-12 top-1/2 -translate-y-1/2" />
                </div>

                <div className="relative bg-gradient-to-b from-[#151d2e]/90 to-[#111827]/90 backdrop-blur-sm rounded-2xl p-5 border border-[#2a3a50]/50 hover:border-[#00A3FF]/30 transition-all duration-300">
                  <div className="absolute -top-2 -right-1 text-[80px] font-black text-white/[0.03] leading-none pointer-events-none select-none font-heading">
                    {step.number}
                  </div>

                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full border border-[#00A3FF]/30 font-heading">
                      PASSO {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 font-heading">{step.title}</h3>

                  <p className="text-[#A0A0A0] leading-relaxed font-body text-sm">{step.description}</p>

                  <div className="absolute bottom-0 left-5 right-5 h-0.5 bg-gradient-to-r from-transparent via-[#00A3FF]/30 to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10 sm:mt-12 lg:mt-16">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#00A3FF] to-[#0066FF] text-white font-semibold font-heading hover:shadow-[0_0_30px_rgba(0,163,255,0.5)] transition-all duration-300 hover:scale-105"
          >
            Começar meu diagnóstico
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
