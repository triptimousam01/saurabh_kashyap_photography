import React from 'react';
import { Instagram, Star, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function Footer({ onNavigate, onSelectCategory }) {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#E7DDD3] pt-14 sm:pt-16 pb-24 md:pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 pb-10 sm:pb-12 border-b border-[#E7DDD3]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus:outline-none cursor-pointer"
            >
              <span className="font-serif text-2xl sm:text-3xl font-light text-[#2C2420] block">
                {STUDIO_INFO.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A46A] font-semibold block mt-1">
                Wedding Photography &amp; Cinema Films
              </span>
            </button>

            <p className="text-sm text-[#7A6F68] max-w-sm leading-relaxed font-light">
              Luxury wedding photography and fine-art cinematography studio based in
              Muzaffarpur, Bihar—capturing timeless stories across Patna, Pan-India, and
              destination wedding venues.
            </p>

            {/* Rating & Dual Instagram Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E7DDD3] text-xs shadow-sm">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-medium text-[#2C2420]">5.0 Client Rated</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 pt-2">
              {STUDIO_INFO.instagramAccounts.map((acc) => (
                <a
                  key={acc.id}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between sm:justify-start gap-1.5 px-3 py-2 bg-white border border-[#E7DDD3] hover:border-[#C9A46A] text-xs text-[#3D342E] hover:text-[#C9A46A] transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Instagram className="w-3.5 h-3.5 text-[#C9A46A] shrink-0" />
                    <span className="truncate">{acc.handle}</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 opacity-60 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation + Specializations side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            <div>
              <h4 className="font-serif text-lg font-normal text-[#2C2420] mb-3 sm:mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#7A6F68] font-light">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'portfolio', label: 'Portfolio' },
                  { id: 'films', label: 'Films' },
                  { id: 'journal', label: 'Journal' },
                  { id: 'about', label: 'About' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="hover:text-[#C9A46A] transition-colors cursor-pointer py-0.5"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-normal text-[#2C2420] mb-3 sm:mb-4">
                Specializations
              </h4>
              <ul className="space-y-2.5 text-sm text-[#7A6F68] font-light">
                {[
                  { label: 'Wedding Photography', cat: 'Wedding' },
                  { label: 'Fine-Art Candid', cat: 'Candid' },
                  { label: 'Engagement & Pre-Wed', cat: 'Engagement' },
                  { label: 'Mehndi & Details', cat: 'Mehndi & Details' },
                ].map((spec) => (
                  <li key={spec.label}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(spec.cat)}
                      className="hover:text-[#C9A46A] transition-colors text-left cursor-pointer py-0.5"
                    >
                      {spec.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('films')}
                    className="hover:text-[#C9A46A] transition-colors cursor-pointer py-0.5"
                  >
                    Wedding Films
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-normal text-[#2C2420] mb-3 sm:mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[#7A6F68] font-light">
              <li>{STUDIO_INFO.address}</li>
              {STUDIO_INFO.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="hover:text-[#C9A46A]">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="hover:text-[#C9A46A] break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3D342E] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#C9A46A] hover:text-[#161311] transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A6F68] font-light text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p className="break-words">
            <a
              href={STUDIO_INFO.instagramAccounts[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3D342E] hover:text-[#C9A46A]"
            >
              @saurabh_kashyap_photography
            </a>{' '}
            &bull;{' '}
            <a
              href={STUDIO_INFO.instagramAccounts[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3D342E] hover:text-[#C9A46A]"
            >
              @saurabhkashyapfilms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
