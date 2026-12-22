'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Card } from '@/lib/types';
import CardBody from './CardBody';

const fmt = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function Board({ cards }: { cards: Card[] }) {
  const [open, setOpen] = useState<Card | null>(null);
  const [deck, setDeck] = useState('All');
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const decks = useMemo(() => ['All', ...Array.from(new Set(cards.map((c) => c.deck)))], [cards]);
  const shown = deck === 'All' ? cards : cards.filter((c) => c.deck === deck);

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

        {decks.length > 2 && (
          <div className="filters" role="group" aria-label="Filter by deck">
            {decks.map((d) => (
              <button key={d} className="chipbtn" aria-pressed={deck === d} onClick={() => setDeck(d)}>{d}</button>
            ))}
          </div>
        )}

        <motion.div
          key={deck}
          className="grid"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        >
          {shown.length === 0 && <p className="empty">No cards yet.</p>}
          {shown.map((c, i) => (
            <motion.button
              key={c.id}
              layoutId={`card-${c.id}`}
              className={`tile${i === 0 ? ' new' : ''}`}
              variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => show(c)}
              aria-label={`Open card: ${c.title}`}
            >
              <span className="meta">
                {i === 0 && deck === 'All' && <span className="badge">Latest</span>}
                <span className="tag">{c.tag}</span>
              </span>
              <h2>{c.title}</h2>
              {i === 0 && c.intro && <p>{c.intro}</p>}
              <ul className="points">
                {c.items?.slice(0, i === 0 ? 5 : 3).map((it, k) => <li key={k}>{it.head}</li>)}
              </ul>
              <span className="date">{fmt(c.publishOn)} &middot; {c.deck}</span>
            </motion.button>
          ))}
        </motion.div>
      </main>

      <footer>
        <div className="wrap">DailyCards by Varnex Solutions &middot; a new card every day</div>
      </footer>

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
              <CardBody card={open} />
              <button ref={closeBtn} className="close" onClick={hide}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
