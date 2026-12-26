'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Card } from '@/lib/types';
import CardBody from './CardBody';
import SiteFooter from './SiteFooter';
import GlideGroup from './GlideGroup';
import { streakFromRead, useProgress } from '@/lib/progress';

const fmt = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function Board({ cards }: { cards: Card[] }) {
  const [open, setOpen] = useState<Card | null>(null);
  const [deck, setDeck] = useState('All');
  const [view, setView] = useState<'all' | 'unread' | 'saved'>('all');
  const pr = useProgress();
  const streak = streakFromRead(pr.read);
  const readCount = cards.filter((c) => pr.read[c.id]).length;
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const decks = useMemo(() => ['All', ...Array.from(new Set(cards.map((c) => c.deck)))], [cards]);
  const byDeck = deck === 'All' ? cards : cards.filter((c) => c.deck === deck);
  const shown = view === 'unread' ? byDeck.filter((c) => !pr.read[c.id]) : view === 'saved' ? byDeck.filter((c) => pr.saved.includes(c.id)) : byDeck;

  const show = (c: Card) => { opener.current = document.activeElement as HTMLElement; setOpen(c); };
  const hide = () => { setOpen(null); opener.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && hide();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="wrap">
        <motion.section
          className="hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h1>One tech card, <em>every day.</em></h1>
          <p>Short, plain-language explainers on programming. Pick a card and read it in a minute.</p>
        </motion.section>

        {pr.ready && (
          <div className="stats" aria-label="Your progress">
            <span className="stat"><b>{streak.current}</b> day streak{streak.current > 0 && !streak.doneToday ? ' \u00b7 read one today to keep it' : ''}</span>
            <span className="stat"><b>{readCount}</b> of {cards.length} read</span>
            <span className="stat"><b>{pr.saved.filter((id) => cards.some((c) => c.id === id)).length}</b> saved</span>
          </div>
        )}

        <GlideGroup className="filters" role="group" aria-label="Show cards">
          {([['all', 'All'], ['unread', 'Unread'], ['saved', 'Saved']] as const).map(([v, label]) => (
            <button key={v} className="chipbtn" aria-pressed={view === v} onClick={() => setView(v)}>{label}</button>
          ))}
        </GlideGroup>

        {decks.length > 2 && (
          <GlideGroup className="filters" role="group" aria-label="Filter by deck">
            {decks.map((d) => (
              <button key={d} className="chipbtn" aria-pressed={deck === d} onClick={() => setDeck(d)}>{d}</button>
            ))}
          </GlideGroup>
        )}

        <motion.div
          key={deck + view}
          className="grid"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        >
          {shown.length === 0 && <p className="empty">{view === 'saved' ? 'Nothing saved yet. Open a card and tap Save.' : view === 'unread' ? 'You have read everything. Come back tomorrow.' : 'No cards yet.'}</p>}
          {shown.map((c, i) => (
            <motion.button
              key={c.id}
              layoutId={`card-${c.id}`}
              className={`tile${i === 0 && view === 'all' ? ' new' : ''}${pr.read[c.id] ? ' isread' : ''}`}
              variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => show(c)}
              aria-label={`Open card: ${c.title}`}
            >
              <span className="meta">
                {i === 0 && deck === 'All' && view === 'all' && <span className="badge">Latest</span>}
                {pr.read[c.id] && <span className="badge ok">Read</span>}
                {pr.saved.includes(c.id) && <span className="badge sv">Saved</span>}
                <span className="tag">{c.tag.replace(/^\d+\s*/, '')}</span>
              </span>
              <h2>{c.title}</h2>
              <ul className="points">
                {c.items?.slice(0, 2).map((it, k) => <li key={k}>{it.head}</li>)}
              </ul>
              <span className="date">{fmt(c.publishOn)} &middot; {c.deck}</span>
              <span className="corner corner-tl" aria-hidden="true">{c.tag.match(/^\d+/)?.[0] ?? ''}</span>
              <span className="corner corner-br" aria-hidden="true">{c.tag.match(/^\d+/)?.[0] ?? ''}</span>
            </motion.button>
          ))}
        </motion.div>
      </main>

      <SiteFooter />

      <AnimatePresence>
        {open && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={hide}
          >
            <motion.div
              layoutId={`card-${open.id}`}
              className="sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="card-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button ref={closeBtn} type="button" className="sheet-x" onClick={hide} aria-label="Close card">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <CardBody card={open} />
              <div className="actions">
                <button className={`btn${pr.read[open.id] ? ' btn-primary' : ''}`} onClick={() => pr.toggleRead(open.id)} aria-pressed={!!pr.read[open.id]}>
                  {pr.read[open.id] ? 'Read \u2713' : 'Mark as read'}
                </button>
                <button className={`btn${pr.saved.includes(open.id) ? ' btn-primary' : ''}`} onClick={() => pr.toggleSaved(open.id)} aria-pressed={pr.saved.includes(open.id)}>
                  {pr.saved.includes(open.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
