import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registered once, on first import.
gsap.registerPlugin(ScrollTrigger);

// One easing and duration for every reveal on the site.
export const EASE = 'power3.out';
export const DURATION = 0.8;

export { gsap, ScrollTrigger };