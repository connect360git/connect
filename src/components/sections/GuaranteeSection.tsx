"use client";

import { ShieldCheck } from "lucide-react";

export function GuaranteeSection() {
  return (
    <section className="bg-[#0c1222] py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c1222] via-[#0a1830] to-[#082840]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.12] grid-pattern-bg" />

      {/* Glow orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#00A3FF]/25 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#0066FF]/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00A3FF]/15 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative hover:scale-[1.01] transition-transform duration-500 ease-out">
          <div
            className="group/card relative bg-gradient-to-br from-[#151d2e] to-[#111827] border border-[#2a3a50] rounded-3xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-[#00A3FF]/30 hover:shadow-[0_0_60px_rgba(0,163,255,0.1)]"
          >
            {/* Shimmer sweep effect - slides from left to right on hover */}
            <div
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-700 ease-in-out"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(0,163,255,0.08) 45%, rgba(0,212,255,0.12) 50%, rgba(0,163,255,0.08) 55%, transparent 60%)",
              }}
            />

            {/* Second pass - delayed shimmer for continuous feel */}
            <div
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-[900ms] ease-in-out"
              style={{
                background:
                  "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.03) 48%, rgba(0,163,255,0.06) 52%, transparent 65%)",
                transitionDelay: "200ms",
              }}
            />

            {/* Corner glow accents */}
            <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-[#00A3FF]/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-[#0066FF]/10 blur-[80px] pointer-events-none" />

            {/* Top gradient line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#00A3FF] to-transparent" />

            <div className="relative flex flex-col items-center gap-6">
              {/* Icon */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#00A3FF]/20 to-[#0066FF]/10 border border-[#00A3FF]/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,163,255,0.15)] group-hover/card:shadow-[0_0_40px_rgba(0,163,255,0.25)] transition-shadow duration-500">
                <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-[#00A3FF]" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-heading leading-tight">
                Garantia de Satisfação
              </h2>

              {/* Divider */}
              <div className="w-16 h-[2px] bg-gradient-to-r from-[#00A3FF] to-[#0066FF] rounded-full" />

              {/* Text */}
              <p className="text-base sm:text-lg text-[#D0D0D0] max-w-2xl leading-relaxed font-body">
                Se você não ver resultados nos primeiros{" "}
                <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent font-semibold">30 dias</span>, fazemos
                um reajuste completo da estratégia{" "}
                <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent font-semibold">sem custo adicional</span>.
                Sua confiança é nossa prioridade.
              </p>

              {/* Badge */}
              <div className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00A3FF]/10 border border-[#00A3FF]/25 group-hover/card:bg-[#00A3FF]/15 group-hover/card:border-[#00A3FF]/40 transition-all duration-500">
                <ShieldCheck className="w-4 h-4 text-[#00A3FF]" />
                <span className="text-sm font-semibold text-[#00A3FF] font-heading tracking-wide">
                  100% de compromisso com você
                </span>
              </div>
            </div>

            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#00A3FF]/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
