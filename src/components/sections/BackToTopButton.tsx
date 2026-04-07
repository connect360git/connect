"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hasCheckedInitial = useRef(false);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;

    setProgress(scrollPercent);
    setIsVisible(scrollTop > 200);
    hasCheckedInitial.current = true;
  }, []);

  useEffect(() => {
    if (!hasCheckedInitial.current) {
      requestAnimationFrame(handleScroll);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SVG circle math
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed bottom-8 left-8 z-[9997] flex items-center justify-center w-[68px] h-[68px] rounded-full bg-[#0a192f] text-[#00A3FF] cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A3FF] touch-target ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      } ${isHovered ? "scale-110 shadow-[0_4px_20px_rgba(0,163,255,0.35)]" : "shadow-[0_2px_12px_rgba(0,0,0,0.4)]"}`}
      aria-label={`Voltar ao topo da página - ${progress}% lido`}
      title="Voltar ao topo"
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90"
        viewBox="0 0 68 68"
        fill="none"
      >
        {/* Background track circle */}
        <circle
          cx="34"
          cy="34"
          r={radius}
          stroke="rgba(0, 163, 255, 0.1)"
          strokeWidth="3"
          fill="none"
        />
        {/* Progress ring */}
        <circle
          cx="34"
          cy="34"
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-200 ease-out"
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A3FF" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Content: Arrow + Percentage */}
      <div className="relative flex flex-col items-center justify-center gap-0.5">
        <ArrowUp
          className="w-3.5 h-3.5 transition-transform duration-300"
          style={{
            transform: isHovered ? "translateY(-1px)" : "translateY(0)",
          }}
        />
        <span
          className="text-[11px] font-semibold leading-none tracking-tight font-heading"
        >
          {progress}%
        </span>
      </div>
    </button>
  );
}
