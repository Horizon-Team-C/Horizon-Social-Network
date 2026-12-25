import { flushSync } from 'react-dom';

/**
 * Runs a state update inside a View Transition so the auth card morphs
 * between pages. direction: 'forward' | 'back' (controls slide direction).
 * Falls back to a plain update when unsupported or under reduced motion.
 */
export function withViewTransition(update, direction = 'forward') {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !document.startViewTransition) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.authDir = direction;

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });
  transition.finished.finally(() => {
    delete root.dataset.authDir;
  });
}