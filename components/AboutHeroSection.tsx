import React from "react";
import Link from "next/link";

export default function AboutHeroSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-stretch mb-20 sm:mb-24">
      {/* Left Column: Heading & intro at top, CTA buttons aligned to bottom */}
      <div className="md:col-span-7 text-center md:text-left flex flex-col justify-between">
        <div>
          <h1 className="text-[22px] min-[375px]:text-2xl sm:text-4xl lg:text-6xl font-bold font-headline tracking-tight leading-[1.1] mb-4 sm:mb-6">
            21 JAHRE.<br />
            <span className="text-champagne">EINE GROSSE VISION.</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-xl text-muted-grey font-body leading-relaxed mb-8 md:mb-0 max-w-xl mx-auto md:mx-0">
            Ich mache Videos seit meiner Kindheit. Heute möchte ich wachsen, professioneller arbeiten und mit BlackLens eine eigene filmische Handschrift entwickeln.
          </p>
        </div>
        <div className="grid grid-cols-1 min-[375px]:inline-grid min-[375px]:grid-cols-2 gap-2.5 sm:gap-4 w-full min-[375px]:w-auto mx-auto md:mx-0 md:self-start">
          <Link
            href="/kontakt"
            className="w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 group bg-champagne text-cinematic-black font-semibold uppercase tracking-wider px-3 sm:px-6 py-3 sm:py-3.5 rounded text-[11px] sm:text-sm whitespace-nowrap transition-all duration-300 hover:opacity-90 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
          >
            <span>Projekt anfragen</span>
            <svg
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/projekte"
            className="w-full inline-flex items-center justify-center border border-white/20 text-warm-white font-medium uppercase tracking-wider px-3 sm:px-6 py-3 sm:py-3.5 rounded text-[11px] sm:text-sm whitespace-nowrap hover:border-white/40 transition-colors"
          >
            Arbeiten ansehen
          </Link>
        </div>
      </div>

      {/* Right Column: Timo & Sony FX3 Gear Image */}
      <div className="md:col-span-5 w-full max-w-[380px] sm:max-w-[420px] md:max-w-none mx-auto">
        <div className="relative aspect-[4/5] lg:aspect-square rounded-lg overflow-hidden bg-charcoal border border-white/10 hover-zoom-cinematic">
          <img
            src="/images/introducing-timo.jpg"
            alt="Timo mit Sony FX3 Cinema Kamera"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-cinematic-black/90 to-transparent">
            <div className="text-xs tracking-wider uppercase text-champagne font-semibold mb-1">
              Founder &amp; Filmemacher
            </div>
            <div className="text-xl font-headline font-semibold text-warm-white">
              Timo
            </div>
            <div className="text-xs text-muted-grey">
              Sony FX3 &bull; Speicherschwendi, Schweiz
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

