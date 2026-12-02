"use client";

import React, { useState, useEffect, useCallback } from "react";

interface ProjectGallerySectionProps {
  title: string;
  stills?: string[];
  fallbackImage: string;
}

export default function ProjectGallerySection({
  title,
  stills,
  fallbackImage,
}: ProjectGallerySectionProps) {
  const uniqueStills = stills && stills.length > 0 ? stills : [fallbackImage];
  // Ensure at least 6 items in the ring so all 5 coverflow slots (-2,-1,0,+1,+2) stay smoothly populated
  const ringStills =
    uniqueStills.length >= 6
      ? uniqueStills
      : uniqueStills.length === 1
        ? Array(6).fill(uniqueStills[0])
        : [...uniqueStills, ...uniqueStills];

  const totalRing = ringStills.length;
  const [activeIndex, setActiveIndex] = useState(2);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalRing) % totalRing);
  }, [totalRing]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalRing);
  }, [totalRing]);

  // Close lightbox on ESC & lock scroll
  useEffect(() => {
    if (!lightboxSrc) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Esc") {
        setLightboxSrc(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxSrc]);

  // Signed circular offset relative to activeIndex
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > totalRing / 2) diff -= totalRing;
    if (diff < -totalRing / 2) diff += totalRing;
    return diff;
  };

  const activeUniqueIndex = activeIndex % uniqueStills.length;

  return (
    <div className="py-12 border-t border-white/10 mb-20">
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="text-xs uppercase tracking-[0.2em] text-champagne font-semibold mb-2">
          EINDRÜCKE &amp; STILLS
        </div>
        <h3 className="text-2xl sm:text-3xl font-headline font-bold text-warm-white">
          Cineastische Momentaufnahmen
        </h3>
      </div>

      {/* 3D Coverflow Horizontal Slider */}
      <div
        className="relative w-full lg:-mx-12 lg:w-[calc(100%+6rem)] overflow-hidden py-4 select-none"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX;
          if (delta > 45) handlePrev();
          else if (delta < -45) handleNext();
          setTouchStartX(null);
        }}
      >
        {/* Stage Container */}
        <div className="relative h-[210px] sm:h-[260px] md:h-[300px] lg:h-[340px] flex items-center justify-center">
          {ringStills.map((src, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);

            // Position, scale, z-index, and visibility per coverflow layer
            let transformClass = "translate-x-0 scale-50 opacity-0 pointer-events-none z-0";
            let borderClass = "border-white/10";

            if (offset === 0) {
              transformClass =
                "translate-x-0 scale-100 opacity-100 z-30 shadow-2xl shadow-black/90 cursor-zoom-in";
              borderClass = "border-champagne/40";
            } else if (offset === -1) {
              transformClass =
                "-translate-x-[48%] sm:-translate-x-[60%] scale-[0.82] opacity-85 brightness-80 hover:brightness-100 z-20 shadow-xl shadow-black/70 cursor-pointer";
            } else if (offset === 1) {
              transformClass =
                "translate-x-[48%] sm:translate-x-[60%] scale-[0.82] opacity-85 brightness-80 hover:brightness-100 z-20 shadow-xl shadow-black/70 cursor-pointer";
            } else if (offset === -2) {
              transformClass =
                "-translate-x-[84%] sm:-translate-x-[106%] scale-[0.66] opacity-55 brightness-65 hover:brightness-90 z-10 shadow-lg shadow-black/60 cursor-pointer";
            } else if (offset === 2) {
              transformClass =
                "translate-x-[84%] sm:translate-x-[106%] scale-[0.66] opacity-55 brightness-65 hover:brightness-90 z-10 shadow-lg shadow-black/60 cursor-pointer";
            }

            // Hide far-off slides cleanly
            const isHidden = absOffset > 2;

            return (
              <div
                key={idx}
                onClick={() => {
                  if (offset === 0) {
                    setLightboxSrc(src);
                  } else if (!isHidden) {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={offset === 0 ? 0 : -1}
                aria-label={
                  offset === 0
                    ? `${title} — Still ${activeUniqueIndex + 1} (Vollbild)`
                    : `${title} — Zu Still wechseln`
                }
                onKeyDown={(e) => {
                  if (offset === 0 && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setLightboxSrc(src);
                  }
                }}
                className={`group absolute w-[58%] sm:w-[46%] md:w-[42%] aspect-[16/9] rounded-xl overflow-hidden bg-charcoal border ${borderClass} transition-all duration-500 ease-out ${transformClass}`}
              >
                <img
                  src={src}
                  alt={`${title} — Film Still ${(idx % uniqueStills.length) + 1}`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />

                {/* Fullscreen hint badge on active center image */}
                {offset === 0 && (
                  <div className="absolute bottom-3 right-3 bg-cinematic-black/75 backdrop-blur-sm border border-white/15 text-warm-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 pointer-events-none">
                    <svg
                      className="w-3.5 h-3.5 text-champagne"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                      />
                    </svg>
                    <span>Vollbild</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Left Arrow Button (Hidden on Mobile, Visible on sm+) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Vorheriges Bild"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-cinematic-black/90 border border-white/20 text-warm-white hover:bg-champagne hover:text-cinematic-black hover:border-champagne transition-all duration-300 items-center justify-center shadow-xl cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Right Arrow Button (Hidden on Mobile, Visible on sm+) */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Nächstes Bild"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-cinematic-black/90 border border-white/20 text-warm-white hover:bg-champagne hover:text-cinematic-black hover:border-champagne transition-all duration-300 items-center justify-center shadow-xl cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Dynamic 5-Dot Indicator (Starts centered at index 2, active dot moves & tapers on sides) */}
      {uniqueStills.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((dotIdx) => {
            const activeDotPos = activeIndex % 5;
            const dist = Math.abs(dotIdx - activeDotPos);

            const dotClass =
              dist === 0
                ? "w-7 h-2.5 bg-champagne"
                : dist === 1
                  ? "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
                  : "w-1.5 h-1.5 bg-white/25 hover:bg-white/50";

            return (
              <button
                key={dotIdx}
                type="button"
                onClick={() => {
                  const delta = dotIdx - activeDotPos;
                  setActiveIndex((prev) => (prev + delta + totalRing) % totalRing);
                }}
                aria-label={`Bild ${((activeIndex + (dotIdx - activeDotPos) + totalRing) % uniqueStills.length) + 1} anzeigen`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${dotClass}`}
              />
            );
          })}
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 select-none"
        >
          <div className="absolute top-5 right-5 sm:top-8 sm:right-8 flex items-center gap-3 z-10">
            <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-muted-grey bg-white/5 border border-white/10 px-3 py-1 rounded">
              ESC zum Schließen
            </span>
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Schließen"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-warm-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full max-h-[85vh] flex items-center justify-center"
          >
            <img
              src={lightboxSrc}
              alt={`${title} — Vollbild`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </div>
  );
}
