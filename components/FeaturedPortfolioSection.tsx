import React from "react";
import Link from "next/link";
import { sampleProjects } from "@/constants/projects";

export const featuredProjects = sampleProjects;

export default function FeaturedPortfolioSection() {
  const heroProject = featuredProjects[0];
  const gridProjects = featuredProjects.slice(1);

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
              <span>Alle Arbeiten ansehen</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>

          {/* Headline on its own full line */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-headline font-bold text-warm-white">
            Bilder, die im Gedächtnis bleiben.
          </h2>
        </div>

        {/* 1. Top Featured Hero Spotlight Project */}
        {heroProject && (
          <Link
            href={`/projekte/${heroProject.slug}`}
            className="group block bg-charcoal border border-white/10 rounded-2xl overflow-hidden hover-zoom-cinematic mb-8 sm:mb-10 hover:border-champagne/30 transition-all shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Media Container */}
              <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto min-h-[260px] sm:min-h-[360px] lg:min-h-[440px] overflow-hidden bg-cinematic-black">
                <img
                  src={heroProject.image}
                  alt={heroProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-charcoal/80 via-transparent to-transparent pointer-events-none lg:hidden" />
              </div>

              {/* Content Container */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden bg-charcoal">
                {/* Subtle Watermark */}
                <div
                  aria-hidden="true"
                  className="absolute -top-4 -right-4 text-5xl sm:text-7xl font-headline font-black text-white/[0.04] group-hover:text-champagne/10 transition-colors duration-300 select-none pointer-events-none tracking-wider uppercase"
                >
                  {heroProject.category}
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-[10px] sm:text-xs uppercase tracking-widest text-champagne font-semibold mb-4 sm:mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
                    <span>HIGHLIGHT PROJEKT</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-4 leading-tight">
                    {heroProject.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-grey font-body leading-relaxed mb-6 max-w-md">
                    {heroProject.description}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-muted-grey font-medium">
                    {heroProject.category} &bull; {heroProject.year}
                  </span>
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-champagne font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Projekt ansehen</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* 2. Balanced 2x2 Grid for the Remaining 4 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {gridProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projekte/${project.slug}`}
              className="group block bg-charcoal border border-white/10 rounded-xl overflow-hidden hover-zoom-cinematic hover:border-champagne/30 transition-colors"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-cinematic-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
              </div>

              <div className="p-6 sm:p-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-2 right-4 text-xl sm:text-2xl lg:text-3xl font-headline font-black text-white/[0.05] group-hover:text-champagne/15 transition-colors duration-300 select-none pointer-events-none tracking-wider uppercase max-w-[70%] text-right truncate"
                >
                  {project.category}
                </div>

                <div className="relative z-10 pt-4 sm:pt-5">
                  <h3 className="text-2xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-grey font-body leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-warm-white font-medium group-hover:translate-x-1 transition-transform">
                    <span>Projekt ansehen</span>
                    <span className="text-champagne">&rarr;</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
