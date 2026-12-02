import React from "react";
import type { ProjectMeta } from "@/constants/projects";

interface ProjectStorySectionProps {
  meta: ProjectMeta[];
  storyParagraphs: string[];
}

export default function ProjectStorySection({
  meta,
  storyParagraphs,
}: ProjectStorySectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 py-10 sm:py-12 border-t border-white/10 mb-14 sm:mb-16 text-center lg:text-left">
      <div className="lg:col-span-4">
        <div className="text-xs uppercase tracking-widest text-champagne font-semibold mb-2">
          DAS KONZEPT &amp; DIE STORY
        </div>
        <h2 className="text-2xl font-headline font-bold text-warm-white mb-5 sm:mb-6">
          Visuelle Identität &amp; Herangehensweise
        </h2>

        <div className="flex flex-wrap justify-center lg:block gap-2 lg:space-y-3 text-[11px] sm:text-xs uppercase tracking-wider text-muted-grey">
          {meta.map((item, idx) => (
            <div
              key={idx}
              className="bg-charcoal/80 border border-white/10 rounded-md px-3 py-1.5 lg:bg-transparent lg:border-0 lg:p-0"
            >
              <strong className="text-warm-white">{item.label}:</strong> {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8 space-y-4 sm:space-y-6 text-muted-grey text-sm sm:text-base lg:text-lg leading-relaxed font-body">
        {storyParagraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
