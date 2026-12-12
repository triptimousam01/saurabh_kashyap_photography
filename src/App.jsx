import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FounderVisionSection from './components/FounderVisionSection';
import SpotlightStrip from './components/SpotlightStrip';
import GalleryWallSection from './components/GalleryWallSection';
import CinemaShowcaseSection from './components/CinemaShowcaseSection';
import InstagramJournalSection from './components/InstagramJournalSection';
import ReserveDatesSection from './components/ReserveDatesSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import MobileBottomBar from './components/MobileBottomBar';

import PortfolioPage from './pages/PortfolioPage';
import FilmsPage from './pages/FilmsPage';
import JournalPage from './pages/JournalPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import { PORTFOLIO_ITEMS } from './data/studioData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [portfolioCategory, setPortfolioCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category) => {
    setPortfolioCategory(category);
    navigateTo('portfolio');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#3D342E]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onNavigate={navigateTo} />
            <FounderVisionSection onNavigate={navigateTo} />
            <SpotlightStrip />
            <GalleryWallSection
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
              onSelectCategory={handleSelectCategory}
            />
            <CinemaShowcaseSection onNavigate={navigateTo} />
            <InstagramJournalSection />
            <ReserveDatesSection />
          </>
        )}

        {activePage === 'portfolio' && (
          <PortfolioPage
            activeCategory={portfolioCategory}
            onSelectCategory={setPortfolioCategory}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}

        {activePage === 'films' && <FilmsPage onNavigate={navigateTo} />}
        {activePage === 'journal' && <JournalPage />}
        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />
      <MobileBottomBar activePage={activePage} onNavigate={navigateTo} />

      <LightboxModal
        items={PORTFOLIO_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
