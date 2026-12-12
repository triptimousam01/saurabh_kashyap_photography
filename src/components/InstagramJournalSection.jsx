import React, { useState, useEffect } from 'react';
import {
  Instagram,
  Heart,
  MessageCircle,
  MapPin,
  Film,
  ExternalLink,
  X,
} from 'lucide-react';
import { INSTAGRAM_POSTS, STUDIO_INFO } from '../data/studioData';

export default function InstagramJournalSection() {
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    if (activePost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePost]);

  useEffect(() => {
    if (!activePost?.instagramPostUrl) return;
    const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
    if (existing) {
      if (window.instgrm?.Embeds) window.instgrm.Embeds.process();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => {
      if (window.instgrm?.Embeds) window.instgrm.Embeds.process();
    };
    document.body.appendChild(script);
  }, [activePost]);

  const filteredPosts =
    selectedAccount === 'all'
      ? INSTAGRAM_POSTS
      : INSTAGRAM_POSTS.filter((p) => p.account === selectedAccount);

  return (
    <section className="py-14 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-7 sm:mb-10 gap-5 sm:gap-6">
        <div className="text-left max-w-2xl">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
            <div className="w-6 sm:w-12 h-[1px] bg-[#C9A46A]/60 shrink-0" />
            <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#C9A46A] truncate">
              @saurabh_kashyap_photography &amp; @saurabhkashyapfilms
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2C2420] leading-tight">
            Follow Our{' '}
            <span className="italic font-normal text-[#C9A46A]">Instagram Journal</span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-base text-[#7A6F68] font-light leading-relaxed">
            Behind-the-scenes moments, fresh wedding reels, and authentic heritage
            celebrations shared daily across our photography &amp; cinema Instagram handles.
          </p>
        </div>

        {/* Dual Follow CTAs */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {STUDIO_INFO.instagramAccounts.map((acc) => (
            <a
              key={acc.id}
              href={acc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 bg-white border border-[#E7DDD3] hover:border-[#C9A46A] text-xs font-medium text-[#2C2420] hover:text-[#C9A46A] shadow-sm transition-all"
            >
              <Instagram className="w-4 h-4 text-[#C9A46A] shrink-0" />
              <span className="truncate">Follow {acc.handle}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Horizontal Scrollable Account Filter Tabs */}
      <div className="pb-5 sm:pb-8 mb-6 sm:mb-8 border-b border-[#E7DDD3]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
          {[
            { key: 'all', label: 'All Feeds' },
            {
              key: '@saurabh_kashyap_photography',
              label: '@saurabh_kashyap_photography',
            },
            {
              key: '@saurabhkashyapfilms',
              label: '@saurabhkashyapfilms',
            },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedAccount(tab.key)}
              className={`whitespace-nowrap shrink-0 px-4 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer border ${
                selectedAccount === tab.key
                  ? 'bg-[#3D342E] text-white border-[#3D342E]'
                  : 'bg-[#FAF7F2] text-[#3D342E] border-[#E7DDD3] hover:border-[#C9A46A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile 2-Column Instagram Grid | Desktop 4-Column Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group cursor-pointer bg-white border border-[#E7DDD3] hover:border-[#C9A46A] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col overflow-hidden"
          >
            <div className="relative aspect-square overflow-hidden bg-[#1E1A17]">
              <img
                src={post.image}
                width={post.width || 1024}
                height={post.height || 1024}
                onError={(e) => {
                  e.currentTarget.src = '/images/hero-bridal-jhumka.jpg';
                }}
                alt={post.title}
                loading="lazy"
                className={`w-full h-full object-cover ${post.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              {/* Top Handle & Reel Badges */}
              <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1.5">
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-black/65 backdrop-blur-md border border-[#C9A46A]/40 text-[8px] sm:text-[10px] text-[#F3D393] tracking-wide truncate max-w-[78%]">
                  {post.account}
                </span>
                {post.isReel && (
                  <span className="w-6 h-6 sm:w-7 sm:h-7 bg-black/65 border border-white/20 text-white flex items-center justify-center shrink-0">
                    <Film className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5C789]" />
                  </span>
                )}
              </div>

              {/* Bottom Overlay Details */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 text-white">
                <p className="inline-flex items-center gap-1 text-[8px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E5C789] truncate max-w-full">
                  <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">{post.location}</span>
                </p>
                <h3 className="font-serif text-sm sm:text-xl font-light text-white mt-0.5 leading-snug line-clamp-1">
                  {post.title}
                </h3>
              </div>
            </div>

            <div className="px-2.5 py-2.5 sm:p-4 flex items-center justify-between text-[10px] sm:text-xs text-[#7A6F68] bg-[#FAF7F2]">
              <div className="flex items-center gap-2.5 sm:gap-4">
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A46A]" />
                  {post.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C9A46A]" />
                  {post.comments}
                </span>
              </div>
              <a
                href={post.accountUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[9px] sm:text-[11px] uppercase tracking-wider text-[#3D342E] hover:text-[#C9A46A] font-medium shrink-0"
              >
                <span className="hidden sm:inline">Open IG</span>
                <span className="sm:hidden">IG</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Post Detail / Official Embed Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-w-3xl w-full max-h-[90dvh] overflow-y-auto bg-[#FAF7F2] border border-[#C9A46A]/50 shadow-2xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#161311] min-h-[240px] sm:min-h-[300px] flex items-center justify-center">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close modal"
                className="md:hidden absolute top-3 right-3 z-10 w-9 h-9 bg-black/70 border border-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              {activePost.instagramPostUrl ? (
                <div className="p-3 w-full max-h-[60vh] md:max-h-[75vh] overflow-y-auto bg-white">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={activePost.instagramPostUrl}
                    data-instgrm-version="14"
                    style={{ width: '100%', margin: 0 }}
                  />
                </div>
              ) : (
                <img
                  src={activePost.image}
                  width={activePost.width || 1024}
                  height={activePost.height || 1024}
                  alt={activePost.title}
                  className="w-full h-auto max-h-[55vh] md:max-h-[75vh] object-contain"
                />
              )}
            </div>

            <div className="p-5 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A46A] font-semibold break-all">
                      {activePost.account}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#2C2420] mt-1">
                      {activePost.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Close modal"
                    className="hidden md:flex p-1.5 border border-[#E7DDD3] text-[#3D342E] hover:border-[#C9A46A] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="inline-flex items-center gap-1.5 text-xs text-[#7A6F68] mt-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A46A]" />
                  {activePost.location}
                </p>

                <p className="mt-4 text-sm text-[#3D342E] font-light leading-relaxed">
                  {activePost.caption}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E7DDD3]">
                <a
                  href={activePost.instagramPostUrl || activePost.accountUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#3D342E] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#C9A46A] hover:text-[#161311] transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span className="truncate">View on {activePost.account}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
