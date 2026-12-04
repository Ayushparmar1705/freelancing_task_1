import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

let activeLenis = null;

/**
 * Resets both native window scroll and any active Lenis smooth-scroll instance to the top.
 */
export function resetScrollToTop() {
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo(0, 0);
  }
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  }
}

export default function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      respectReducedMotion: false,
    });

    activeLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);
}
