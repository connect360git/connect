"use client";

import {
  Header,
  HeroSection,
  ClientsLogosSection,
  PainSection,
  ProcessSection,
  ServicesSection,
  DifferentialsSection,
  TestimonialsSection,
  AboutSection,
  FAQSection,
  ContactSection,
  Footer,
  WhatsAppButton,
  SkipLink,
  LoadingScreen,
  ScrollProgressBar,
  BackToTopButton,
  GuaranteeSection,
  ExitIntentPopup,
} from "@/components/sections";

// ============================================
// MAIN PAGE
// ============================================

export default function ConnectLandingPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#0c1222]">
      <LoadingScreen />
      <ScrollProgressBar />
      <SkipLink />
      <Header />
      <div id="main-content" className="flex-1">
        {/* UnicornStudio Background — Hero e Logos */}
        <div className="relative">
          {/* CSS gradient fallback — visible on mobile, hidden on desktop */}
          <div className="absolute inset-0 z-0 md:hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c1a30] via-[#0e2240] to-[#0a1628]" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00A3FF]/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#0066FF]/8 rounded-full blur-[80px]" />
          </div>

          {/* UnicornStudio Layer — desktop only */}
          <div className="unicorn-bg absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none max-md:hidden">
            <div className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen">
              <div
                data-us-project="ywpMeQH9jueVeyngMZw0"
                data-us-dpi="1.5"
                data-us-fps="60"
                data-us-lazyload="true"
                data-us-production="true"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>

          {/* Content above the background */}
          <div className="relative z-10">
            <HeroSection />
            <ClientsLogosSection />
          </div>
        </div>

        <PainSection />
        <ProcessSection />
        <ServicesSection />
        <DifferentialsSection />
        <TestimonialsSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
        <GuaranteeSection />
      </div>
      <Footer />
      <WhatsAppButton />
      <BackToTopButton />
      <ExitIntentPopup />
    </main>
  );
}
