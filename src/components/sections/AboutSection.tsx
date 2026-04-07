"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_URLS } from "@/components/constants";

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollDistance = rect.height - windowHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollDistance));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getVisibility = (threshold: number) => {
    return scrollProgress >= threshold ? 1 : 0;
  };

  const getTransform = (threshold: number) => {
    const visible = scrollProgress >= threshold;
    return visible ? 'translateY(0)' : 'translateY(60px)';
  };

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <section id="quem-somos" className="h-full flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, #0a1628 0%, #0c1a30 20%, #0e1e38 40%, #0c1a30 60%, #081420 80%, #0a1628 100%)`
            }}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 120% 100% at 50% 0%, rgba(0, 80, 180, 0.15) 0%, rgba(0, 60, 140, 0.1) 30%, transparent 60%)`
            }}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, transparent 30%, rgba(8, 16, 32, 0.5) 50%, rgba(6, 12, 28, 0.7) 70%, rgba(4, 10, 24, 0.9) 85%, rgba(2, 8, 20, 0.98) 100%)`
            }}
          />

          <div className="absolute inset-0 transition-all duration-500">
            <img
              src={SITE_URLS.teamPhoto}
              alt="Equipe Connect"
              className="w-full h-full object-cover md:object-center object-[25%_center]"
              style={{
                transform: `scale(1.1) translateY(${scrollProgress * 5}%)`,
                filter: `blur(${scrollProgress * 20}px) brightness(${1.3 - scrollProgress * 0.5})`,
                opacity: 0.6 - scrollProgress * 0.45,
              }}
            />
          </div>

          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 163, 255, 0.15) 0%, transparent 70%)',
              opacity: 1 - scrollProgress * 0.8,
            }}
          />

          <div
            className="absolute inset-0 bg-[#0a1628] transition-opacity duration-500"
            style={{ opacity: scrollProgress * 0.7 }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1222] via-transparent to-[#0c1222]/50" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl mx-auto text-center">
              <p
                className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-3 sm:mb-4 font-heading transition-all duration-700"
                style={{ opacity: getVisibility(0.05), transform: getTransform(0.05) }}
              >
                Quem Somos
              </p>

              <h2
                className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 font-heading transition-all duration-700"
                style={{ opacity: getVisibility(0.1), transform: getTransform(0.1) }}
              >
                Somos a Connect.
              </h2>

              <p
                className="text-base sm:text-lg text-[#C0C0C0] leading-relaxed font-body mb-5 sm:mb-6 transition-all duration-700"
                style={{ opacity: getVisibility(0.25), transform: getTransform(0.25) }}
              >
                Nascemos para resolver um problema real:
                empreendedores com grandes sonhos que trabalham com garra todos os dias…
                mas sentem que o negócio está travado e não entrega o resultado que merecem.
              </p>

              <p
                className="text-base sm:text-lg text-[#C0C0C0] leading-relaxed font-body mb-5 sm:mb-6 transition-all duration-700"
                style={{ opacity: getVisibility(0.45), transform: getTransform(0.45) }}
              >
                Unimos criatividade, análise de mercado e proximidade com o cliente para construir estratégias que realmente funcionam — seja para o pequeno negócio que está crescendo no Brasil, seja para o empreendedor brasileiro que está construindo algo novo do outro lado do mundo.
              </p>

              <p
                className="text-white font-semibold text-lg sm:text-xl font-heading mb-8 sm:mb-10 transition-all duration-700"
                style={{ opacity: getVisibility(0.65), transform: getTransform(0.65) }}
              >
                Aqui não vendemos pacotes.<br />
                <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">Construímos parcerias de verdade</span>.
              </p>

              <div
                className="transition-all duration-700"
                style={{ opacity: getVisibility(0.8), transform: getTransform(0.8) }}
              >
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-[#2a3a50] text-white hover:bg-[#00A3FF]/10 hover:border-[#00A3FF] hover:text-white font-heading transition-all duration-300"
                >
                  Fale com a nossa equipe
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </div>

              <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity duration-500"
                style={{
                  opacity: scrollProgress < 0.1 ? 1 : scrollProgress > 0.85 ? 1 - ((scrollProgress - 0.85) / 0.15) : 0,
                }}
              >
                <div className="flex flex-col items-center gap-2 text-[#00A3FF]/50">
                  <span className="text-xs uppercase tracking-widest font-heading">
                    {scrollProgress < 0.1 ? 'Role para descobrir' : 'Continue rolando'}
                  </span>
                  <div className="w-6 h-10 rounded-full border-2 border-[#00A3FF]/30 flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-[#00A3FF]/50 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
