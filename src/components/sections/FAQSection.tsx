"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/components/constants";

export function FAQSection() {
  return (
    <section className="bg-[#0c1222] py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c1222] via-[#0a1830] to-[#082840]" />

      <div className="absolute inset-0 opacity-[0.12] grid-pattern-bg" />

      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#00A3FF]/25 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#0066FF]/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00A3FF]/15 rounded-full blur-[150px]" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" style={{ zIndex: 2 }}>
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-4 font-heading">FAQ</p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 font-heading leading-tight">
            Ficou alguma dúvida?
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="touch-card bg-[#151d2e]/80 backdrop-blur-sm border border-[#2a3a50] rounded-xl px-5 sm:px-6 data-[state=open]:border-[#00A3FF]/60 data-[state=open]:shadow-[0_0_30px_rgba(0,163,255,0.2)] transition-all"
            >
              <AccordionTrigger className="text-left text-white font-semibold hover:text-[#00A3FF] py-5 sm:py-6 text-sm sm:text-base font-heading">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#D0D0D0] leading-relaxed pb-5 font-body">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
