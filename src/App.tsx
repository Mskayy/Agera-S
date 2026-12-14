import { useCallback, useEffect, useState } from 'react';
import { initSmoothScroll } from './lib/smoothScroll';
import { useMasterScrollTimeline } from './lib/useMasterScrollTimeline';
import { AgeraScene } from './three/AgeraScene';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DesignSection } from './components/DesignSection';
import { PerformanceSection } from './components/PerformanceSection';
import { EngineeringSection } from './components/EngineeringSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const handleLeaveEngineering = useCallback(() => {
    setActiveDetailId(null);
  }, []);

  useEffect(() => {
    const cleanupLenis = initSmoothScroll();
    return cleanupLenis;
  }, []);

  useMasterScrollTimeline(handleLeaveEngineering, setIsDarkTheme);

  return (
    <>
      {/* Fixed studio backgrounds: pure light base + ScrollTrigger-scrubbed dark overlay */}
      <div
        id="theme-bg-light"
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[#fafafa]"
      />
      <div
        id="theme-bg-dark"
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[#08080a] opacity-0 pointer-events-none"
      />
      <div
        id="studio-dark-vignette"
        aria-hidden="true"
        className="fixed inset-0 z-0 opacity-0 pointer-events-none bg-radial from-white/[0.045] via-transparent to-black/75"
      />

      {/* Persistent 3D Koenigsegg Agera S Canvas at z-index: 0 */}
      <AgeraScene />

      {/* Floating iPhone-style Glass Navigation outside Canvas stacking context */}
      <Navbar isDark={isDarkTheme} />

      {/* Five Full-Screen Storytelling Sections */}
      <main id="scroll-story" className="relative z-10">
        <HeroSection />
        <DesignSection />
        <PerformanceSection />
        <EngineeringSection
          activeDetailId={activeDetailId}
          onSelectDetail={setActiveDetailId}
        />
        <ContactSection />
      </main>
    </>
  );
}

export default App;
