'use client';
import { Children, isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

type Opt = { value: string; label: string; disabled: boolean };
type OptionProps = { value?: string | number; disabled?: boolean; children?: ReactNode };

function textOf(n: ReactNode): string {
  if (n == null || typeof n === 'boolean') return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('');
  if (isValidElement(n)) return textOf((n.props as { children?: ReactNode }).children);
  return '';
}

function parse(children: ReactNode): Opt[] {
  const out: Opt[] = [];
  Children.toArray(children).forEach((c) => {
    if (!isValidElement(c)) return;
    const el = c as ReactElement<OptionProps>;
    const label = textOf(el.props.children);
    out.push({ value: el.props.value !== undefined ? String(el.props.value) : label, label, disabled: !!el.props.disabled });
  });
  return out;
}

/**
 * Drop-in replacement for <select> with <option> children. The list is drawn by the site, so it looks the
 * same on every browser and phone, follows light/dark, and has 44px touch rows. It supports the usual
 * keyboard controls, announces itself to screen readers as a combobox with a listbox, and opens upward
 * when there is no room below.
 */
export default function Select({ value, onChange, disabled, required, children, className = '', id, ...aria }: {
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  disabled?: boolean; required?: boolean; children: ReactNode; className?: string; id?: string;
  'aria-label'?: string;
}) {
  const uid = useId();
  const listId = `${uid}-list`;
  const opts = parse(children);
  const selIndex = Math.max(0, opts.findIndex((o) => o.value === value));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selIndex);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number; maxH: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = useRef({ s: '', t: 0 });

  const place = useCallback(() => {
    const r = btn.current?.getBoundingClientRect(); if (!r) return;
    const gap = 6, want = Math.min(280, opts.length * 44 + 8);
    const below = window.innerHeight - r.bottom - gap - 12, above = r.top - gap - 12;
    const up = below < want && above > below;
    const width = Math.max(r.width, 180);
    const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
    setPos(up ? { left, width, bottom: window.innerHeight - r.top + gap, maxH: Math.min(280, above) } : { left, width, top: r.bottom + gap, maxH: Math.min(280, below) });
  }, [opts.length]);

  useLayoutEffect(() => { if (open) place(); }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      const t = e.target as Node;
      if (list.current?.contains(t) || btn.current?.contains(t)) return;
      setOpen(false);
    };
    const reposition = () => place();
    const onScroll = (e: Event) => { if (list.current?.contains(e.target as Node)) return; setOpen(false); };
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', onScroll, true);
    return () => { document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', reposition); window.removeEventListener('scroll', onScroll, true); };
  }, [open, place]);

  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' }); }, [open, active]);

  const choose = (i: number) => {
    const o = opts[i]; if (!o || o.disabled) return;
    if (o.value !== value) onChange({ target: { value: o.value } });
    setOpen(false); btn.current?.focus();
  };
  const move = (from: number, dir: 1 | -1) => {
    for (let i = from + dir; i >= 0 && i < opts.length; i += dir) if (!opts[i].disabled) return i;
    return from;
  };
  const openList = () => { if (disabled) return; setActive(selIndex); setOpen(true); };

  function onKey(e: React.KeyboardEvent) {
    if (disabled) return;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList(); }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive((a) => move(a, 1)); break;
      case 'ArrowUp': e.preventDefault(); setActive((a) => move(a, -1)); break;
      case 'Home': e.preventDefault(); setActive(move(-1, 1)); break;
      case 'End': e.preventDefault(); setActive(move(opts.length, -1)); break;
      case 'Enter': case ' ': e.preventDefault(); choose(active); break;
      case 'Escape': e.preventDefault(); setOpen(false); break;
      case 'Tab': setOpen(false); break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          const now = Date.now();
          typed.current.s = (now - typed.current.t < 600 ? typed.current.s : '') + e.key.toLowerCase();
          typed.current.t = now;
          const i = opts.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(typed.current.s));
          if (i >= 0) setActive(i);
        }
    }
  }

  const current = opts[selIndex];
  return (
    <>
      <button
        ref={btn} type="button" id={id} className={`select-btn ${open ? 'open' : ''} ${className}`} disabled={disabled}
        role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-activedescendant={open ? `${uid}-o${active}` : undefined} aria-required={required || undefined} aria-label={aria['aria-label']}
        onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}
      >
        <span className="select-value">{current?.label ?? ''}</span>
        <svg className="select-chev" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      {required && <input className="select-required" tabIndex={-1} aria-hidden="true" required value={value} onChange={() => {}} />}
      {open && pos && createPortal(
        <div ref={list} id={listId} role="listbox" className="select-list" style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxH, transformOrigin: pos.top !== undefined ? 'top left' : 'bottom left' }}>
          {opts.map((o, i) => (
            <div
              key={o.value + i} id={`${uid}-o${i}`} data-i={i} role="option" aria-selected={i === selIndex} aria-disabled={o.disabled || undefined}
              className={`select-opt${i === active ? ' active' : ''}${i === selIndex ? ' selected' : ''}${o.disabled ? ' disabled' : ''}`}
              onPointerEnter={() => !o.disabled && setActive(i)} onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {i === selIndex && <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
