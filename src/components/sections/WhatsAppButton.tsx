"use client";

import { SITE_URLS, WHATSAPP_ICON_PATH } from "@/components/constants";

export function WhatsAppButton() {
  return (
    <a
      href={SITE_URLS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group safe-area-bottom"
      aria-label="Contato via WhatsApp"
    >
      <div className="relative">
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle, rgba(37, 211, 102, 0.6) 0%, transparent 70%)',
            transform: 'scale(1.5)',
          }}
        />
        
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, rgba(37, 211, 102, 0.8), rgba(0, 230, 118, 0.6), rgba(37, 211, 102, 0.8))',
            animation: 'spinRing 3s linear infinite',
            padding: '3px',
          }}
        >
          <div className="w-full h-full rounded-full bg-[#0a1628]" />
        </div>
        
        <div 
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{
            background: `
              radial-gradient(ellipse 100% 100% at 30% 20%, 
                rgba(0, 230, 118, 1) 0%, 
                rgba(37, 211, 102, 1) 40%, 
                rgba(27, 157, 76, 1) 100%
              )
            `,
            boxShadow: `
              0 4px 15px rgba(37, 211, 102, 0.5),
              0 8px 30px rgba(37, 211, 102, 0.3),
              inset 0 2px 4px rgba(255, 255, 255, 0.3),
              inset 0 -2px 4px rgba(0, 0, 0, 0.2)
            `,
          }}
        >
          <div 
            className="absolute top-1 left-1 w-6 h-6 rounded-full opacity-40"
            style={{
              background: 'radial-gradient(ellipse 50% 50% at 30% 30%, rgba(255,255,255,0.8) 0%, transparent 70%)',
            }}
          />
          
          <svg className="relative w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d={WHATSAPP_ICON_PATH} />
          </svg>
        </div>
        
        <div 
          className="absolute inset-0 rounded-full border-2 border-[#25D366] opacity-0 group-hover:animate-ping"
          style={{ animationDuration: '1.5s' }}
        />
      </div>
      
      <div 
        className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none"
      >
        <div 
          className="relative px-4 py-2 rounded-xl text-sm font-medium text-white whitespace-nowrap"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
          }}
        >
          Fale conosco no WhatsApp
          <div 
            className="absolute -bottom-1 right-5 w-2 h-2 rotate-45"
            style={{ background: '#128C7E' }}
          />
        </div>
      </div>
      
      <style>{`
        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </a>
  );
}
