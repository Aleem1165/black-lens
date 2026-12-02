import React from "react";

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

interface ContactChannelCardsProps {
  className?: string;
}

export default function ContactChannelCards({
  className = "grid grid-cols-2 gap-2.5 sm:gap-3 lg:flex lg:flex-col",
}: ContactChannelCardsProps) {
  return (
    <div className={`${className} w-full max-w-[380px] sm:max-w-2xl lg:max-w-none mx-auto`}>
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
  );
}
