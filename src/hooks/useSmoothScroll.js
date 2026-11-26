import {useEffect} from 'react';
import Lenis from 'lenis';

export const useSmoothScroll = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return undefined;

    const isTouch = window.matchMedia(
      '(hover: none), (pointer: coarse)'
    ).matches;

    const lenis = new Lenis({
      // Чуть быстрее, чем на референсе (там lerp .07 / duration 1.2)
      lerp: 0.12,
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !isTouch,
      wheelMultiplier: 1,
      touchMultiplier: isTouch ? 2 : 1.5,
    });

    let rafId;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
};
