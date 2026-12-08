import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.tagline}`,
  description: portfolioData.personal.bio,
  openGraph: {
    title: `${portfolioData.personal.name} — Portfolio`,
    description: portfolioData.personal.bio,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#09090B] text-[#FAFAFA] font-sans antialiased selection:bg-emerald-400/25 selection:text-emerald-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
