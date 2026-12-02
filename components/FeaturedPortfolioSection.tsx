import React from "react";
import Link from "next/link";
import ProjectsGrid from "@/components/ProjectsGrid";
import { sampleProjects } from "@/constants/projects";

export const featuredProjects = sampleProjects;

export default function FeaturedPortfolioSection() {
  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 border-t border-white/5 bg-cinematic-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-8 sm:mb-12">
          {/* Split Top Eyebrow Row: PORTFOLIO on left, View All on right */}
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-champagne font-semibold shrink-0">
              PORTFOLIO
            </div>

            <Link
              href="/projekte"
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

          {/* Headline: Centered on mobile & tablet (< lg), Left-aligned on desktop (lg+) */}
          <h2 className="text-3xl sm:text-5xl font-headline font-bold text-warm-white text-center lg:text-left">
            Bilder, die im Gedächtnis bleiben.
          </h2>
        </div>

        <ProjectsGrid className="" />
      </div>
    </section>
  );
}
