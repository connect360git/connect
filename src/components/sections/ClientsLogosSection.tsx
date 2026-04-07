"use client";

import { useState, useEffect, useRef } from "react";
import { CLIENT_LOGOS } from "@/components/constants";

export function ClientsLogosSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [centerIndices, setCenterIndices] = useState<Set<number>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setMounted(true);
    });
  }, []);

  useEffect(() => {
    const updateCenterIndices = () => {
      if (!carouselRef.current || !viewportRef.current) return;

      const viewport = viewportRef.current;
      const viewportRect = viewport.getBoundingClientRect();
      const viewportCenter = viewportRect.left + viewportRect.width / 2;

      const items = carouselRef.current.querySelectorAll('.logo-item');
      const distances: { index: number; distance: number }[] = [];

      items.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.left + itemRect.width / 2;
        const distance = Math.abs(viewportCenter - itemCenter);
        distances.push({ index, distance });
      });

      distances.sort((a, b) => a.distance - b.distance);
      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 1 : 3;
      const newCenterIndices = new Set(distances.slice(0, count).map(d => d.index));

      setCenterIndices(prev => {
        if (prev.size !== newCenterIndices.size || [...prev].some(i => !newCenterIndices.has(i))) {
          return newCenterIndices;
        }
        return prev;
      });
    };

    let animationId: number;
    const isVisible = () => {
      if (!viewportRef.current) return false;
      const rect = viewportRef.current.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const animate = () => {
      if (isVisible()) {
        updateCenterIndices();
      }
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="py-8 sm:py-12 lg:py-16 overflow-hidden relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-[#8A8A8A] text-sm font-medium tracking-wide uppercase font-heading">
            Empresas que confiam na Connect
          </p>
        </div>
      </div>

      <style>{`
        @keyframes scrollLogos {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .logos-carousel {
          animation: scrollLogos 18s linear infinite;
        }
        .logo-item {
          transition: filter 0.3s ease, opacity 0.3s ease;
        }
      `}</style>

      <div ref={viewportRef} className="relative overflow-hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={carouselRef} className="logos-carousel flex gap-6 sm:gap-8 items-center whitespace-nowrap w-max">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, index) => {
            const isCenter = centerIndices.has(index);
            return (
              <div
                key={index}
                className="logo-item flex-shrink-0 px-3 sm:px-6 py-3 sm:py-4 rounded-xl bg-[#151d2e]/50 border border-[#2a3a50]/50"
                style={{
                  filter: isCenter ? 'grayscale(0)' : 'grayscale(1)',
                  opacity: isCenter ? 1 : 0.7,
                }}
              >
                <img
                  src={logo}
                  alt={`Cliente ${index + 1}`}
                  className="h-10 sm:h-12 w-auto object-contain max-w-[120px] sm:max-w-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
