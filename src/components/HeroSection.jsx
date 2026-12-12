import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Instagram, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, STUDIO_INFO } from '../data/studioData';

export default function HeroSection({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#0A0A0B] pt-[60px] sm:pt-28 sm:min-h-[90dvh] lg:min-h-[100dvh] sm:flex sm:items-end sm:pb-20"
    >
      {/* Mobile: Compact 16:9 image stage above text | Desktop: Full-bleed background */}
      <div className="relative w-full aspect-video sm:aspect-auto sm:absolute sm:inset-0 overflow-hidden bg-black">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              width={slide.width}
              height={slide.height}
              onError={(e) => {
                if (e.currentTarget.src !== window.location.origin + slide.fallbackImage) {
                  e.currentTarget.src = slide.fallbackImage;
                }
              }}
              alt={slide.eyebrow}
              className={`w-full h-full object-cover ${slide.objectPosition || 'object-center'} sm:animate-slow-zoom`}
            />
          </div>
        ))}

        {/* Soft bottom blend on mobile + cinematic scrim on desktop */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A0A0B] to-transparent sm:hidden pointer-events-none" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/55 to-black/55 pointer-events-none" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent pointer-events-none" />
      </div>

      {/* Content: Clean solid dark panel on mobile (high readability, compact height), overlaid on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-3 pb-6 sm:px-6 sm:pt-0 sm:pb-0 lg:px-8 w-full bg-[#0A0A0B] sm:bg-transparent">
        <div className="max-w-3xl space-y-3 sm:space-y-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="w-6 sm:w-14 h-[1px] bg-[#E5C789]/70 shrink-0" />
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#E5C789] font-semibold truncate">
              {current.eyebrow}
            </p>
          </div>

          <h1 className="font-serif text-[28px] min-[390px]:text-[32px] sm:text-6xl lg:text-7xl font-light text-white leading-[1.1] tracking-tight">
            {current.titleLine1}{' '}
            <span className="italic font-normal text-[#E5C789]">
              {current.titleHighlight}
            </span>{' '}
            {current.titleLine2}
          </h1>

          <p className="text-[13px] sm:text-base md:text-lg text-white/85 font-light max-w-2xl leading-relaxed">
            {current.subtitle}
          </p>

          {/* Compact side-by-side CTAs on mobile, inline on desktop */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="justify-center group inline-flex items-center gap-1.5 sm:gap-3 px-3 sm:px-7 py-3 sm:py-3.5 bg-[#C9A46A] text-[#161311] text-[11px] sm:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] hover:bg-[#E5C789] active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="justify-center inline-flex items-center gap-1.5 sm:gap-3 px-3 sm:px-7 py-3 sm:py-3.5 border border-[#E5C789]/60 text-white text-[11px] sm:text-sm font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] hover:bg-white/10 active:bg-white/15 hover:border-[#E5C789] transition-all cursor-pointer"
            >
              <span>Reserve Dates</span>
            </button>
          </div>

          {/* Dual Instagram Pills */}
          <div className="pt-1 sm:pt-3 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs">
            {STUDIO_INFO.instagramAccounts.map((acc) => (
              <a
                key={acc.id}
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#161311] sm:bg-black/55 border border-white/20 text-white/95 hover:border-[#E5C789] hover:text-[#F3D393] transition-colors max-w-full"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E5C789] shrink-0" />
                <span className="truncate">{acc.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Slide Indicators + Next/Prev Controls */}
        <div className="mt-4 sm:mt-10 flex items-center justify-between border-t border-white/15 pt-3 sm:pt-5">
          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[3px] sm:h-[2px] transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-10 sm:w-12 bg-[#E5C789]' : 'w-5 sm:w-6 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
            <span className="ml-2 text-[10px] sm:text-[11px] tracking-[0.2em] text-white/70 uppercase">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous hero photo"
              className="w-8 h-8 flex items-center justify-center border border-white/25 bg-[#1E1A17] text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next hero photo"
              className="w-8 h-8 flex items-center justify-center border border-[#E5C789]/60 bg-[#C9A46A] text-[#161311]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <a
            href="#founder-vision"
            className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70 hover:text-[#E5C789] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
