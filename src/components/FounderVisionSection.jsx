import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function FounderVisionSection({ onNavigate }) {
  return (
    <section
      id="founder-vision"
      className="py-14 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Portrait Column */}
        <div className="lg:col-span-5 relative max-w-[340px] sm:max-w-md mx-auto lg:max-w-none w-full">
          <div className="relative aspect-[3/4] rounded-none overflow-hidden shadow-2xl border-2 border-[#C9A46A]/40 bg-[#1E1A17] group">
            <img
              src="/images/founder-saurabh.jpg"
              width={933}
              height={1400}
              onError={(e) => {
                e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
              }}
              alt="Saurabh Kashyap - Founder & Lead Photographer"
              loading="lazy"
              className="w-full h-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-white">
              <p className="font-serif text-2xl sm:text-3xl font-light tracking-wide">
                {STUDIO_INFO.founder}
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#E5C789] mt-1">
                {STUDIO_INFO.founderRole}
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Copy Column */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 sm:w-10 h-[1px] bg-[#C9A46A] shrink-0" />
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C9A46A]">
              Founder&apos;s Vision &bull; {STUDIO_INFO.name}
            </p>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2C2420] leading-tight">
            Crafting Timeless Legacies{' '}
            <span className="italic font-normal text-[#C9A46A]">Through Our Lens</span>
          </h2>

          <blockquote className="border-l-2 border-[#C9A46A] pl-4 sm:pl-5 py-1 font-serif italic text-lg sm:text-2xl text-[#3D342E] leading-relaxed">
            &ldquo;Weddings are made of fleeting moments. We photograph and film them as they
            unfold—preserving the sacred heritage and unspoken emotions that become your
            family&apos;s timeless heirlooms.&rdquo;
          </blockquote>

          <div className="space-y-3.5 sm:space-y-4 text-sm sm:text-base text-[#7A6F68] font-light leading-relaxed">
            <p>
              At <strong className="font-medium text-[#3D342E]">{STUDIO_INFO.name}</strong>,
              rooted in Muzaffarpur, Bihar and traveling across Patna, Pan-India, and
              destination wedding venues, our philosophy celebrates authenticity. From the
              vibrant laughter of Haldi mornings to the quiet tears of Vidaai and the royal
              grandeur of Vivaah vows, every celebration is framed with cinema artistry.
            </p>
            <p>
              With dedicated storytelling channels across both{' '}
              <a
                href={STUDIO_INFO.instagramAccounts[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2C2420] underline decoration-[#C9A46A]/60 hover:text-[#C9A46A] font-normal break-words"
              >
                @saurabh_kashyap_photography
              </a>{' '}
              for fine-art still portraits and{' '}
              <a
                href={STUDIO_INFO.instagramAccounts[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2C2420] underline decoration-[#C9A46A]/60 hover:text-[#C9A46A] font-normal break-words"
              >
                @saurabhkashyapfilms
              </a>{' '}
              for handcrafted cinema films, we deliver stories that feel deeply personal decades
              from today.
            </p>
          </div>

          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3D342E] text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9A46A] hover:text-[#161311] transition-colors cursor-pointer"
            >
              <span>Our Studio Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={STUDIO_INFO.instagramAccounts[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3.5 border border-[#E7DDD3] bg-white text-xs uppercase tracking-[0.15em] text-[#3D342E] hover:border-[#C9A46A] hover:text-[#C9A46A] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C9A46A] shrink-0" />
              <span className="truncate">@saurabh_kashyap_photography</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
