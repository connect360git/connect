"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { FOOTER_LINKS, SITE_URLS, WHATSAPP_ICON_PATH } from "@/components/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-[#1a2538]/50 overflow-hidden mt-auto">
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #081420 0%, #0a1628 30%, #0c1a30 50%, #0a1628 70%, #061018 100%)`
        }}
      />

      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 100% 80% at 50% 100%, rgba(0, 80, 180, 0.1) 0%, rgba(0, 60, 140, 0.06) 30%, transparent 60%)`
        }}
      />

      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, transparent 30%, rgba(8, 16, 32, 0.4) 50%, rgba(6, 12, 28, 0.6) 70%, rgba(4, 10, 24, 0.8) 100%)`
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-20">
        <div className="grid md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {/* Column 1 - Identity */}
          <div>
            <div className="flex items-center mb-4">
              <Image
                src={SITE_URLS.logo}
                alt="Connect"
                width={320}
                height={109}
                className="h-16 sm:h-20 lg:h-24 w-auto"
                priority
              />
            </div>
            <p className="text-[#00A3FF] font-medium mb-3 text-sm sm:text-base font-heading">
              Transformamos conexões em resultados.
            </p>
            <p className="text-[#A0A0A0] text-xs sm:text-sm font-body leading-relaxed">
              Agência de marketing digital para empreendedores brasileiros no Brasil e no mundo.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-sm sm:text-base font-heading">Navegação rápida</h4>
            <nav className="space-y-2 sm:space-y-3">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-[#D0D0D0] hover:text-[#00A3FF] transition-colors font-body py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 - Social */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-sm sm:text-base font-heading">Redes Sociais</h4>
            <div className="flex gap-3 sm:gap-4 mb-6">
              <a
                href={SITE_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#151d2e] flex items-center justify-center hover:bg-[#00A3FF] transition-colors group border border-[#2a3a50] hover:border-[#00A3FF]"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-[#D0D0D0] group-hover:text-black" />
              </a>
              <a
                href={SITE_URLS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#151d2e] flex items-center justify-center hover:bg-[#00A3FF] transition-colors group border border-[#2a3a50] hover:border-[#00A3FF]"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-[#D0D0D0] group-hover:text-black" />
              </a>
              <a
                href={SITE_URLS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-[#151d2e] flex items-center justify-center hover:bg-[#00A3FF] transition-colors group border border-[#2a3a50] hover:border-[#00A3FF]"
                aria-label="WhatsApp"
              >
                <svg className="h-5 w-5 text-[#D0D0D0] group-hover:text-black transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d={WHATSAPP_ICON_PATH} />
                </svg>
              </a>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-3 text-[#D0D0D0] text-sm font-body">
                <Mail className="h-4 w-4 text-[#00A3FF]" />
                <span>contato@connect.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-[#D0D0D0] text-sm font-body">
                <Phone className="h-4 w-4 text-[#00A3FF]" />
                <span>+55 51 99458-6458</span>
              </div>
              <div className="flex items-center gap-3 text-[#D0D0D0] text-sm font-body">
                <MapPin className="h-4 w-4 text-[#00A3FF]" />
                <span>Brasil e Internacional</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#1a2538] text-center">
          <p className="text-white font-medium text-lg font-heading">Pronto para transformar seu negócio?</p>
        </div>

        <div className="border-t border-[#1a2538] mt-8 sm:mt-10 pt-6 sm:pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A0A0A0] text-sm font-body">
            © {new Date().getFullYear()} Connect. Todos os direitos reservados.
          </p>
          <a href="#" className="text-[#D0D0D0] hover:text-[#00A3FF] transition-colors text-sm font-body">
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
