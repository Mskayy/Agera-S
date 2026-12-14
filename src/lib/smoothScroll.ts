import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './scrollState';

let lenisInstance: Lenis | null = null;

export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
  });

  lenisInstance = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(onTick);
    lenis.destroy();
    lenisInstance = null;
  };
}

export function scrollToTarget(selector: string): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  if (prefersReducedMotion()) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { duration: 1.25 });
    return;
  }

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
