import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPOTLIGHT_FRAMES } from '../data/studioData';

export default function SpotlightStrip() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef(null);

  const prevFrame = () => {
    setMobileIndex((prev) => (prev - 1 + SPOTLIGHT_FRAMES.length) % SPOTLIGHT_FRAMES.length);
  };

  const nextFrame = () => {
    setMobileIndex((prev) => (prev + 1) % SPOTLIGHT_FRAMES.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextFrame();
      else prevFrame();
    }
    touchStartX.current = null;
  };

  const currentFrame = SPOTLIGHT_FRAMES[mobileIndex];

  return (
    <section className="relative bg-[#0A0A0B] text-white py-10 md:py-0">
      {/* MOBILE (< md): Single Full-Width Spotlight Viewer with Prev/Next */}
      <div
        className="md:hidden px-4 space-y-4"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5C789] font-semibold">
              Signature Moments
            </p>
            <h2 className="font-serif text-2xl font-light text-white mt-0.5">
              Cinema Spotlight
            </h2>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#E5C789]">
            0{mobileIndex + 1} / 0{SPOTLIGHT_FRAMES.length}
          </span>
        </div>

        <div className="relative w-full aspect-[4/3] overflow-hidden border border-[#C9A46A]/30 bg-black">
          <img
            src={currentFrame.image}
            width={currentFrame.width}
            height={currentFrame.height}
            onError={(e) => {
              e.currentTarget.src = '/images/hero-himalayan-prewedding.jpg';
            }}
            alt={currentFrame.caption}
            className={`absolute inset-0 w-full h-full object-cover ${currentFrame.objectPosition || 'object-center'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/25 pointer-events-none" />

          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1.5">
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#E5C789] font-semibold">
              Spotlight 0{mobileIndex + 1} &bull; {currentFrame.location}
            </p>
            <h3 className="font-serif text-xl font-light text-white leading-snug">
              {currentFrame.caption}
            </h3>
            <span className="self-start mt-1 px-2.5 py-0.5 border border-[#C9A46A]/40 bg-black/55 text-[10px] tracking-wider text-[#F3D393]">
              {currentFrame.account}
            </span>
          </div>
        </div>

        {/* Mobile Prev / Dots / Next Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={prevFrame}
            aria-label="Previous spotlight"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1E1A17] border border-[#C9A46A]/40 text-xs uppercase tracking-[0.15em] text-[#F3D393] active:bg-[#C9A46A] active:text-[#161311] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-2">
            {SPOTLIGHT_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                aria-label={`Show spotlight ${idx + 1}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === mobileIndex ? 'w-6 bg-[#E5C789]' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextFrame}
            aria-label="Next spotlight"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C9A46A] border border-[#C9A46A] text-xs uppercase tracking-[0.15em] font-semibold text-[#161311] active:bg-[#E5C789] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* DESKTOP (>= md): Sticky Parallax Stack */}
      <div className="hidden md:block">
        {SPOTLIGHT_FRAMES.map((frame, idx) => (
          <div
            key={frame.id}
            className="sticky top-0 h-[92dvh] w-full overflow-hidden border-t border-[#C9A46A]/20"
          >
            <img
              src={frame.image}
              width={frame.width}
              height={frame.height}
              onError={(e) => {
                e.currentTarget.src = '/images/hero-himalayan-prewedding.jpg';
              }}
              alt={frame.caption}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover ${frame.objectPosition || 'object-center'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35 pointer-events-none" />

            <div className="absolute bottom-12 left-10 right-10 max-w-7xl mx-auto flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E5C789] font-semibold">
                  Spotlight 0{idx + 1} &bull; {frame.location}
                </p>
                <h3 className="font-serif text-4xl font-light text-white mt-1">
                  {frame.caption}
                </h3>
              </div>
              <span className="inline-block px-3 py-1 border border-[#C9A46A]/40 bg-black/55 backdrop-blur-md text-[11px] tracking-wider text-[#F3D393]">
                {frame.account}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
