'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Reveals content as it scrolls into view. Only things that start below the fold are ever hidden,
// so the first screen never waits. Nothing is hidden for reduced motion, and the hidden state is
// removed again after the reveal so hover effects keep working.
const SELECTOR = [
  '.wrap .section-h', '.wrap .course-card', '.course-page .panel', '.course-page .chapter',
  '.lesson-body>h2', '.lesson-body>h3', '.lesson-body>p', '.lesson-body>ul', '.lesson-body>figure',
  '.site-footer .foot-inner',
].join(',');

export default function ScrollReveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const seen = new WeakSet<Element>();
    let batch = 0, batchTimer = 0;
    const reveal = (el: HTMLElement) => {
      if (el.classList.contains('rv-in')) return;
      io.unobserve(el);
      el.style.setProperty('--rv-d', `${Math.min(batch++, 5) * 80}ms`);
      el.classList.add('rv-in');
      window.clearTimeout(batchTimer);
      batchTimer = window.setTimeout(() => { batch = 0; }, 120);
      window.setTimeout(() => { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-d'); }, 1200);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) reveal(e.target as HTMLElement);
    }, { threshold: 0.01 });
    // A fast scroll or jump can pass an element between two observer checks. Anything at or above
    // the bottom of the screen must never stay hidden, so sweep on scroll as well.
    let sweepRaf = 0;
    const sweep = () => {
      sweepRaf = 0;
      document.querySelectorAll<HTMLElement>('.rv:not(.rv-in)').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
      });
    };
    const onScroll = () => { if (!sweepRaf) sweepRaf = requestAnimationFrame(sweep); };
    window.addEventListener('scroll', onScroll, { passive: true });

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < window.innerHeight) return; // already on the first screen
        el.classList.add('rv');
        io.observe(el);
      });
    };
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(sweepRaf); window.removeEventListener('scroll', onScroll); };
  }, [path]);
  return null;
}
