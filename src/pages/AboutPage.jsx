import React from 'react';
import { Camera, Film, HeartHandshake, MapPin, Instagram } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-14 sm:mb-20">
        <div className="lg:col-span-5 max-w-[340px] sm:max-w-md mx-auto lg:max-w-none w-full">
          <div className="aspect-[3/4] border-2 border-[#C9A46A]/40 overflow-hidden shadow-2xl bg-[#1E1A17]">
            <img
              src="/images/founder-saurabh.jpg"
              width={933}
              height={1400}
              onError={(e) => {
                e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
              }}
              alt="Saurabh Kashyap"
              loading="lazy"
              className="w-full h-full object-cover object-[50%_15%]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 sm:w-10 h-[1px] bg-[#C9A46A]" />
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.25em] text-[#C9A46A] font-semibold">
              About The Studio
            </p>
          </div>
          <h1 className="font-serif text-3xl sm:text-6xl font-light text-[#2C2420] leading-tight">
            {STUDIO_INFO.name}
          </h1>
          <p className="text-sm sm:text-base text-[#7A6F68] font-light leading-relaxed">
            Founded by <strong className="font-medium text-[#3D342E]">Saurabh Kashyap</strong>{' '}
            in Muzaffarpur, Bihar, our studio bridges soulful regional heritage with refined
            fine-art photography and cinema films. Whether it is an intimate courtyard ceremony
            in Bihar or a multi-day royal destination celebration across India, we work quietly
            and observantly so real emotions unfold naturally.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-1 sm:pt-2">
            {STUDIO_INFO.instagramAccounts.map((acc) => (
              <a
                key={acc.id}
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white border border-[#E7DDD3] hover:border-[#C9A46A] transition-colors space-y-1.5"
              >
                <div className="flex items-center gap-2 text-[#2C2420] font-medium text-xs sm:text-sm">
                  <Instagram className="w-4 h-4 text-[#C9A46A] shrink-0" />
                  <span className="truncate">{acc.handle}</span>
                </div>
                <p className="text-xs text-[#7A6F68] font-light">{acc.description}</p>
              </a>
            ))}
          </div>

          <div className="pt-2 sm:pt-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#3D342E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C9A46A] hover:text-[#161311] transition-colors cursor-pointer"
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {[
          {
            icon: Camera,
            title: 'Fine-Art Stills',
            text: 'Editorial wedding portraits and candid family moments graded in timeless film tones.',
          },
          {
            icon: Film,
            title: 'Cinema Films',
            text: 'Story-driven wedding trailers & feature films crafted under @saurabhkashyapfilms.',
          },
          {
            icon: HeartHandshake,
            title: 'Heritage Respect',
            text: 'Deep familiarity with traditional rituals—from Matkor and Haldi to Vidaai.',
          },
          {
            icon: MapPin,
            title: 'Pan-India Travel',
            text: 'Based in Sikandarpur, Muzaffarpur and available across Patna & destination venues.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="p-5 sm:p-6 bg-white border border-[#E7DDD3] space-y-2.5 sm:space-y-3"
            >
              <Icon className="w-5 h-5 text-[#C9A46A]" />
              <h2 className="font-serif text-xl sm:text-2xl font-light text-[#2C2420]">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#7A6F68] font-light leading-relaxed">
                {pillar.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
