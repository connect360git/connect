"use client";

import { Globe, ArrowRight } from "lucide-react";
import { TypewriterText } from "./TypewriterText";

const HERO_PHRASES = [
  "Estratégias validadas que transformam visitantes em clientes reais.",
  "Posicionamento digital que coloca sua marca à frente da concorrência.",
  "Investimento que entrega resultado claro e comprovado.",
  "Conexões reais que geram fidelidade para o seu negócio.",
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-20 overflow-hidden"
    >
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 text-center z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#151d2e]/60 border border-[#2a3a50]/50 mb-6 sm:mb-8 backdrop-blur-sm"
            style={{ animation: 'fadeInScale 0.8s ease-out forwards', opacity: 0 }}
          >
            <Globe className="h-4 w-4 text-[#00A3FF]" />
            <span className="text-sm text-[#C0C0C0] font-body">
              Brasil • EUA • Irlanda • Portugal • Austrália
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6 font-heading"
            style={{ animation: 'fadeInScale 0.8s ease-out 0.2s forwards', opacity: 0 }}
          >
            Performance e posicionamento que levam sua empresa ao{" "}
            <span
              className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent"
              style={{ animation: 'shimmer 3s ease-in-out infinite' }}
            >
              próximo nível
            </span>
            .
          </h1>

          {/* Subheadline */}
          <div
            className="text-base sm:text-lg lg:text-xl text-[#D0D0D0] max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-16 leading-relaxed font-body min-h-[3.5rem]"
            style={{ animation: 'fadeInScale 0.8s ease-out 0.4s forwards', opacity: 0 }}
          >
            <TypewriterText
              phrases={HERO_PHRASES}
              typingSpeed={45}
              deletingSpeed={25}
              pauseDuration={3000}
              className="text-[#D0D0D0] font-body"
            />
          </div>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8"
            style={{ animation: 'fadeInScale 0.8s ease-out 0.6s forwards', opacity: 0 }}
          >
            <a
              href="#contato"
              className="hero-cta-btn focus:outline-none relative overflow-hidden cursor-pointer px-6 sm:px-8 py-3 sm:py-4 h-auto w-fit text-base sm:text-lg text-black border-none rounded-full inline-flex items-center gap-2 group"
              style={{
                backgroundColor: "#00A3FF",
                boxShadow: "#00A3FF 0px 0px 2px 1px, 0 0 0 0 rgba(0, 163, 255, 0)",
                fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
                fontWeight: 600,
                lineHeight: 1.2,
                textDecoration: "none",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 163, 255, 0.5), 0 0 60px rgba(0, 163, 255, 0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "#00A3FF 0px 0px 2px 1px, 0 0 0 0 rgba(0, 163, 255, 0)";
              }}
            >
              {/* Shimmer sweep on hover */}
              <div className="hero-cta-shimmer absolute inset-0 pointer-events-none" />

              {/* Glow overlay on hover */}
              <div className="hero-cta-glow absolute inset-0 rounded-full pointer-events-none" />

              <span className="relative z-10 flex items-center gap-2">
                Quero um diagnóstico gratuito
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </a>
          </div>

          {/* Social Proof */}
          <p
            className="text-[#8A8A8A] text-sm font-body"
            style={{ animation: 'fadeInScale 0.8s ease-out 0.8s forwards', opacity: 0 }}
          >
            Já ajudamos mais de <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent font-semibold">150</span> empresas a transformar seus negócios com a Connect.
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; background-size: 200% 200%; }
          50% { background-position: 100% 50%; background-size: 200% 200%; }
        }

        /* Hero CTA button effects */
        .hero-cta-shimmer {
          background: linear-gradient(
            105deg,
            transparent 40%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 60%
          );
          background-size: 250% 100%;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .hero-cta-btn:hover .hero-cta-shimmer {
          opacity: 1;
          animation: ctaShimmerSweep 0.8s ease-in-out;
        }
        @keyframes ctaShimmerSweep {
          0% { background-position: 150% 0; }
          100% { background-position: -50% 0; }
        }

        .hero-cta-glow {
          background: radial-gradient(
            ellipse at 50% 50%,
            rgba(255, 255, 255, 0.15) 0%,
            transparent 70%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .hero-cta-btn:hover .hero-cta-glow {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
