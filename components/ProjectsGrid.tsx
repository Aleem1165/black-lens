import React from "react";
import Link from "next/link";
import { sampleProjects } from "@/constants/projects";

interface ProjectsGridProps {
  className?: string;
}

export default function ProjectsGrid({ className = "mb-24" }: ProjectsGridProps) {
  return (
    <div className={className}>
      {/* Original 2x2 Editorial Card Grid (4 Client Projects) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        {sampleProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projekte/${project.slug}`}
            className="group block bg-charcoal border border-white/10 rounded-xl overflow-hidden hover-zoom-cinematic"
          >
            {/* Thumbnail with exact 1.035 hover zoom container */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-cinematic-black">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
              />
            </div>

            {/* Card Meta */}
            <div className="p-4 sm:p-6 lg:p-8 relative overflow-hidden">
              {/* Subtle Category Watermark on Right Side */}
              <div
                aria-hidden="true"
                className="absolute top-2 right-4 text-lg sm:text-2xl lg:text-3xl font-headline font-black text-white/[0.05] group-hover:text-champagne/15 transition-colors duration-300 select-none pointer-events-none tracking-wider uppercase max-w-[70%] text-right truncate"
              >
                {project.category}
              </div>

              <div className="relative z-10 pt-3 sm:pt-4 lg:pt-5">
                <h3 className="text-xl sm:text-2xl font-headline font-bold text-warm-white group-hover:text-champagne transition-colors mb-1.5 sm:mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-grey font-body leading-relaxed mb-3 sm:mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-end gap-2 text-xs uppercase tracking-wider text-warm-white font-medium group-hover:translate-x-1 transition-transform">
                  <span>Projekt ansehen</span>
                  <span className="text-champagne">&rarr;</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
