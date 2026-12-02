import React from "react";
import Link from "next/link";
import ContactChannelCards from "@/components/ContactChannelCards";

export default function ClosingCtaSection() {
  return (
    <section className="py-14 sm:py-24 px-4 sm:px-6 lg:px-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto relative overflow-hidden bg-gradient-to-br from-charcoal/55 via-charcoal/45 to-cinematic-black/60 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-16 shadow-2xl shadow-black/90">
        {/* Subtle Ambient Radial Highlight */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-96 h-96 bg-champagne/[0.04] rounded-full blur-3xl pointer-events-none"
        />

        {/* Large Subtle Watermark Graphic in Background */}
        <div
          aria-hidden="true"
          className="absolute -bottom-8 -right-6 text-7xl sm:text-8xl lg:text-9xl font-headline font-black text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter"
        >
          BLACKLENS
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading, Copy, and Primary CTA Button */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-3 text-xs uppercase tracking-[0.25em] text-champagne font-semibold mb-3 sm:mb-4">
              <span className="w-6 sm:w-8 h-px bg-champagne/60" />
              <span>KONTAKT AUFNEHMEN</span>
              <span className="w-6 h-px bg-champagne/60 lg:hidden" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-headline font-bold text-warm-white tracking-tight leading-[1.05] mb-4 sm:mb-6">
              LASS UNS<br />
              <span className="text-champagne">ETWAS SCHAFFEN.</span>
            </h2>

            <p className="text-sm sm:text-lg text-muted-grey font-body leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
              Ein direkter Weg vom Interesse zur Anfrage. Ob anspruchsvoller Werbefilm, Drohnenaufnahmen oder kreativer Brandfilm &mdash; lassen Sie uns Ihre Vision verwirklichen.
            </p>

            <div className="flex justify-center lg:justify-start">
              <Link
                href="/kontakt"
                className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-3 group bg-champagne text-cinematic-black font-semibold uppercase tracking-wider px-8 py-3.5 sm:py-4 rounded text-sm transition-all duration-300 hover:opacity-90 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] shadow-lg shadow-champagne/10"
              >
                <span>Projekt starten</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: 2x2 Grid on Mobile & Tablet (< lg), Vertical Stack on Desktop (lg+) */}
          <ContactChannelCards className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:flex lg:flex-col" />
        </div>
      </div>
    </section>
  );
}
