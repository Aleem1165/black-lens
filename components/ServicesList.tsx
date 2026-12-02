"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/constants/services";

export default function ServicesList() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 sm:space-y-10 lg:space-y-12 mb-16 sm:mb-24">
      {SERVICES_DATA.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="group relative overflow-hidden bg-charcoal border border-white/10 rounded-xl p-4 sm:p-6 lg:p-7 hover-zoom-cinematic hover:border-champagne/30 transition-all scroll-mt-24 sm:scroll-mt-[112px]"
          >
            {/* Large Subtle Watermark Number in Top-Left Background */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-2 sm:-top-4 sm:left-4 text-7xl sm:text-8xl font-headline font-black text-white/[0.09] group-hover:text-champagne/[0.16] transition-colors duration-500 select-none pointer-events-none z-0 leading-none"
            >
              {service.number}
            </div>

            {/* Large Subtle Watermark Icon in Bottom-Right Background */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 w-52 h-52 sm:w-64 sm:h-64 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none select-none z-0"
            >
              <img src={service.icon} alt="" className="w-full h-full object-contain" />
            </div>

            {/* Top Editorial Header Row: Title/Subtitle (Left) & CTA (Right) */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-white/10">
              <div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-1 break-words">
                  {service.title}
                </h2>
                <p className="text-muted-grey text-xs sm:text-sm font-body leading-relaxed">
                  {service.subtitle}
                </p>
              </div>

              <div className="flex justify-center min-[420px]:justify-end shrink-0">
                <Link
                  href={`/kontakt?service=${service.id}`}
                  className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-2 group/btn bg-champagne text-cinematic-black font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded transition-all duration-300 hover:opacity-90 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Jetzt anfragen</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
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

            {/* Middle Body: Mobile Expandable, Desktop Balanced 2-Column Editorial Layout */}
            <div className="relative z-10 pt-4 sm:pt-5">
              {/* Mobile (< lg): First paragraph + expandable remaining paragraphs */}
              <div className="lg:hidden space-y-3">
                <p className="text-warm-white/90 text-[13px] sm:text-base leading-relaxed font-body">
                  {service.descriptions[0]}
                </p>

                {service.descriptions.length > 1 && (
                  <div className={`space-y-3 ${expanded[service.id] ? "block" : "hidden"}`}>
                    {service.descriptions.slice(1).map((desc, idx) => (
                      <p
                        key={idx}
                        className="text-warm-white/90 text-[13px] sm:text-base leading-relaxed font-body"
                      >
                        {desc}
                      </p>
                    ))}
                  </div>
                )}

                {service.descriptions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={!!expanded[service.id]}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-champagne font-semibold pt-1 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <span>
                      {expanded[service.id] ? "Weniger anzeigen" : "Mehr Details anzeigen"}
                    </span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        expanded[service.id] ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Desktop (lg+): Auto-balanced 2-Column Editorial Text Layout */}
              <div className="hidden lg:block lg:columns-2 lg:gap-8 space-y-3">
                {service.descriptions.map((desc, idx) => (
                  <p key={idx} className="text-warm-white/90 text-sm xl:text-base leading-relaxed font-body">
                    {desc}
                  </p>
                ))}
              </div>
            </div>

            {/* Bottom Deliverables Row: Single clean 4-column strip on Desktop */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-white/10">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-muted-grey">
                  <span className="text-champagne font-bold text-sm sm:text-base shrink-0">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
      ))}
    </div>
  );
}
