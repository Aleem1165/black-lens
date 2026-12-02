import React from "react";
import Link from "next/link";
import ServiceCardLink from "@/components/ServiceCardLink";

const SERVICE_DISCIPLINES = [
  {
    id: "filmproduktion",
    number: "01",
    title: "FILMPRODUKTION",
    description:
      "Professionelle Filmproduktion mit hochwertigem Equipment, kreativer Kameraführung und cineastischer Bildgestaltung. Von der ersten Idee bis zum fertigen Film setzen wir Projekte mit moderner Kameratechnik und zuverlässiger Ausrüstung um.",
    ariaLabel: "Mehr erfahren über Filmproduktion",
  },
  {
    id: "drohnenaufnahmen",
    number: "02",
    title: "AERIAL CINEMATOGRAPHY",
    description:
      "Professionelle Drohnenaufnahmen und spektakuläre FPV-Kamerafahrten. Von ruhigen, cineastischen Landschaftsaufnahmen bis hin zu dynamischen Verfolgungsflügen mit hoher Geschwindigkeit.",
    ariaLabel: "Mehr erfahren über Aerial Cinematography",
  },
  {
    id: "schnitt-color",
    number: "03",
    title: "SCHNITT & COLOR",
    description:
      "Professionelle Videobearbeitung, cineastisches Colorgrading und hochwertige Postproduktion mit leistungsstarker High-End-Hardware und einer zuverlässigen Speicherinfrastruktur.",
    ariaLabel: "Mehr erfahren über Schnitt & Color",
  },
];

export default function ServicesOverviewSection() {
  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-10 sm:mb-12">
          {/* Split Top Eyebrow Row: LEISTUNGEN on left, View All on right */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-champagne font-semibold shrink-0">
              LEISTUNGEN
            </div>

            <Link
              href="/leistungen"
              className="group inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs uppercase tracking-wider text-muted-grey hover:text-champagne transition-colors shrink-0"
            >
              <span>Alle ansehen</span>
              <span className="inline-flex items-center transition-transform duration-300 group-hover:translate-x-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Heading: Centered on mobile & tablet (< lg), Left-aligned on desktop (lg+) */}
          <h2 className="text-3xl sm:text-5xl font-headline font-bold text-warm-white text-center lg:text-left">
            Drei Disziplinen. Ein gemeinsames Ziel.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 xl:gap-8">
          {SERVICE_DISCIPLINES.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden bg-charcoal border border-white/10 rounded-xl p-5 md:p-6 lg:p-6 xl:p-8 hover-zoom-cinematic flex flex-col md:grid md:grid-cols-12 md:items-start md:gap-6 lg:flex lg:flex-col lg:justify-between lg:items-stretch lg:gap-0 hover:border-champagne/30 transition-colors"
            >
              <ServiceCardLink
                serviceId={service.id}
                className="absolute inset-0 z-0"
                aria-label={service.ariaLabel}
              >
                <span className="sr-only">{service.ariaLabel}</span>
              </ServiceCardLink>

              {/* Large Cinematic Watermark Number */}
              <div
                aria-hidden="true"
                className="absolute top-2 right-4 sm:top-3 sm:right-6 text-6xl sm:text-7xl font-headline font-black text-white/[0.05] group-hover:text-champagne/15 transition-colors select-none pointer-events-none"
              >
                {service.number}
              </div>

              <div className="relative z-10 pointer-events-none md:contents lg:block">
                <h3 className="relative z-10 pointer-events-none text-xl md:text-lg lg:text-xl xl:text-2xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-2.5 md:mb-0 lg:mb-4 pt-1 lg:pt-2 md:col-span-4">
                  {service.title}
                </h3>
                <p className="relative z-10 pointer-events-none text-sm text-muted-grey font-body leading-relaxed mb-4 md:mb-0 lg:mb-6 md:col-span-5">
                  {service.description}
                </p>
              </div>

              <ServiceCardLink
                serviceId={service.id}
                className="relative z-10 text-xs uppercase tracking-wider text-champagne font-semibold inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform w-fit whitespace-nowrap self-end md:col-span-3 md:justify-self-end md:self-end lg:self-end"
              >
                <span>Mehr erfahren</span>
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </ServiceCardLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
