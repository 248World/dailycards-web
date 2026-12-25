'use client';
import { useEffect } from 'react';

// Buttons lean a few pixels toward the mouse pointer and settle back when it leaves.
// Pointer (mouse/pen) only, never for touch, and never with reduced motion. It only sets the CSS
// `translate` property, so it never interferes with other transforms or with clicks.
const SEL = '.btn,.chipbtn,.menu-btn';

export default function MagneticButtons() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let current: HTMLElement | null = null;
    let raf = 0;
    const reset = (el: HTMLElement | null) => { if (el) el.style.translate = ''; };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = (e.target as Element | null)?.closest?.(SEL) as HTMLElement | null;
      if (target !== current) { reset(current); current = target; }
      if (!target || (target as HTMLButtonElement).disabled || target.classList.contains('btn-ghost')) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect();
        const max = r.width > 260 ? 3 : 6;
        const dx = Math.max(-max, Math.min(max, (e.clientX - (r.left + r.width / 2)) * 0.2));
        const dy = Math.max(-max, Math.min(max, (e.clientY - (r.top + r.height / 2)) * 0.2));
        target.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });
    };
    const onLeave = () => { cancelAnimationFrame(raf); reset(current); current = null; };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(raf); reset(current);
    };
  }, []);
  return null;
}
