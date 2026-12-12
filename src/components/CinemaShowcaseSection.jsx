import React, { useState, useRef } from 'react';
import { Play, Film, ArrowRight, Instagram, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CINEMA_FILMS, STUDIO_INFO } from '../data/studioData';

export default function CinemaShowcaseSection({ onNavigate }) {
  const [activeFilm, setActiveFilm] = useState(null);
  const [mobileSlide, setMobileSlide] = useState(0);
  const touchStartX = useRef(null);

  const prevSlide = () => {
    setMobileSlide((prev) => (prev - 1 + CINEMA_FILMS.length) % CINEMA_FILMS.length);
  };

  const nextSlide = () => {
    setMobileSlide((prev) => (prev + 1) % CINEMA_FILMS.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const currentMobileFilm = CINEMA_FILMS[mobileSlide];

  return (
    <section className="relative bg-[#161311] text-white py-14 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[520px] sm:h-[520px] bg-[#C9A46A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <div className="w-6 sm:w-16 h-[1px] bg-[#C9A46A]/40" />
            <p className="text-[10px] sm:text-xs font-semibold text-[#E5C789] tracking-[0.2em] sm:tracking-[0.25em] uppercase">
              @saurabhkashyapfilms &bull; Cinema
            </p>
            <div className="w-6 sm:w-16 h-[1px] bg-[#C9A46A]/40" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
            Capturing Timeless{' '}
            <span className="italic font-normal text-[#E5C789]">Wedding Moments</span>
          </h2>

          <p className="mt-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/55">
            {STUDIO_INFO.locationSummary}
          </p>

          <h3 className="font-serif text-lg sm:text-2xl font-light text-[#F3D393] mt-4 sm:mt-6">
            Where Sacred Traditions Meet Cinema Artistry
          </h3>

          <p className="mt-2.5 text-xs sm:text-base text-white/75 font-light leading-relaxed">
            A wedding is a sacred timeline of two souls intertwining—marked by unforgettable
            laughter, tears of joy, vibrant Mehndi rituals, and precious family blessings. At{' '}
            <span className="text-[#E5C789]">Saurabh Kashyap Films</span>, we weave cinematic
            heirlooms meant to be relived for generations.
          </p>
        </div>

        {/* MOBILE VIEW (< md): Single Full-Width Card with Clean 16:9 Photo + Prev/Next Buttons */}
        <div
          className="md:hidden space-y-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E5C789]">
            <span>Featured Trailers</span>
            <span>
              0{mobileSlide + 1} / 0{CINEMA_FILMS.length}
            </span>
          </div>

          <div
            onClick={() => setActiveFilm(currentMobileFilm)}
            className="w-full cursor-pointer bg-[#1E1A17] border border-[#C9A46A]/35 overflow-hidden shadow-xl"
          >
            {/* Strict 16:9 container so the entire photo fits horizontally and vertically on phone */}
            <div className="relative w-full aspect-video bg-black overflow-hidden">
              <img
                src={currentMobileFilm.thumbnail}
                width={currentMobileFilm.width}
                height={currentMobileFilm.height}
                onError={(e) => {
                  e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
                }}
                alt={currentMobileFilm.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border border-[#E5C789]/80 bg-black/60 backdrop-blur-md flex items-center justify-center text-[#F3D393] shadow-xl">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-black/75 border border-[#C9A46A]/40 text-[9px] tracking-[0.14em] uppercase text-[#E5C789]">
                {currentMobileFilm.account}
              </span>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/80 text-[11px] font-medium text-white">
                {currentMobileFilm.duration}
              </span>
            </div>

            <div className="p-4 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#C9A46A]">
                {currentMobileFilm.subtitle}
              </p>
              <h4 className="font-serif text-xl font-light text-white leading-snug">
                {currentMobileFilm.title}
              </h4>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                {currentMobileFilm.story}
              </p>
            </div>
          </div>

          {/* Mobile Prev / Indicators / Next Controls */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous trailer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1E1A17] border border-[#C9A46A]/40 text-xs uppercase tracking-[0.15em] text-[#F3D393] active:bg-[#C9A46A] active:text-[#161311] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-2">
              {CINEMA_FILMS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  aria-label={`Show trailer ${idx + 1}`}
                  onClick={() => setMobileSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === mobileSlide ? 'w-6 bg-[#E5C789]' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next trailer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C9A46A] border border-[#C9A46A] text-xs uppercase tracking-[0.15em] font-semibold text-[#161311] active:bg-[#E5C789] transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DESKTOP VIEW (>= md): 3-Column Cinema Grid */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6">
          {CINEMA_FILMS.map((film) => (
            <div
              key={film.id}
              onClick={() => setActiveFilm(film)}
              className="group cursor-pointer bg-[#1E1A17] border border-[#C9A46A]/25 hover:border-[#C9A46A] transition-all duration-500 overflow-hidden"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-black">
                <img
                  src={film.thumbnail}
                  width={film.width}
                  height={film.height}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
                  }}
                  alt={film.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full border border-[#E5C789]/70 bg-black/60 backdrop-blur-md flex items-center justify-center text-[#F3D393] group-hover:scale-110 transition-transform shadow-2xl">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 border border-[#C9A46A]/40 text-[10px] tracking-[0.16em] uppercase text-[#E5C789]">
                  {film.account}
                </span>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/75 text-[11px] font-medium text-white/90">
                  {film.duration}
                </span>
              </div>

              <div className="p-6 space-y-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#C9A46A]">
                  {film.subtitle}
                </p>
                <h4 className="font-serif text-2xl font-light text-white group-hover:text-[#F3D393] transition-colors">
                  {film.title}
                </h4>
                <p className="text-sm text-white/65 font-light leading-relaxed">
                  {film.story}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTAs */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('films')}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C9A46A] text-[#161311] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C789] transition-colors cursor-pointer"
          >
            <Film className="w-4 h-4" />
            <span>Explore Full Cinema Films</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={STUDIO_INFO.instagramAccounts[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C9A46A]/50 text-[#F3D393] text-xs uppercase tracking-[0.18em] hover:bg-[#C9A46A]/15 transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>Watch Reels on @saurabhkashyapfilms</span>
          </a>
        </div>
      </div>

      {/* Film Story Modal */}
      {activeFilm && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveFilm(null)}
        >
          <div
            className="max-w-3xl w-full max-h-[90dvh] overflow-y-auto bg-[#1E1A17] border border-[#C9A46A]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-video bg-black">
              {activeFilm.videoUrl ? (
                <>
                  <video
                    key={activeFilm.videoUrl}
                    src={activeFilm.videoUrl}
                    poster={activeFilm.thumbnail}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveFilm(null)}
                    aria-label="Close modal"
                    className="absolute top-3 right-3 w-10 h-10 bg-black/75 border border-white/25 text-white hover:border-[#C9A46A] flex items-center justify-center cursor-pointer z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <img
                    src={activeFilm.thumbnail}
                    width={activeFilm.width}
                    height={activeFilm.height}
                    alt={activeFilm.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveFilm(null)}
                    aria-label="Close modal"
                    className="absolute top-3 right-3 w-10 h-10 bg-black/75 border border-white/25 text-white hover:border-[#C9A46A] flex items-center justify-center cursor-pointer z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A17] via-black/35 to-transparent flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#E5C789] mb-1.5">
                      Featured Cinema Reel
                    </p>
                    <h4 className="font-serif text-xl sm:text-4xl font-light text-white max-w-xl">
                      {activeFilm.title}
                    </h4>
                    <a
                      href={activeFilm.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-5 py-3 bg-[#C9A46A] text-[#161311] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E5C789] transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Watch on @saurabhkashyapfilms</span>
                    </a>
                  </div>
                </>
              )}
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10">
              <div>
                {activeFilm.videoUrl && (
                  <h4 className="font-serif text-lg sm:text-2xl font-light text-[#F3D393] mb-1">
                    {activeFilm.title}
                  </h4>
                )}
                <p className="text-xs sm:text-sm text-white/75 font-light">{activeFilm.story}</p>
              </div>
              <span className="text-[11px] text-[#E5C789] shrink-0">{activeFilm.subtitle}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
