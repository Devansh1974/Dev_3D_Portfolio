'use client';
import { useState, useEffect } from 'react';
import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { SECTION_NAMES, SCROLL_PAGES } from '@/lib/constants';

export function useScrollSection() {
  const scroll = useScroll();
  const [activeSection, setActiveSection] = useState(0);

  useFrame(() => {
    const progress = scroll.offset; // 0 to 1
    const sectionIndex = Math.min(
      Math.floor(progress * SCROLL_PAGES),
      SECTION_NAMES.length - 1
    );
    if (sectionIndex !== activeSection) {
      setActiveSection(sectionIndex);
    }
  });

  return { activeSection, sectionName: SECTION_NAMES[activeSection] };
}
