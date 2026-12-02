import React from "react";

export default function ProjectsHeader() {
  return (
    <div className="max-w-3xl mb-12 sm:mb-16 text-center lg:text-left mx-auto lg:mx-0">
      <h1 className="text-[22px] min-[375px]:text-2xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tight leading-[1.1] mb-4 sm:mb-6">
        PROJEKTE &amp; PORTFOLIO.<br />
        <span className="text-champagne">BILDER, DIE FÜR SICH SPRECHEN.</span>
      </h1>
      <p className="text-sm sm:text-lg md:text-xl text-muted-grey font-body leading-relaxed">
        Eine kuratierte Auswahl an kommerziellen Produktionen, dynamischen Drohnenflügen und cineastischen Momenten.
      </p>
    </div>
  );
}

