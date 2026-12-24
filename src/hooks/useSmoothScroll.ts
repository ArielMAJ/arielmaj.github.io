import {useEffect} from 'react';

/**
 * Turns on smooth scrolling once the page has loaded. Before that, the browser is putting a reloaded page back where it
 * was, and it would glide there from the top.
 */
export const useSmoothScroll = () => {
  useEffect(() => {
    let frame = 0;
    const enable = () => {
      frame = requestAnimationFrame(() => document.documentElement.setAttribute('data-smooth-scroll', ''));
    };

    if (document.readyState === 'complete') enable();
    else window.addEventListener('load', enable, {once: true});

    return () => {
      window.removeEventListener('load', enable);
      cancelAnimationFrame(frame);
    };
  }, []);
};
