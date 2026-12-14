import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  detailOffset,
  getViewportStages,
  prefersReducedMotion,
  scrollState,
} from './scrollState';

gsap.registerPlugin(ScrollTrigger);

export function useMasterScrollTimeline(
  onLeaveEngineering?: () => void,
  onThemeChange?: (isDark: boolean) => void
): void {
  useEffect(() => {
    const reduced = prefersReducedMotion();

    const darkBgEl = document.getElementById('theme-bg-dark');
    const vignetteEl = document.getElementById('studio-dark-vignette');
    const navHeaderEl = document.getElementById('floating-navbar');
    const designSectionEl = document.getElementById('design');
    const themeMetaEl = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );

    let lastDarkActive = false;

    const syncThemeChrome = (progress: number) => {
      if (darkBgEl) {
        darkBgEl.style.opacity = String(progress);
      }
      if (vignetteEl) {
        vignetteEl.style.opacity = String(progress);
      }
      if (designSectionEl) {
        const bgTone = Math.round(250 - progress * 242);
        // Steep mid-crossfade curve keeps text contrast high on both light and dark halves
        const textProgress =
          progress < 0.34
            ? 0
            : progress > 0.56
              ? 1
              : (progress - 0.34) / 0.22;
        const textMix = Math.round(10 + textProgress * 240);
        designSectionEl.style.color = `rgb(${textMix}, ${textMix}, ${textMix})`;
        designSectionEl.style.borderColor = `rgba(${textMix}, ${textMix}, ${textMix}, 0.16)`;
        if (themeMetaEl) {
          themeMetaEl.content = `rgb(${bgTone}, ${bgTone}, ${bgTone})`;
        }
      }

      const isDark = progress >= 0.42;
      if (isDark !== lastDarkActive) {
        lastDarkActive = isDark;
        if (navHeaderEl) {
          navHeaderEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
        }
        onThemeChange?.(isDark);
      }
    };

    syncThemeChrome(0);
    onThemeChange?.(false);

    const mm = gsap.matchMedia();

    const setupMasterTimelineForWidth = (width: number) => {
      const stages = getViewportStages(width);
      Object.assign(scrollState, { themeProgress: 0, ...stages.hero });
      syncThemeChrome(0);

      const masterTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '#scroll-story',
          start: 'top top',
          end: 'bottom bottom',
          scrub: reduced ? false : 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (reduced) {
              const progress = self.progress > 0.18 ? 1 : 0;
              scrollState.themeProgress = progress;
            }
            syncThemeChrome(scrollState.themeProgress);
          },
        },
      });

      // Stage 1 -> 2: Hero -> Early scroll (car pivots toward center, light theme begins fading)
      masterTl.to(
        scrollState,
        {
          ...stages.early,
          themeProgress: 0.38,
          duration: 1.0,
        },
        0
      );

      // Stage 2 -> 3: Early -> Design (car sweeps left, theme settles to deep black)
      masterTl.to(
        scrollState,
        {
          ...stages.design,
          themeProgress: 1.0,
          duration: 1.2,
        },
        1.0
      );

      // Stage 3 -> 4: Design -> Performance (side / rear three-quarter reveal)
      masterTl.to(
        scrollState,
        {
          ...stages.performance,
          themeProgress: 1.0,
          duration: 1.6,
        },
        2.2
      );

      // Stage 4 -> 5: Performance -> Engineering (closer craftsmanship framing)
      masterTl.to(
        scrollState,
        {
          ...stages.engineering,
          themeProgress: 1.0,
          duration: 1.6,
        },
        3.8
      );

      // Stage 5 -> 6: Engineering -> Contact (recedes softly behind form)
      masterTl.to(
        scrollState,
        {
          ...stages.contact,
          themeProgress: 1.0,
          duration: 1.6,
        },
        5.4
      );
    };

    mm.add('(min-width: 1024px)', () => {
      setupMasterTimelineForWidth(1440);
    });

    mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
      setupMasterTimelineForWidth(900);
    });

    mm.add('(max-width: 767px)', () => {
      setupMasterTimelineForWidth(390);
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#engineering',
        start: 'top 70%',
        end: 'bottom 30%',
        onLeave: () => {
          detailOffset.active = false;
          onLeaveEngineering?.();
        },
        onLeaveBack: () => {
          detailOffset.active = false;
          onLeaveEngineering?.();
        },
      });

      if (!reduced) {
        const revealGroups =
          gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
        revealGroups.forEach((group) => {
          const lead = group.querySelectorAll<HTMLElement>('[data-reveal="lead"]');
          const support = group.querySelectorAll<HTMLElement>(
            '[data-reveal="support"]'
          );
          const decoration = group.querySelectorAll<HTMLElement>(
            '[data-reveal="decoration"]'
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: group,
              start: 'top 78%',
              once: true,
            },
          });

          if (lead.length > 0) {
            tl.fromTo(
              lead,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0
            );
          }

          if (support.length > 0) {
            tl.fromTo(
              support,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: { each: 0.045, ease: 'power2.out' },
                ease: 'power3.out',
                clearProps: 'transform',
              },
              0.08
            );
          }

          if (decoration.length > 0) {
            tl.fromTo(
              decoration,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.45,
                ease: 'power2.out',
              },
              0.05
            );
          }
        });
      }
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [onLeaveEngineering, onThemeChange]);
}
