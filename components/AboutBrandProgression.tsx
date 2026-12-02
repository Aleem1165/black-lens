import React from "react";

const PROGRESSION_STEPS = [
  {
    watermark: "BLACKLABS",
    title: "Der Anfang",
    description:
      "Ein Raum für technische Projekte, Hobbys, Ideen und Experimente — der kreative Ursprung, an dem alles begann.",
    tags: "Ideen • Code • Experimente",
  },
  {
    watermark: "EVOLUTION",
    title: "Das Wachstum",
    description:
      "Die wachsende Leidenschaft für das Filmemachen reifte zum klaren Anspruch, sich kontinuierlich auf höchstem Niveau zu professionalisieren.",
    tags: "Handwerk • Sony FX3 • Anspruch",
  },
  {
    watermark: "BLACKLENS",
    title: "Die Marke",
    description:
      "Eine eigenständige Marke für kreative Filmdienstleistungen mit eigener filmischer Handschrift und dem Ziel der großen Leinwand.",
    tags: "Film • Vision • Passion",
  },
];

export default function AboutBrandProgression() {
  return (
    <div className="py-12 sm:py-16 border-t border-white/10 mb-14 sm:mb-20">
      <div className="max-w-3xl mb-10 sm:mb-12 text-center lg:text-left mx-auto lg:mx-0">
        <div className="text-xs uppercase tracking-[0.25em] text-champagne font-semibold mb-3">
          BLACKLABS / BRAND &amp; DIGITAL
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-warm-white leading-tight mb-4">
          EINE IDEE WIRD ZUR MARKE.<br />
          <span className="text-champagne">Die Evolution hinter BlackLens.</span>
        </h2>
        <p className="text-base sm:text-lg text-muted-grey font-body leading-relaxed">
          Vom Raum für technische Experimente zur unabhängigen Filmmarke mit unverwechselbarer Handschrift.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-4 lg:gap-8">
        {PROGRESSION_STEPS.map((step) => (
          <div
            key={step.watermark}
            className="group relative overflow-hidden bg-charcoal border border-white/10 rounded-xl p-4 md:p-4 lg:p-6 hover-zoom-cinematic hover:border-champagne/30 transition-all flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="absolute top-2 right-3 lg:right-4 text-3xl md:text-2xl lg:text-4xl xl:text-5xl font-headline font-black text-white/[0.05] group-hover:text-champagne/15 transition-colors duration-300 select-none pointer-events-none tracking-wider uppercase"
            >
              {step.watermark}
            </div>

            <div className="relative z-10 pt-3 md:pt-4 lg:pt-6">
              <h3 className="text-xl md:text-lg lg:text-2xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-2 lg:mb-3">
                {step.title}
              </h3>
              <p className="text-sm md:text-[13px] lg:text-sm text-muted-grey font-body leading-relaxed">
                {step.description}
              </p>
            </div>
            <div className="relative z-10 pt-3 mt-4 lg:pt-4 lg:mt-5 border-t border-white/5 text-[11px] md:text-[10px] lg:text-[11px] text-muted-grey/60 uppercase tracking-wider font-medium whitespace-nowrap">
              {step.tags}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
