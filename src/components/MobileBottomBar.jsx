import React from 'react';
import { Camera, Film, Instagram, CalendarCheck } from 'lucide-react';

export default function MobileBottomBar({ activePage, onNavigate }) {
  const items = [
    { id: 'portfolio', label: 'Portfolio', icon: Camera },
    { id: 'films', label: 'Films', icon: Film },
    { id: 'journal', label: 'Instagram', icon: Instagram },
    { id: 'contact', label: 'Book Now', icon: CalendarCheck },
  ];

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#161311]/95 backdrop-blur-md border-t border-[#C9A46A]/35 pb-safe"
    >
      <div className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-2.5 px-1 flex flex-col items-center justify-center gap-1 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                isActive ? 'text-[#E5C789]' : 'text-white/75 active:text-[#E5C789]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#E5C789]' : 'text-[#C9A46A]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
