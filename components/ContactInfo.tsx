import React from "react";
import ContactChannelCards from "@/components/ContactChannelCards";

export default function ContactInfo() {
  return (
    <div className="lg:col-span-5">
      {/* Headline & Description from Presentation Slides 16 & 17 */}
      <div className="mb-10 text-center lg:text-left">
        <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-5xl font-bold font-headline tracking-tight leading-tight mb-6">
          LASS UNS ETWAS<br />
          <span className="text-champagne">SCHAFFEN.</span>
        </h1>
        <p className="text-sm sm:text-lg text-muted-grey font-body leading-relaxed">
          Kontakt: Einfach &amp; persönlich. Ein direkter Weg vom Interesse zur Anfrage. Lassen Sie uns gemeinsam etwas Einzigartiges erschaffen.
        </p>
      </div>

      {/* Direct Studio Channels — 2x2 Compact Tiles on Mobile, 2x2 Full on sm/md, Stack on lg+ */}
      <ContactChannelCards />
    </div>
  );
}
