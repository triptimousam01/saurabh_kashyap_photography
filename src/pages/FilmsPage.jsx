import React, { useState } from 'react';
import { Instagram, Film, Play, ArrowRight } from 'lucide-react';
import { CINEMA_FILMS, STUDIO_INFO } from '../data/studioData';

export default function FilmsPage({ onNavigate }) {
  const [playingId, setPlayingId] = useState(null);
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#161311] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-2.5 sm:mb-3">
            <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#E5C789] font-semibold">
              @saurabhkashyapfilms &bull; Motion Pictures
            </p>
            <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-white">
            Wedding <span className="italic text-[#E5C789] font-normal">Cinema Films</span>
          </h1>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-white/75 font-light leading-relaxed">
            Handcrafted wedding trailers, documentary feature films, and Sangeet highlight reels
            directed by Saurabh Kashyap Films.
          </p>
          <div className="mt-6">
            <a
              href={STUDIO_INFO.instagramAccounts[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9A46A] text-[#161311] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E5C789] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @saurabhkashyapfilms</span>
            </a>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-10">
          {CINEMA_FILMS.map((film, idx) => (
            <div
              key={film.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#1E1A17] border border-[#C9A46A]/30 overflow-hidden"
            >
              <div className="lg:col-span-7 relative aspect-video bg-black group">
                {film.videoUrl && playingId === film.id ? (
                  <video
                    src={film.videoUrl}
                    poster={film.thumbnail}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <>
                    <img
                      src={film.thumbnail}
                      width={film.width}
                      height={film.height}
                      onError={(e) => {
                        e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
                      }}
                      alt={film.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_30%] group-hover:scale-105 transition-transform duration-700"
                    />
                    {film.videoUrl ? (
                      <button
                        type="button"
                        onClick={() => setPlayingId(film.id)}
                        aria-label={`Play ${film.title}`}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/25 transition-colors cursor-pointer"
                      >
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#E5C789] bg-black/60 backdrop-blur-md flex items-center justify-center text-[#F3D393] group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                        </div>
                      </button>
                    ) : (
                      <a
                        href={film.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/25 transition-colors"
                      >
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#E5C789] bg-black/60 backdrop-blur-md flex items-center justify-center text-[#F3D393] group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                        </div>
                      </a>
                    )}
                    <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-2.5 py-1 bg-black/75 text-xs text-white pointer-events-none">
                      {film.duration}
                    </span>
                  </>
                )}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E5C789]">
                    Film 0{idx + 1} &bull; {film.subtitle}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light text-white mt-1.5 sm:mt-2">
                    {film.title}
                  </h2>
                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                    {film.story}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
                  {film.videoUrl ? (
                    <button
                      type="button"
                      onClick={() => setPlayingId(film.id)}
                      className="justify-center inline-flex items-center gap-2 px-5 py-3 bg-[#C9A46A] text-[#161311] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E5C789] cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{playingId === film.id ? 'Playing Film' : 'Watch Cinema Film'}</span>
                    </button>
                  ) : (
                    <a
                      href={film.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="justify-center inline-flex items-center gap-2 px-5 py-3 bg-[#C9A46A] text-[#161311] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E5C789]"
                    >
                      <Film className="w-4 h-4" />
                      <span>Watch on Instagram</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="justify-center inline-flex items-center gap-2 px-5 py-3 border border-white/25 text-xs uppercase tracking-[0.16em] text-white hover:border-[#E5C789] cursor-pointer"
                  >
                    <span>Inquire for Film</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
