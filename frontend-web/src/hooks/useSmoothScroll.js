import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '../lib/gsap';

// Lenis driven by the GSAP ticker. Disabled entirely under prefers-reduced-motion.
export default function useSmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = null;

    const start = () => {
      const lenis = new Lenis({ duration: 1.1 });
      const onTick = (time) => lenis.raf(time * 1000);

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(onTick);
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        cleanup = null;
      };
    };

    const sync = () => {
      cleanup?.();
      if (!mq.matches) start();
    };

    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      cleanup?.();
    };
  }, []);
}