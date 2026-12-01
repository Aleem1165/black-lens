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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-12 border-t border-white/10 mb-16">
      <div className="lg:col-span-4">
        <div className="text-xs uppercase tracking-widest text-champagne font-semibold mb-2">
          DAS KONZEPT &amp; DIE STORY
        </div>
        <h2 className="text-2xl font-headline font-bold text-warm-white mb-6">
          Visuelle Identität &amp; Herangehensweise
        </h2>

        <div className="space-y-3 text-xs uppercase tracking-wider text-muted-grey">
          {meta.map((item, idx) => (
            <div key={idx}>
              <strong className="text-warm-white">{item.label}:</strong> {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8 space-y-6 text-muted-grey text-base sm:text-lg leading-relaxed font-body">
        {storyParagraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
