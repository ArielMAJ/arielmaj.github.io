import {useEffect, useState} from 'react';

import {SectionId} from '../data/content';

/** How far down the screen a section has to reach to become the current one */
const READING_LINE = 0.3;

/**
 * Tells which section is being read: the last one that started above the reading line. It doesn't depend on how tall
 * a section is, so it also works for the ones that are much taller than the screen.
 */
export const useCurrentSection = (sections: SectionId[]): SectionId | null => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const {scrollHeight} = document.documentElement;
      const isAtTheEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
      // The last section may be too short to reach the line
      const current = isAtTheEnd
        ? sections[sections.length - 1]
        : sections.findLast(section => {
            const element = document.getElementById(section);
            return element && element.getBoundingClientRect().top <= window.innerHeight * READING_LINE;
          });
      setCurrentSection(current ?? null);
    };
    const handleChange = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    handleChange();
    window.addEventListener('scroll', handleChange, {passive: true});
    window.addEventListener('resize', handleChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleChange);
      window.removeEventListener('resize', handleChange);
    };
  }, [sections]);

  return currentSection;
};
