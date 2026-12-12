import React from 'react';
import { JOURNAL_STORIES, STUDIO_INFO } from '../data/studioData';
import InstagramJournalSection from '../components/InstagramJournalSection';

export default function JournalPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-10">
      {/* Editorial Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#E7DDD3]">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-2.5 sm:mb-3">
            <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C9A46A] font-semibold">
              Editorial Notes &bull; {STUDIO_INFO.name}
            </p>
            <span className="w-7 sm:w-10 h-[1px] bg-[#C9A46A]/60" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#2C2420]">
            Stories &amp;{' '}
            <span className="italic text-[#C9A46A] font-normal">Journal</span>
          </h1>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-[#7A6F68] font-light">
            Reflections on Indian wedding rituals, natural light storytelling, and timeless
            cinematography.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {JOURNAL_STORIES.map((story) => (
            <article
              key={story.id}
              className="bg-white border border-[#E7DDD3] overflow-hidden shadow-sm flex flex-col"
            >
              <div className="aspect-[3/2] bg-[#1E1A17] overflow-hidden">
                <img
                  src={story.image}
                  width={story.width}
                  height={story.height}
                  onError={(e) => {
                    e.currentTarget.src = '/images/spotlight-couple-warmth.jpg';
                  }}
                  alt={story.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_28%] hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A46A] font-semibold">
                    {story.date} &bull; {story.readTime}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-light text-[#2C2420] mt-2 leading-snug">
                    {story.title}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#7A6F68] font-light leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dual Instagram Journal */}
      <InstagramJournalSection />
    </div>
  );
}
