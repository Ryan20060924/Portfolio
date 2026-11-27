'use client';

import { useEffect } from 'react';

export default function MotionRuntime() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(
      ([gsapModule, scrollTriggerModule, lenisModule]) => {
        if (cancelled) return;

        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        const Lenis = lenisModule.default;
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({ anchors: true, smoothWheel: true, syncTouch: false });
        const updateScroll = () => ScrollTrigger.update();
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on('scroll', updateScroll);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((section) => {
            gsap.fromTo(section, { autoAlpha: 0, y: 24 }, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              overwrite: 'auto',
              scrollTrigger: { trigger: section, start: 'top 88%', once: true },
            });
          });
        });

        dispose = () => {
          context.revert();
          lenis.off('scroll', updateScroll);
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return null;
}
