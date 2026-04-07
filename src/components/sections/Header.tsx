"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SITE_URLS } from "@/components/constants";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 sm:px-6 sm:py-5">
      <div className="max-w-4xl mx-auto border border-white/10 rounded-full px-4 py-2 sm:px-6 sm:py-3 bg-slate-800/90 backdrop-blur-2xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center">
            <Image
              src={SITE_URLS.logo}
              alt="Connect"
              width={280}
              height={95}
              className="h-10 w-auto"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center">
            <ul className="flex items-center gap-1 text-sm font-medium text-white/60">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors duration-300 px-4 py-2 rounded-full hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <button
                  className="hover:bg-white/5 p-2 rounded-full transition-all duration-300 border border-white/5 bg-white/[0.02]"
                  aria-label="Menu"
                >
                  <Menu className="w-4 h-4 stroke-[1.5] text-white/60" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0c1222] border-[#1a2538]">
                <nav className="flex flex-col gap-4 mt-8">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-[#E5E5E5] hover:text-[#00A3FF] transition-colors text-lg font-medium py-2 font-body"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
