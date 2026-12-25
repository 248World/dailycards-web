'use client';
import { useEffect, useRef, type HTMLAttributes } from 'react';

// A single-choice group of buttons (aria-pressed) with one pill that glides to the chosen button.
// Before this script runs, the pressed button simply has its own background, so nothing depends on it.
export default function GlideGroup({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const box = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current, p = pill.current;
    if (!el || !p) return;
    let first = true;
    const place = () => {
      const b = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!b) { p.style.opacity = '0'; return; }
      p.style.opacity = '1';
      p.style.width = `${b.offsetWidth}px`;
      p.style.height = `${b.offsetHeight}px`;
      p.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
      if (first) { first = false; requestAnimationFrame(() => el.classList.add('ready')); }
    };
    place();
    const mo = new MutationObserver(place);
    mo.observe(el, { attributes: true, attributeFilter: ['aria-pressed'], subtree: true, childList: true });
    const ro = new ResizeObserver(place);
    ro.observe(el);
    document.fonts?.ready.then(place).catch(() => {});
    return () => { mo.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <div ref={box} className={`glide ${className}`} {...rest}>
      {children}
      <span ref={pill} className="glide-pill" aria-hidden="true" />
    </div>
  );
}
