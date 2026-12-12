import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Instagram } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);

  useEffect(() => {
    if (currentIndex === null || currentIndex < 0) return;

    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || currentIndex < 0 || !items[currentIndex]) return null;

  const item = items[currentIndex];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || items.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        onNavigate((currentIndex + 1) % items.length);
      } else {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 w-10 h-10 sm:w-11 sm:h-11 border border-white/25 bg-black/70 text-white hover:border-[#C9A46A] hover:text-[#E5C789] flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 bg-black/60 text-white hover:border-[#C9A46A] hover:text-[#E5C789] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % items.length);
            }}
            aria-label="Next image"
            className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 bg-black/60 text-white hover:border-[#C9A46A] hover:text-[#E5C789] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="max-w-5xl w-full flex flex-col items-center gap-3 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[68vh] sm:max-h-[76vh] w-full flex items-center justify-center bg-[#161311] border border-[#C9A46A]/30 p-1">
          <img
            src={item.image}
            width={item.width || 1200}
            height={item.height || 900}
            alt={item.title}
            className="max-h-[66vh] sm:max-h-[74vh] w-auto h-auto max-w-full object-contain"
          />
        </div>

        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-white px-1">
          <div>
            <p className="font-serif text-xl sm:text-2xl font-light text-[#F3D393]">
              {item.title}
            </p>
            <p className="text-xs text-white/70 font-light mt-0.5">{item.caption}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-white/75">
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C9A46A]" />
                {item.location}
              </span>
            )}
            {item.account && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#C9A46A]/40 text-[#E5C789]">
                <Instagram className="w-3 h-3" />
                {item.account}
              </span>
            )}
          </div>
        </div>

        {/* Mobile Prev / Swipe / Next Bar */}
        {items.length > 1 && (
          <div className="sm:hidden w-full flex items-center justify-between pt-2 border-t border-white/15 text-xs text-white/75">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              className="inline-flex items-center gap-1 px-3 py-2 border border-white/20"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
              {currentIndex + 1} / {items.length} &bull; Swipe
            </span>
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              className="inline-flex items-center gap-1 px-3 py-2 border border-white/20"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
