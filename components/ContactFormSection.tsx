import React from "react";
import ContactFormPage from "@/components/ContactFormPage";

export default function ContactFormSection() {
  return (
    <div className="lg:col-span-7 w-full max-w-[460px] sm:max-w-2xl lg:max-w-none mx-auto bg-charcoal p-4 sm:p-8 lg:p-12 rounded-xl border border-white/10">
      <h2 className="text-xl sm:text-2xl font-headline font-semibold text-warm-white mb-2 text-center lg:text-left">
        Projekt starten
      </h2>
      <p className="text-xs sm:text-sm text-muted-grey mb-5 sm:mb-8 font-body text-center lg:text-left">
        Füllen Sie das Formular aus und wir melden uns zeitnah mit ersten Ideen und nächsten Schritten.
      </p>

      <ContactFormPage />
    </div>
  );
}

