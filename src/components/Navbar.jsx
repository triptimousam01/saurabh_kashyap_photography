import React, { useState, useEffect } from 'react';
import { Instagram, Menu, X, Film, Camera, CalendarCheck, ChevronRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'films', label: 'Films' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparentHero = activePage === 'home' && !scrolled && !mobileOpen;

  const handleNav = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparentHero
            ? 'bg-gradient-to-b from-black/75 via-black/40 to-transparent py-3 sm:py-4'
            : 'bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E7DDD3] py-2.5 sm:py-3 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A46A] min-w-0 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 border flex items-center justify-center font-serif text-base sm:text-lg tracking-wider transition-colors ${
                  isTransparentHero
                    ? 'border-[#E5C789]/70 text-[#F3D393] bg-black/35'
                    : 'border-[#C9A46A]/60 text-[#2C2420] bg-[#FAF7F2]'
                }`}
              >
                SK
              </div>
              <div className="min-w-0">
                <span
                  className={`block font-serif text-base sm:text-xl tracking-wide leading-none truncate transition-colors ${
                    isTransparentHero ? 'text-white' : 'text-[#2C2420]'
                  }`}
                >
                  Saurabh Kashyap
                </span>
                <span
                  className={`block text-[8px] sm:text-[10px] tracking-[0.22em] sm:tracking-[0.28em] uppercase mt-1 font-medium truncate ${
                    isTransparentHero ? 'text-[#E5C789]' : 'text-[#C9A46A]'
                  }`}
                >
                  Photography &amp; Films
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Nav & Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
              {NAV_ITEMS.map((item) => {
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-3.5 py-2 text-sm font-medium transition-colors relative cursor-pointer ${
                      isTransparentHero
                        ? active
                          ? 'text-[#F3D393]'
                          : 'text-white/90 hover:text-[#F3D393]'
                        : active
                        ? 'text-[#C9A46A]'
                        : 'text-[#3D342E] hover:text-[#C9A46A] hover:bg-[#EFE6DC]/60'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[1px] bg-[#C9A46A]" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Dual Instagram Quick Links (Desktop) */}
            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-[#C9A46A]/30">
              <a
                href={STUDIO_INFO.instagramAccounts[0].url}
                target="_blank"
                rel="noopener noreferrer"
                title="Follow @saurabh_kashyap_photography"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-wider uppercase border transition-all ${
                  isTransparentHero
                    ? 'border-white/25 text-white/90 hover:border-[#E5C789] hover:text-[#F3D393] bg-black/25'
                    : 'border-[#E7DDD3] text-[#3D342E] hover:border-[#C9A46A] hover:text-[#C9A46A] bg-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-[#C9A46A]" />
                <span>Photos</span>
              </a>
              <a
                href={STUDIO_INFO.instagramAccounts[1].url}
                target="_blank"
                rel="noopener noreferrer"
                title="Follow @saurabhkashyapfilms"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-wider uppercase border transition-all ${
                  isTransparentHero
                    ? 'border-white/25 text-white/90 hover:border-[#E5C789] hover:text-[#F3D393] bg-black/25'
                    : 'border-[#E7DDD3] text-[#3D342E] hover:border-[#C9A46A] hover:text-[#C9A46A] bg-white'
                }`}
              >
                <Film className="w-3.5 h-3.5 text-[#C9A46A]" />
                <span>Films</span>
              </a>
            </div>

            {/* Mobile Book Quick Button + Three-Line Hamburger */}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
                isTransparentHero
                  ? 'border-[#E5C789]/70 bg-[#C9A46A] text-[#161311]'
                  : 'border-[#3D342E] bg-[#3D342E] text-white'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
                isTransparentHero
                  ? 'border-white/30 text-white bg-black/35'
                  : 'border-[#E7DDD3] text-[#3D342E] bg-white'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Drawer (rendered outside <header> so fixed inset-0 always fills viewport) */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[45] bg-[#FAF7F2] overflow-y-auto pt-20 pb-10 px-5 flex flex-col justify-between gap-6"
          role="dialog"
          aria-label="Mobile Navigation Menu"
        >
          <div className="space-y-6">
            {/* All Top Navigation Buttons: Home, Portfolio, Films, Journal, About, Contact */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A46A] font-semibold mb-2 px-1">
                Menu Navigation
              </p>
              <nav className="flex flex-col border border-[#E7DDD3] bg-white divide-y divide-[#E7DDD3]">
                {NAV_ITEMS.map((item) => {
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full text-left px-4 py-3.5 text-lg font-serif tracking-wide transition-colors flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-[#3D342E] text-[#F3D393] font-medium'
                          : 'text-[#2C2420] hover:bg-[#EFE6DC]/60 active:bg-[#EFE6DC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${active ? 'text-[#E5C789]' : 'text-[#C9A46A]'}`}
                      />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Photos & Films Quick Pill Buttons (matching desktop top bar) */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={STUDIO_INFO.instagramAccounts[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 bg-white border border-[#E7DDD3] text-xs uppercase tracking-[0.16em] text-[#2C2420] font-medium active:bg-[#EFE6DC]"
              >
                <Camera className="w-4 h-4 text-[#C9A46A]" />
                <span>Photos</span>
              </a>
              <a
                href={STUDIO_INFO.instagramAccounts[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 bg-white border border-[#E7DDD3] text-xs uppercase tracking-[0.16em] text-[#2C2420] font-medium active:bg-[#EFE6DC]"
              >
                <Film className="w-4 h-4 text-[#C9A46A]" />
                <span>Films</span>
              </a>
            </div>

            {/* Official Instagram Links */}
            <div className="pt-4 border-t border-[#E7DDD3] space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A6F68] font-semibold">
                Official Instagram Handles
              </p>
              {STUDIO_INFO.instagramAccounts.map((acc) => (
                <a
                  key={acc.id}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 bg-white border border-[#E7DDD3] text-xs sm:text-sm text-[#2C2420] active:bg-[#EFE6DC]"
                >
                  <span className="inline-flex items-center gap-2.5 font-medium truncate">
                    <Instagram className="w-4 h-4 text-[#C9A46A] shrink-0" />
                    <span className="truncate">{acc.handle}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#C9A46A] shrink-0 ml-2">
                    {acc.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7DDD3] text-center text-xs text-[#7A6F68] pb-safe">
            <p>{STUDIO_INFO.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
