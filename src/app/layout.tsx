import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Connect — Agência de Marketing Digital | Brasil e Exterior",
  description: "Marketing digital para empreendedores brasileiros no Brasil e no mundo. Tráfego pago, social media, SEO, branding e muito mais. Conectamos sua marca ao próximo nível.",
  keywords: ["agência de marketing digital", "tráfego pago", "social media", "SEO", "branding", "marketing para brasileiros no exterior", "PME", "empreendedores"],
  authors: [{ name: "Connect" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Connect — Agência de Marketing Digital",
    description: "Conectamos sua marca ao próximo nível. Marketing digital para empreendedores brasileiros no Brasil e no mundo.",
    url: "https://connect.com.br",
    siteName: "Connect",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect — Agência de Marketing Digital",
    description: "Conectamos sua marca ao próximo nível. Marketing digital para empreendedores brasileiros no Brasil e no mundo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${roboto.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <Script id="unicorn-loader" strategy="afterInteractive">
          {`
            (function () {
              try {
                function initUnicorn() {
                  if (window.UnicornStudio && window.UnicornStudio.init) {
                    if (!window.UnicornStudio.isInitialized) {
                      window.UnicornStudio.init();
                      window.UnicornStudio.isInitialized = true;
                    }
                  }
                }

                if (window.UnicornStudio && window.UnicornStudio.init) {
                  initUnicorn();
                  return;
                }

                if (!window.UnicornStudio) {
                  window.UnicornStudio = { isInitialized: false };
                }

                if (!document.querySelector("script[data-unicorn-loader]")) {
                  var s = document.createElement("script");
                  s.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.0-1/dist/unicornStudio.umd.js";
                  s.setAttribute("data-unicorn-loader", "true");
                  s.onload = function () {
                    try { initUnicorn(); } catch (e) {}
                  };
                  (document.head || document.body).appendChild(s);
                }
              } catch (e) {}
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
