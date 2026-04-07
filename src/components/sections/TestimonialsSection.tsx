"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/components/constants";

export function TestimonialsSection() {
  const column1 = TESTIMONIALS.slice(0, 3);
  const column2 = TESTIMONIALS.slice(3, 6);
  const column3 = TESTIMONIALS.slice(6, 9);

  return (
    <section className="py-16 sm:py-20 lg:py-28 overflow-hidden relative">
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #0a1628 0%, #0c1a30 30%, #0e1e38 50%, #0c1a30 70%, #081420 100%)`
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 120% 100% at 50% 0%, rgba(0, 80, 180, 0.12) 0%, rgba(0, 60, 140, 0.08) 30%, transparent 60%)`
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, transparent 30%, rgba(8, 16, 32, 0.4) 50%, rgba(6, 12, 28, 0.6) 70%, rgba(4, 10, 24, 0.8) 100%)`
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <span className="text-sm font-medium text-[#00A3FF] font-heading">Depoimentos</span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight text-white font-heading">
            Quem trabalha com a Connect, <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">recomenda</span>.
          </h2>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 border-white/10 bg-white/5">
            <span className="inline-flex items-center -space-x-2">
              {TESTIMONIALS.slice(0, 4).map((t, i) => (
                <img
                  key={i}
                  className="h-6 w-6 rounded-full ring-2 object-cover ring-[#0c1222]"
                  src={t.avatar}
                  alt={t.name}
                />
              ))}
            </span>
            <span className="ml-2 inline-flex items-center gap-1 text-sm text-neutral-300 font-body">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="ml-1">5.0/5 • 150+ reviews</span>
            </span>
          </div>
        </div>

        <style>{`
          @keyframes scrollUp {
            0% { transform: translateY(0); }
            100% { transform: translateY(-33.33%); }
          }
          @keyframes scrollDown {
            0% { transform: translateY(-33.33%); }
            100% { transform: translateY(0); }
          }
          [data-scroll-column="1"] { animation: scrollUp 15s linear infinite; }
          [data-scroll-column="2"] { animation: scrollDown 15s linear infinite; }
          [data-scroll-column="3"] { animation: scrollUp 15s linear infinite; }
        `}</style>

        <div
          className="grid grid-cols-1 overflow-hidden md:grid-cols-3 gap-x-6 gap-y-6"
          style={{
            maxHeight: '700px',
            maskImage: 'linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 5%, black 95%, transparent 100%)'
          }}
        >
          <div className="overflow-hidden">
            <div data-scroll-column="1" className="space-y-6">
              {[...column1, ...column1].map((testimonial, index) => (
                <article
                  key={index}
                  tabIndex={0}
                  className="touch-card rounded-2xl border p-5 sm:p-6 border-white/10 bg-[#151d2e]/90 hover:border-[#00A3FF]/30 transition-colors"
                >
                  <blockquote className="text-sm sm:text-base text-neutral-100 font-body">
                    <span className="inline-flex items-start gap-2">
                      <Quote className="w-4 h-4 text-[#00A3FF]/50 flex-shrink-0 mt-1" />
                      <span>{testimonial.text}</span>
                    </span>
                  </blockquote>
                  <div className="mt-5 flex items-center gap-3">
                    <img
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <div>
                      <div className="text-sm font-medium text-white font-heading">{testimonial.name}</div>
                      <div className="text-xs text-neutral-400 font-body">{testimonial.role} • {testimonial.company}</div>
                      <div className="text-xs text-[#00A3FF] font-body">{testimonial.location}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div data-scroll-column="2" className="space-y-6">
              {[...column2, ...column2].map((testimonial, index) => (
                <article
                  key={index}
                  tabIndex={0}
                  className="touch-card rounded-2xl border p-5 sm:p-6 border-white/10 bg-[#151d2e]/90 hover:border-[#00A3FF]/30 transition-colors"
                >
                  <blockquote className="text-sm sm:text-base text-neutral-100 font-body">
                    <span className="inline-flex items-start gap-2">
                      <Quote className="w-4 h-4 text-[#00A3FF]/50 flex-shrink-0 mt-1" />
                      <span>{testimonial.text}</span>
                    </span>
                  </blockquote>
                  <div className="mt-5 flex items-center gap-3">
                    <img
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <div>
                      <div className="text-sm font-medium text-white font-heading">{testimonial.name}</div>
                      <div className="text-xs text-neutral-400 font-body">{testimonial.role} • {testimonial.company}</div>
                      <div className="text-xs text-[#00A3FF] font-body">{testimonial.location}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div data-scroll-column="3" className="space-y-6">
              {[...column3, ...column3].map((testimonial, index) => (
                <article
                  key={index}
                  tabIndex={0}
                  className="touch-card rounded-2xl border p-5 sm:p-6 border-white/10 bg-[#151d2e]/90 hover:border-[#00A3FF]/30 transition-colors"
                >
                  <blockquote className="text-sm sm:text-base text-neutral-100 font-body">
                    <span className="inline-flex items-start gap-2">
                      <Quote className="w-4 h-4 text-[#00A3FF]/50 flex-shrink-0 mt-1" />
                      <span>{testimonial.text}</span>
                    </span>
                  </blockquote>
                  <div className="mt-5 flex items-center gap-3">
                    <img
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <div>
                      <div className="text-sm font-medium text-white font-heading">{testimonial.name}</div>
                      <div className="text-xs text-neutral-400 font-body">{testimonial.role} • {testimonial.company}</div>
                      <div className="text-xs text-[#00A3FF] font-body">{testimonial.location}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
