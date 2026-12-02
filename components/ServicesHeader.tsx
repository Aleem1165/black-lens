import React from "react";

export default function ServicesHeader() {
  return (
    <div className="max-w-3xl mb-14 sm:mb-20 text-center lg:text-left mx-auto lg:mx-0">
      <h1 className="text-[20px] min-[375px]:text-2xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tight leading-[1.1] mb-4 sm:mb-6">
        DREI DISZIPLINEN.<br />
        <span className="text-champagne">EIN GEMEINSAMES ZIEL.</span>
      </h1>
      <p className="text-sm sm:text-lg md:text-xl text-muted-grey font-body leading-relaxed">
        Filmproduktion, Drohnenaufnahmen und Schnitt — mit Leidenschaft für jedes Detail und kompromissloser visueller Qualität.
      </p>
    </div>
  );
}

