"use client";

import { useState, useEffect, useCallback } from "react";
import { X, CalendarCheck, ArrowRight } from "lucide-react";

export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 400);
  }, []);

  const handleCTA = useCallback(() => {
    const contactSection = document.getElementById("contato");
    if (contactSection) {
      handleClose();
      setTimeout(() => {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  }, [handleClose]);

  useEffect(() => {
    const hasShown = sessionStorage.getItem("exit-intent-shown");
    if (hasShown) return;

    // Exit intent: detect mouse leaving viewport from top
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        sessionStorage.setItem("exit-intent-shown", "true");
        setIsOpen(true);
        // Small delay for the overlay to render before triggering animation
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsVisible(true);
          });
        });
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, handleClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-400 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Card */}
      <div
        className={`relative max-w-lg w-full transition-all duration-500 ease-out ${
          isVisible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-8"
        }`}
      >
        {/* Decorative glow behind card */}
        <div className="absolute -inset-4 bg-[#00A3FF]/15 rounded-[2rem] blur-[60px] pointer-events-none" />

        <div className="relative bg-gradient-to-br from-[#151d2e] via-[#111827] to-[#0c1222] border border-[#2a3a50] rounded-3xl overflow-hidden shadow-2xl">
          {/* Top accent line */}
          <div className="h-[3px] bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF]" />

          {/* Shimmer sweep effect */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div
              className="absolute inset-0 -translate-x-full animate-[shine-overlay_3s_ease-in-out_infinite]"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(0,163,255,0.06) 45%, rgba(0,212,255,0.08) 50%, rgba(0,163,255,0.06) 55%, transparent 60%)",
              }}
            />
          </div>

          {/* Corner glow accents */}
          <div className="absolute -top-16 -left-16 w-32 h-32 rounded-full bg-[#00A3FF]/10 blur-[60px] pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full bg-[#0066FF]/10 blur-[60px] pointer-events-none" />

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-[#8A8A8A] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content */}
          <div className="relative p-7 sm:p-10 flex flex-col items-center text-center gap-5">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00A3FF]/20 to-[#0066FF]/10 border border-[#00A3FF]/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,163,255,0.15)]">
              <CalendarCheck className="w-8 h-8 text-[#00A3FF]" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h2
              id="exit-intent-title"
              className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white leading-snug"
            >
              Perdendo clientes para a{" "}
              <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">
                concorrência
              </span>
              ?
            </h2>

            {/* Description */}
            <p className="text-base text-[#D0D0D0] leading-relaxed max-w-md">
              Não espere mais. Agende uma{" "}
              <span className="text-white font-semibold">consultoria gratuita de 30 minutos</span>{" "}
              e descubra como vamos te ajudar a alcançar novos clientes.
            </p>

            {/* CTA Button */}
            <button
              onClick={handleCTA}
              className="w-full inline-flex items-center justify-center gap-2.5 text-sm font-semibold text-white tracking-tight bg-gradient-to-tr from-[#00A3FF] to-[#0066FF] border-2 rounded-full py-4 px-6 shadow-[0_10px_40px_-10px_rgba(0,163,255,0.6)] hover:shadow-[0_15px_50px_-10px_rgba(0,163,255,0.8)] transition-all duration-300 hover:scale-[1.03] group relative overflow-hidden"
              style={{ borderColor: "rgba(255, 255, 255, 0.3)" }}
            >
              <span className="absolute w-[100px] h-full bg-gradient-to-r from-transparent via-white/80 to-transparent top-0 -left-[100px] opacity-60 pointer-events-none group-hover:animate-[shine_1.5s_ease-out_infinite]" />
              <CalendarCheck className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              Agendar consultoria grátis
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {/* Trust indicator */}
            <p className="text-xs text-[#8A8A8A] flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-[#00A3FF]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Sem compromisso • 100% gratuito
            </p>
          </div>
        </div>
      </div>

      {/* Inline keyframes */}
      <style>{`
        @keyframes shine-overlay {
          0% { transform: translateX(-100%); }
          40% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes shine {
          0% { left: -100px; }
          60% { left: 100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}
