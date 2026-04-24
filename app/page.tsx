'use client';
import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Navbar from '@/components/ui/Navbar';
import SideNav from '@/components/ui/SideNav';
import MobileFallback from '@/components/ui/MobileFallback';

// Dynamic import for 3D scene (no SSR)
const Scene = dynamic(() => import('@/components/3d/Scene'), {
  ssr: false,
  loading: () => null,
});

function useDeviceCheck() {
  const [isMobile, setIsMobile] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const mobile = window.innerWidth < 768;
      const noWebGL = !window.WebGLRenderingContext;
      setIsMobile(mobile || noWebGL);
      setChecked(true);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return { isMobile, checked };
}

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(0);
  const { isMobile, checked } = useDeviceCheck();

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleSectionChange = useCallback((index: number) => {
    setActiveSection(index);
  }, []);

  const handleSideNavClick = useCallback((index: number) => {
    // ScrollControls from drei injects a div with overflow-y: auto
    // We find it by checking computed styles or inline styles
    const scrollContainers = Array.from(document.querySelectorAll('div')).filter(
      (el) => el.style.overflowY === 'auto' || el.style.overflow === 'auto' || window.getComputedStyle(el).overflowY === 'auto'
    );
    
    // Usually it's the only one that actually has a scrollHeight > clientHeight
    const scrollContainer = scrollContainers.find(el => el.scrollHeight > el.clientHeight) || scrollContainers[0];

    if (scrollContainer) {
      // For SCROLL_PAGES = 10, index ranges from 0 to 9.
      // Each page represents 1 clientHeight of scroll.
      const target = index * scrollContainer.clientHeight;
      scrollContainer.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  if (!checked) return null;
  if (isMobile) return <MobileFallback />;

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Fixed canvas layer */}
      <div className="canvas-container">
        <Scene onSectionChange={handleSectionChange} />
      </div>

      {/* UI overlays */}
      {!loading && (
        <>
          <Navbar />
          <SideNav activeSection={activeSection} onSectionClick={handleSideNavClick} />
        </>
      )}
    </>
  );
}
