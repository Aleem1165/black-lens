import React from "react";
import Link from "next/link";

const CONTACT_CHANNELS = [
  {
    href: "mailto:office@blacklabs.ch",
    mobileLabel: "E-Mail",
    desktopTitle: "office@blacklabs.ch",
    external: false,
    titleAttr: "E-Mail senden an office@blacklabs.ch",
    icon: (
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    href: "tel:+41797267456",
    mobileLabel: "Anrufen",
    desktopTitle: "+41 79 726 74 56",
    external: false,
    titleAttr: "Anrufen: +41 79 726 74 56",
    icon: (
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    href: "https://instagram.com/BlackLens.ch",
    mobileLabel: "Instagram",
    desktopTitle: "@BlackLens.ch",
    external: true,
    titleAttr: "Instagram @BlackLens.ch",
    icon: (
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    href: "https://www.google.com/maps/search/?api=1&query=Rickstrasse+6,+9037+Speicherschwendi,+Schweiz",
    mobileLabel: "Standort",
    desktopTitle: "Rickstrasse 6",
    desktopSubtitle: "9037 Speicherschwendi, Schweiz",
    external: true,
    titleAttr: "Auf Google Maps öffnen",
    icon: (
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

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
          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:flex lg:flex-col">
            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.href}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                title={channel.titleAttr}
                aria-label={channel.titleAttr}
                className="group relative overflow-hidden flex items-center justify-center sm:justify-between py-4 px-3 sm:px-3.5 sm:py-3.5 lg:p-4 rounded-lg bg-charcoal/70 border border-white/10 hover:border-champagne/50 hover:bg-charcoal transition-all duration-300"
              >
                {/* Mobile: Short 1-Word Label in Foreground */}
                <span className="sm:hidden relative z-10 text-xs uppercase tracking-wider font-semibold text-warm-white group-hover:text-champagne transition-colors">
                  {channel.mobileLabel}
                </span>

                {/* Background Watermark Icon (Right-aligned on Mobile, Left-aligned on sm+) */}
                <div
                  aria-hidden="true"
                  className="absolute right-3 sm:right-auto sm:left-2.5 lg:left-3.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-7 sm:h-7 lg:w-9 lg:h-9 text-white/[0.08] group-hover:text-champagne/[0.28] transition-all duration-300 pointer-events-none select-none z-0 group-hover:scale-110"
                >
                  {channel.icon}
                </div>

                {channel.desktopSubtitle ? (
                  <div className="hidden sm:block relative z-10 pl-8 lg:pl-11 leading-snug min-w-0">
                    <div className="text-warm-white font-medium text-sm lg:text-base group-hover:text-champagne transition-colors">
                      {channel.desktopTitle}
                    </div>
                    <div className="text-[11px] lg:text-xs text-muted-grey whitespace-nowrap">
                      {channel.desktopSubtitle}
                    </div>
                  </div>
                ) : (
                  <span className="hidden sm:inline relative z-10 pl-8 lg:pl-11 text-warm-white font-medium text-sm lg:text-base group-hover:text-champagne transition-colors whitespace-nowrap">
                    {channel.desktopTitle}
                  </span>
                )}

                <svg
                  className="hidden sm:block relative z-10 w-4 h-4 text-muted-grey/60 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
