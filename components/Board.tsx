'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Card } from '@/lib/types';
import CardBody from './CardBody';

const fmt = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

export default function Board({ cards }: { cards: Card[] }) {
  const [open, setOpen] = useState<Card | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ticker = cards.slice(0, 8).map((c) => c.title.toUpperCase());

  return (
    <MotionConfig reducedMotion="user">
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>{t} &bull;</span>
          ))}
        </div>
      </div>

      <main className="wrap">
        <motion.section
          className="hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1>
            One tech card <em>a day.</em>
          </h1>
          <p>Short, plain-language programming explainers. Tap a card to read it. New card every day.</p>
        </motion.section>

        <motion.div
          className="grid"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        >
          {cards.map((c, i) => (
            <motion.button
              key={c.id}
              layoutId={`card-${c.id}`}
              className={`tile${i === 0 ? ' new' : ''}`}
              variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6, rotate: i % 2 ? 0.6 : -0.6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpen(c)}
              aria-label={`Open card: ${c.title}`}
            >
              <span className="tag">{i === 0 ? 'NEW \u2022 ' : ''}{c.tag}</span>
              <h2>{c.title}</h2>
              <div className="chips">
                {c.items?.slice(0, i === 0 ? 6 : 4).map((it, k) => (
                  <span key={k} className="chip">{it.head}</span>
                ))}
              </div>
              <span className="date">{fmt(c.publishOn)} &middot; {c.deck}</span>
            </motion.button>
          ))}
        </motion.div>
      </main>

      <footer>
        <div className="wrap">DailyCards by Varnex Solutions &middot; new card every day</div>
      </footer>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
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
              <button className="close" onClick={() => setOpen(null)}>CLOSE</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
