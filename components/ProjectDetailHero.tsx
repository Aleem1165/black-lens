import React from "react";
import LightboxImage from "@/components/LightboxImage";

interface ProjectDetailHeroProps {
  title: string;
  category: string;
  image: string;
  video?: string;
}

export default function ProjectDetailHero({
  title,
  category,
  image,
  video,
}: ProjectDetailHeroProps) {
  return (
    <div className="mb-12 sm:mb-16 text-center">
      {/* Centered Category with Side Hairlines */}
      <div className="inline-flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4 text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.25em] text-champagne font-semibold max-w-full">
        <span className="w-4 sm:w-14 h-px bg-gradient-to-r from-transparent to-champagne/60 shrink-0" />
        <span className="whitespace-nowrap truncate">{category}</span>
        <span className="w-4 sm:w-14 h-px bg-gradient-to-l from-transparent to-champagne/60 shrink-0" />
      </div>

      <h1 className="text-3xl sm:text-6xl md:text-7xl font-headline font-bold text-warm-white tracking-tight mb-6 sm:mb-10">
        {title}
      </h1>

      {video ? (
        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-charcoal border border-white/10 shadow-2xl">
          <video
            src={video}
            controls
            playsInline
            poster={image}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <LightboxImage src={image} alt={title} />
      )}
    </div>
  );
}
