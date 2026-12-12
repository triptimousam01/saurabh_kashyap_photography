import React from 'react';
import { Maximize2 } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/studioData';

const CATEGORY_PORTALS = [
  {
    category: 'Wedding',
    subtitle: 'Timeless Vows',
    image: '/images/wedding-crimson-dupatta-portrait.jpg',
  },
  {
    category: 'Candid',
    subtitle: 'Unscripted Moments',
    image: '/images/candid-sheer-veil-glance.jpg',
  },
  {
    category: 'Engagement',
    subtitle: 'The Beginning',
    image: '/images/engagement-close-embrace.jpg',
  },
  {
    category: 'Mehndi & Details',
    subtitle: 'Henna & Heirloom Gold',
    image: '/images/details-kundan-mehndi-macro.jpg',
  },
];

export default function GalleryWallSection({ onOpenLightbox, onSelectCategory }) {
  const galleryPhotos = PORTFOLIO_ITEMS.slice(0, 6);

  return (
    <section className="py-14 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Editorial Section Heading */}
      <div className="text-center max-w-5xl mx-auto mb-8 sm:mb-14">
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 w-full max-w-full px-2">
          <div className="w-6 sm:w-16 h-[1px] bg-[#C9A46A]/40 shrink-0" />
          <p className="text-[9px] min-[390px]:text-[10px] sm:text-xs font-semibold text-[#C9A46A] tracking-[0.15em] sm:tracking-[0.25em] uppercase text-center truncate max-w-[80vw]">
            Heritage &amp; Artistry &bull; Saurabh Kashyap
          </p>
          <div className="w-6 sm:w-16 h-[1px] bg-[#C9A46A]/40 shrink-0" />
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2C2420] leading-tight">
          Cinematic Wedding{' '}
          <span className="italic font-normal text-[#C9A46A]">Gallery</span>
        </h2>

        <p className="mt-3 sm:mt-4 text-[#7A6F68] text-xs sm:text-base font-light tracking-wide max-w-2xl mx-auto">
          Preserving raw emotions, sacred heritage rituals, and timeless romance across
          Muzaffarpur, Patna, Bihar &amp; Destination Weddings.
        </p>
      </div>

      {/* Symmetrical Bento Mosaic across Mobile (2-col), Tablet (3-col), and Desktop (5-col) */}
      <div className="w-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 items-stretch">
          {/* Tile 1: Wide 16:9 feature on mobile (landscape), square on sm/lg */}
          <PhotoTile
            item={galleryPhotos[0]}
            onClick={() => onOpenLightbox(0)}
            aspectClass="aspect-video sm:aspect-square"
            extraClass="col-span-2 sm:col-span-1 order-1 lg:order-none"
          />

          {/* Tile 2: Portal - Wedding */}
          <CategoryPortalTile
            portal={CATEGORY_PORTALS[0]}
            onClick={() => onSelectCategory(CATEGORY_PORTALS[0].category)}
            extraClass="order-2 lg:order-none"
          />

          {/* Tile 3: Photo */}
          <PhotoTile
            item={galleryPhotos[1]}
            onClick={() => onOpenLightbox(1)}
            extraClass="order-3 lg:order-none"
          />

          {/* Tile 4: Portal - Candid */}
          <CategoryPortalTile
            portal={CATEGORY_PORTALS[1]}
            onClick={() => onSelectCategory(CATEGORY_PORTALS[1].category)}
            extraClass="order-4 lg:order-none"
          />

          {/* Tile 5: Photo */}
          <PhotoTile
            item={galleryPhotos[2]}
            onClick={() => onOpenLightbox(2)}
            extraClass="order-5 lg:order-none"
          />

          {/* Tile 6: Photo */}
          <PhotoTile
            item={galleryPhotos[3]}
            onClick={() => onOpenLightbox(3)}
            extraClass="order-7 sm:order-6 lg:order-none"
          />

          {/* Tile 7: Photo */}
          <PhotoTile
            item={galleryPhotos[4]}
            onClick={() => onOpenLightbox(4)}
            extraClass="order-8 sm:order-7 lg:order-none"
          />

          {/* Tile 8: Centerpiece Quote Tile ("Framed") - Full banner on mobile & tablet, center square on desktop */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 py-7 px-5 sm:py-8 lg:p-5 lg:aspect-square bg-[#1E1A17] border border-[#C9A46A]/40 flex flex-col items-center justify-center text-center shadow-md order-6 sm:order-10 lg:order-none">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#C9A46A] mb-1.5 sm:mb-2">
              Heirloom Standard
            </span>
            <h3 className="font-serif text-2xl sm:text-2xl font-light text-white leading-snug max-w-xs">
              the images that end up{' '}
              <span className="italic text-[#E5C789] font-normal">&ldquo;Framed&rdquo;</span>{' '}
              on family walls
            </h3>
            <div className="w-10 h-[1px] bg-[#C9A46A]/60 mt-3 sm:mt-4" />
          </div>

          {/* Tile 9: Portal - Engagement */}
          <CategoryPortalTile
            portal={CATEGORY_PORTALS[2]}
            onClick={() => onSelectCategory(CATEGORY_PORTALS[2].category)}
            extraClass="order-9 sm:order-8 lg:order-none"
          />

          {/* Tile 10: Portal - Mehndi & Details */}
          <CategoryPortalTile
            portal={CATEGORY_PORTALS[3]}
            onClick={() => onSelectCategory(CATEGORY_PORTALS[3].category)}
            extraClass="order-10 sm:order-9 lg:order-none"
          />
        </div>
      </div>
    </section>
  );
}

function PhotoTile({ item, onClick, aspectClass = 'aspect-square', extraClass = '' }) {
  if (!item) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${aspectClass} relative overflow-hidden bg-[#1E1A17] shadow-sm cursor-pointer group select-none text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46A] ${extraClass}`}
    >
      <img
        src={item.image}
        width={item.width}
        height={item.height}
        onError={(e) => {
          e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
        }}
        alt={item.title}
        loading="lazy"
        className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-700 ease-out`}
      />
      {/* Mobile-friendly subtle expand indicator + desktop hover overlay */}
      <div className="absolute top-2.5 right-2.5 md:hidden w-7 h-7 rounded-full bg-black/55 border border-[#C9A46A]/50 text-[#F3D393] flex items-center justify-center">
        <Maximize2 className="w-3.5 h-3.5" />
      </div>
      <div className="hidden md:flex absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-col items-center justify-center p-3 text-center">
        <div className="w-9 h-9 rounded-full bg-black/60 border border-[#C9A46A]/50 text-[#F3D393] flex items-center justify-center backdrop-blur-md shadow-lg group-hover:scale-110 transition-transform mb-2">
          <Maximize2 className="w-4 h-4" />
        </div>
        <span className="font-serif text-sm text-white tracking-wide">{item.title}</span>
      </div>
    </button>
  );
}

function CategoryPortalTile({ portal, onClick, extraClass = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`aspect-square relative overflow-hidden bg-[#1E1A17] shadow-sm group cursor-pointer block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46A] ${extraClass}`}
    >
      <img
        src={portal.image}
        width={1067}
        height={1600}
        onError={(e) => {
          e.currentTarget.src = '/images/details-kundan-mehndi-macro.jpg';
        }}
        alt={portal.category}
        loading="lazy"
        className="w-full h-full object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 group-hover:via-black/50 transition-colors" />
      <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-end text-white">
        <span className="text-[9px] sm:text-[10px] text-[#E5C789] tracking-[0.16em] sm:tracking-[0.2em] uppercase truncate">
          &#10070; {portal.subtitle}
        </span>
        <h3 className="font-serif text-lg sm:text-2xl font-light text-white mt-0.5 group-hover:text-[#F3D393] transition-colors leading-tight">
          {portal.category}
        </h3>
      </div>
    </button>
  );
}
