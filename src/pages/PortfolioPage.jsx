import React from 'react';
import { Maximize2, Instagram, MapPin } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, STUDIO_INFO } from '../data/studioData';

export default function PortfolioPage({
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
}) {
  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
          <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C9A46A] font-semibold">
            Curated Stories &bull; {STUDIO_INFO.name}
          </p>
          <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#2C2420]">
          Wedding <span className="italic text-[#C9A46A] font-normal">Portfolio</span>
        </h1>
        <p className="mt-3 sm:mt-4 text-xs sm:text-base text-[#7A6F68] font-light">
          Explore fine-art stills and editorial frames featured across{' '}
          <a
            href={STUDIO_INFO.instagramAccounts[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2C2420] underline decoration-[#C9A46A]"
          >
            @saurabh_kashyap_photography
          </a>{' '}
          and{' '}
          <a
            href={STUDIO_INFO.instagramAccounts[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2C2420] underline decoration-[#C9A46A]"
          >
            @saurabhkashyapfilms
          </a>
          .
        </p>
      </div>

      {/* Category Filter Bar - Horizontal Scrollable on Mobile */}
      <div className="flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 mb-8 sm:mb-12">
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#3D342E] text-white border-[#3D342E]'
                : 'bg-white text-[#3D342E] border-[#E7DDD3] hover:border-[#C9A46A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid: 2 Columns on Mobile, 3 on Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {filtered.map((item) => {
          const globalIndex = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
          return (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(globalIndex)}
              className="group cursor-pointer bg-white border border-[#E7DDD3] hover:border-[#C9A46A] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
            >
              <div className="relative aspect-square sm:aspect-[4/3] bg-[#1E1A17] overflow-hidden">
                <img
                  src={item.image}
                  width={item.width}
                  height={item.height}
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
                  }}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
                />
                <div className="absolute top-2.5 right-2.5 md:hidden w-7 h-7 rounded-full bg-black/55 border border-[#C9A46A]/50 text-[#F3D393] flex items-center justify-center">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
                <div className="hidden md:flex absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-black/70 border border-[#C9A46A]/60 text-[#F3D393] flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-black/65 text-[8px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E5C789] border border-[#C9A46A]/40">
                  {item.category}
                </span>
              </div>

              <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h2 className="font-serif text-base sm:text-2xl font-light text-[#2C2420] group-hover:text-[#C9A46A] transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="hidden sm:block text-xs text-[#7A6F68] font-light mt-1">
                    {item.caption}
                  </p>
                </div>
                <div className="pt-2 sm:pt-3 border-t border-[#E7DDD3] flex items-center justify-between text-[9px] sm:text-[11px] text-[#7A6F68] gap-1">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#C9A46A] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[#3D342E] shrink-0">
                    <Instagram className="w-3 h-3 text-[#C9A46A]" />
                    {item.account}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
