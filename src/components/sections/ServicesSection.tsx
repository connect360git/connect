"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/components/constants";

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setHoveredIndex(hoveredIndex === index ? null : index);
  };

  return (
    <section
      id="servicos"
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
    >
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

      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#0066FF]/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#0088FF]/8 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-4 font-heading">Serviços</p>
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white mb-6 font-heading leading-tight">
            Tudo que o seu negócio precisa para <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">atrair mais clientes</span>
          </h2>
        </div>

        {/* Horizontal Accordion Cards - Desktop */}
        <div className="hidden lg:flex gap-3 h-[450px]">
          {SERVICES.map((service, index) => {
            const isHovered = hoveredIndex === index;
            const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <div
                key={index}
                className="relative rounded-2xl border border-[#2a3a50] overflow-hidden transition-all duration-500 ease-out cursor-pointer group"
                style={{
                  flex: isHovered ? '2.5 1 0' : isOtherHovered ? '0.6 1 0' : '1 1 0',
                  minWidth: isOtherHovered ? '80px' : '0',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={service.imageDesktop || service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                  style={{
                    filter: 'brightness(1.1)',
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                  }}
                />

                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isHovered
                      ? 'linear-gradient(to top, rgba(10, 22, 40, 0.95) 0%, rgba(10, 22, 40, 0.7) 50%, rgba(10, 22, 40, 0.4) 100%)'
                      : 'linear-gradient(to top, rgba(10, 22, 40, 0.9) 0%, rgba(10, 22, 40, 0.5) 50%, transparent 100%)',
                  }}
                />

                <div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00A3FF] to-[#00D4FF] transition-opacity duration-300"
                  style={{ opacity: isHovered ? 1 : 0 }}
                />

                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <div
                    className="mb-3 transition-all duration-500"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
                    }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A3FF] to-[#0066FF] flex items-center justify-center shadow-lg shadow-[#00A3FF]/20">
                      <service.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3
                    className="font-bold text-white font-heading transition-all duration-300 mb-2"
                    style={{ fontSize: isHovered ? '1.5rem' : '1.1rem' }}
                  >
                    {service.title}
                  </h3>

                  <div
                    className="transition-all duration-500 overflow-hidden"
                    style={{
                      maxHeight: isHovered ? '200px' : '0',
                      opacity: isHovered ? 1 : 0,
                    }}
                  >
                    <p className="text-[#C0C0C0] text-sm leading-relaxed font-body mb-4">
                      {service.description}
                    </p>

                    <a
                      href="#contato"
                      className="inline-flex items-center gap-2 text-[#00A3FF] text-sm font-semibold font-heading hover:text-[#00D4FF] transition-colors group/link"
                    >
                      Saiba mais
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>

                  <div
                    className="absolute top-4 right-4 text-4xl font-black text-white/5 font-heading transition-opacity duration-300"
                    style={{ opacity: isHovered ? 0 : 1 }}
                  >
                    0{index + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet - Vertical Accordion */}
        <div className="lg:hidden flex flex-col gap-2">
          {SERVICES.map((service, index) => {
            const isExpanded = hoveredIndex === index;

            return (
              <div
                key={index}
                className="relative rounded-xl border border-[#2a3a50] overflow-hidden transition-all duration-500 ease-out cursor-pointer bg-[#151d2e]"
                style={{
                  height: isExpanded ? 'auto' : '80px',
                  minHeight: isExpanded ? '220px' : '80px',
                }}
                onClick={() => handleCardClick(index)}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                  style={{
                    filter: 'brightness(1.3)',
                    transform: isExpanded ? 'scale(1.05)' : 'scale(1)',
                    opacity: isExpanded ? 0.6 : 0.5,
                  }}
                />

                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isExpanded
                      ? 'linear-gradient(to bottom, rgba(10, 22, 40, 0.4) 0%, rgba(10, 22, 40, 0.85) 100%)'
                      : 'linear-gradient(to right, rgba(10, 22, 40, 0.5) 0%, rgba(10, 22, 40, 0.3) 100%)',
                  }}
                />

                <div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00A3FF] to-[#00D4FF] transition-opacity duration-300"
                  style={{ opacity: isExpanded ? 1 : 0 }}
                />

                <div className="relative p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                        style={{
                          background: isExpanded
                            ? 'linear-gradient(to bottom right, #00A3FF, #0066FF)'
                            : 'rgba(0, 163, 255, 0.1)',
                          boxShadow: isExpanded ? '0 4px 15px rgba(0, 163, 255, 0.3)' : 'none',
                        }}
                      >
                        <service.icon
                          className="w-5 h-5 transition-colors duration-300"
                          style={{ color: isExpanded ? '#ffffff' : '#00A3FF' }}
                          strokeWidth={1.5}
                        />
                      </div>

                      <h3 className="text-base font-bold text-white font-heading">
                        {service.title}
                      </h3>
                    </div>

                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isExpanded ? 'rgba(0, 163, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: isExpanded ? '#00A3FF' : 'rgba(255,255,255,0.5)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <div
                    className="transition-all duration-500 overflow-hidden"
                    style={{
                      maxHeight: isExpanded ? '200px' : '0',
                      opacity: isExpanded ? 1 : 0,
                      marginTop: isExpanded ? '16px' : '0',
                    }}
                  >
                    <p className="text-[#C0C0C0] text-sm leading-relaxed font-body mb-4">
                      {service.description}
                    </p>

                    <a
                      href="#contato"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00A3FF] text-white text-sm font-semibold font-heading hover:bg-[#0066FF] transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Saiba mais
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  <div
                    className="absolute top-3 right-12 text-2xl font-black text-white/5 font-heading transition-opacity duration-300"
                    style={{ opacity: isExpanded ? 0 : 0.5 }}
                  >
                    0{index + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
