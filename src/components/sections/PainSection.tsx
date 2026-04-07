"use client";

import { PAINS, SITE_URLS } from "@/components/constants";

export function PainSection() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-28 relative parallax-bg"
      style={{
        backgroundImage: `url('${SITE_URLS.bgCiano}')`,
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#0a192f]/90 -z-[1]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 font-heading leading-tight">
            Você trabalha duro, mas seu negócio ainda não tem o destaque que merece?
          </h2>

          <p className="text-base sm:text-lg text-[#D0D0D0] mb-8 sm:mb-10 font-body leading-relaxed">
            Muitos empreendedores chegam até nós com a mesma história:
          </p>

          <div className="grid gap-3 sm:gap-4 mb-8 sm:mb-10">
            {PAINS.map((pain, index) => (
              <div
                key={index}
                tabIndex={0}
                className="touch-card group flex items-center gap-4 bg-[#151d2e]/80 border border-[#2a3a50] rounded-xl px-5 sm:px-6 py-4 sm:py-5 hover:border-[#00A3FF]/60 hover:shadow-[0_0_30px_rgba(0,163,255,0.2)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1a2538] flex items-center justify-center flex-shrink-0 border border-[#2a3a50]">
                  <span className="text-[#00A3FF] text-sm font-bold font-heading">{index + 1}</span>
                </div>
                <span className="text-[#E5E5E5] text-left text-sm sm:text-base font-body leading-relaxed">{pain}</span>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg text-white mb-4 sm:mb-6 font-medium font-heading">
            Se você se identificou com pelo menos um desses pontos, <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">você está no lugar certo</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
