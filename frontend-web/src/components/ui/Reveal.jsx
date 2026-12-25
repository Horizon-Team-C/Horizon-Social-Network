import { useLayoutEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '../../lib/gsap';
import useReducedMotion from '../../hooks/useReducedMotion';

/**
 * Fades + gently translates its children in when they enter the viewport (once).
 * `delay` (ms) staggers siblings. Skipped under prefers-reduced-motion.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION,
        ease: EASE,
        delay: delay / 1000,
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, reduced]);

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
}