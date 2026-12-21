import { useLayoutEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '../../lib/gsap';
import useReducedMotion from '../../hooks/useReducedMotion';

// Word-by-word blur reveal. Screen readers get the plain text via sr-only.
export default function BlurText({ text, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const words = text.split(' ');

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blur-word',
        { opacity: 0, y: 14, filter: 'blur(10px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: DURATION,
          ease: EASE,
          stagger: 0.07,
          delay: 0.1,
          clearProps: 'filter',
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="blur-word inline-block">{word}</span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </span>
  );
}