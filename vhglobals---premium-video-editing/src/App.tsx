import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Workflow from './components/Workflow';
import StyleShowcase from './components/StyleShowcase';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookCallModal from './components/BookCallModal';
import NichePage from './components/NichePage';
import { NicheId } from './types';
import { getNicheFromLocation, NICHE_ROUTE_MAP } from './data/niches';

const DEFAULT_TITLE = 'VHGLOBALS | Premium Video Editing Agency';

export default function App() {
  const [activeNiche, setActiveNiche] = useState<NicheId | null>(() => getNicheFromLocation());

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    nicheId?: string;
    sourceContext?: string;
  }>({
    isOpen: false,
    nicheId: 'real-estate',
    sourceContext: ''
  });

  useEffect(() => {
    const syncTitle = (niche: NicheId | null) => {
      if (niche && NICHE_ROUTE_MAP[niche]) {
        document.title = NICHE_ROUTE_MAP[niche].seoTitle;
      } else {
        document.title = DEFAULT_TITLE;
      }
    };

    syncTitle(activeNiche);
  }, [activeNiche]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveNiche(getNicheFromLocation());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateNiche = useCallback((nicheId: NicheId) => {
    const meta = NICHE_ROUTE_MAP[nicheId];
    if (!meta) return;
    if (window.location.pathname !== meta.htmlPath) {
      window.history.pushState({ nicheId }, '', meta.htmlPath);
    }
    setActiveNiche(nicheId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((sectionHash?: string) => {
    const targetUrl = sectionHash ? `/${sectionHash}` : '/';
    window.history.pushState({ nicheId: null }, '', targetUrl);
    setActiveNiche(null);

    if (sectionHash) {
      const targetId = sectionHash.replace(/^#/, '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenBookCall = (sourceContext?: string, nicheId?: string) => {
    setModalState({
      isOpen: true,
      nicheId: nicheId || activeNiche || 'real-estate',
      sourceContext: sourceContext || 'VHGLOBALS Strategy Session'
    });
  };

  const handleCloseBookCall = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-[#2596be] selection:text-white font-sans">
      {/* Navigation Bar */}
      <Navbar
        onBookCall={handleOpenBookCall}
        activeNiche={activeNiche}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main Content: Either Dedicated Niche Webpage or Main Studio Landing */}
      <main className="flex-grow">
        {activeNiche ? (
          <NichePage
            nicheId={activeNiche}
            onBookCall={handleOpenBookCall}
            onNavigateNiche={handleNavigateNiche}
            onNavigateHome={() => handleNavigateHome()}
          />
        ) : (
          <>
            {/* Hero Section */}
            <Hero onBookCall={handleOpenBookCall} />

            {/* Services & Capabilities Overview */}
            <Services
              onBookCall={handleOpenBookCall}
              onNavigateNiche={handleNavigateNiche}
            />

            {/* Workflow Section */}
            <Workflow onBookCall={handleOpenBookCall} />

            {/* Choose Your Style Section */}
            <StyleShowcase
              onBookCall={handleOpenBookCall}
              onNavigateNiche={handleNavigateNiche}
            />

            {/* Direct Contact & Consultation Section */}
            <ContactSection onBookCall={handleOpenBookCall} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onBookCall={handleOpenBookCall}
        activeNiche={activeNiche}
        onNavigateNiche={handleNavigateNiche}
        onNavigateHome={handleNavigateHome}
      />

      {/* Interactive Discovery Call Booking Dialog */}
      <BookCallModal
        isOpen={modalState.isOpen}
        onClose={handleCloseBookCall}
        preselectedNiche={modalState.nicheId}
        sourceContext={modalState.sourceContext}
      />
    </div>
  );
}
