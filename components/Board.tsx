'use client';

import { useMemo, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import Select from './Select';
import { useT } from './I18n';
import { Card } from '@/lib/types';
import CardBody from './CardBody';
import type { FrCard } from '@/lib/fr-cards';
import SiteFooter from './SiteFooter';
import GlideGroup from './GlideGroup';
import { streakFromRead, useProgress } from '@/lib/progress';

const fmtL = (d: string, loc: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Lays the French text over a card. Lists keep the English numbering and tone; only the words change. */
const inFrench = (c: Card, f?: FrCard): Card => (f ? { ...c, ...f, items: c.items && f.items ? c.items.map((it, i) => ({ ...it, ...f.items![i] })) : c.items } : c);

export default function Board({ cards: english, fr = {} }: { cards: Card[]; fr?: Record<string, FrCard> }) {
  const { t, lang } = useT();
  const cards = useMemo(() => (lang === 'fr' ? english.map((c) => inFrench(c, fr[c.id])) : english), [english, fr, lang]);
  const fmt = (d: string) => fmtL(d, lang === 'fr' ? 'fr-FR' : 'en-GB');
  // Cards arrive newest first. The page opens on the latest card only; earlier days are chosen by the reader.
  const latestDay = cards[0]?.publishOn ?? '';
  const [day, setDay] = useState(latestDay);
  const [browse, setBrowse] = useState(false);
  const [deck, setDeck] = useState('All');
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const [view, setView] = useState<'all' | 'unread' | 'saved'>('all');
  const pr = useProgress();
  const top = useRef<HTMLElement>(null);
  const streak = streakFromRead(pr.read);
  const readCount = cards.filter((c) => pr.read[c.id]).length;

  const dayCards = cards.filter((c) => c.publishOn === day);
  const days = useMemo(() => Array.from(new Set(cards.map((c) => c.publishOn))), [cards]);
  const decks = useMemo(() => ['All', ...Array.from(new Set(cards.map((c) => c.deck)))], [cards]);
  const activeDeck = decks.includes(deck) ? deck : 'All';
  const earlier = cards.filter((c) => c.publishOn !== day);
  const byDeck = activeDeck === 'All' ? earlier : earlier.filter((c) => c.deck === activeDeck);
  const shown = view === 'unread' ? byDeck.filter((c) => !pr.read[c.id]) : view === 'saved' ? byDeck.filter((c) => pr.saved.includes(c.id)) : byDeck;

  const pick = (d: string) => { setDay(d); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })); };
  const isToday = day === latestDay;

  return (
    <MotionConfig reducedMotion="user">
      <main className="wrap" ref={top}>
        <motion.section className="hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <h1>{t('One tech card, ')}<em>{t('every day.')}</em></h1>
          <p>{t('Short, plain-language explainers on programming. Read today’s card in a minute, or pick an earlier day.')}</p>
        </motion.section>

        {pr.ready && (
          <div className="stats" aria-label={t('Your progress')}>
            <span className="stat"><b>{streak.current}</b> {t('day streak')}{streak.current > 0 && !streak.doneToday ? t(' · read one today to keep it') : ''}</span>
            <span className="stat"><b>{readCount}</b> {t('of {n} read', { n: cards.length })}</span>
            <span className="stat"><b>{pr.saved.filter((id) => cards.some((c) => c.id === id)).length}</b> {t('saved')}</span>
          </div>
        )}

        {cards.length === 0 ? <p className="empty">{t('No cards yet.')}</p> : (
          <section aria-labelledby="day-h" className="day-view">
            <div className="day-head">
              <h2 id="day-h" className="section-h" style={{ margin: 0 }}>{isToday ? t('Today’s card') : fmt(day)}</h2>
              <span className="muted">{isToday ? fmt(day) : t('An earlier card')}</span>
              {!isToday && <button className="btn btn-sm" onClick={() => pick(latestDay)}>{t('Back to today')}</button>}
            </div>
            {dayCards.map((c) => closed[c.id] ? (
              <article key={c.id} className="sheet day-card card-closed">
                <p className="cc-title">{c.title}</p>
                <p className="muted">{t('Card closed. Nice work.')}</p>
                <div className="actions">
                  <button className="btn" onClick={() => setClosed((m) => ({ ...m, [c.id]: false }))}>{t('Reopen card')}</button>
                  {days.length > 1 && <a className="btn" href="#earlier-h">{t('Earlier cards')}</a>}
                </div>
              </article>
            ) : (
              <article key={c.id} className="sheet day-card">
                <CardBody card={c} />
                <div className="actions">
                  <button className={`btn${pr.read[c.id] ? ' btn-primary' : ''}`} onClick={() => pr.toggleRead(c.id)} aria-pressed={!!pr.read[c.id]}>{pr.read[c.id] ? t('Read ✓') : t('Mark as read')}</button>
                  <button className={`btn${pr.saved.includes(c.id) ? ' btn-primary' : ''}`} onClick={() => pr.toggleSaved(c.id)} aria-pressed={pr.saved.includes(c.id)}>{pr.saved.includes(c.id) ? t('Saved') : t('Save')}</button>
                </div>
                <div className="card-done">
                  <p>{t('Finished reading?')}</p>
                  <button className="btn btn-primary" onClick={() => { if (!pr.read[c.id]) pr.toggleRead(c.id); setClosed((m) => ({ ...m, [c.id]: true })); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })); }}>{t('Close card')}</button>
                </div>
              </article>
            ))}
          </section>
        )}

        {days.length > 1 && (
          <section className="earlier" aria-labelledby="earlier-h">
            <h2 id="earlier-h" className="section-h">{t('Earlier cards')}</h2>
            <div className="earlier-controls">
              <label className="select-label">{t('Go to a date')}
                <Select value={day} onChange={(e) => pick(e.target.value)}>
                  {days.map((d) => <option key={d} value={d}>{fmt(d)}{d === latestDay ? ' ' + t('(today)') : ''}</option>)}
                </Select>
              </label>
              <button className="btn" onClick={() => setBrowse(!browse)} aria-expanded={browse}>{browse ? t('Hide earlier cards') : t('Browse earlier cards')}</button>
            </div>

            {browse && (
              <>
                <GlideGroup className="filters" role="group" aria-label={t('Show cards')}>
                  {([['all', 'All'], ['unread', 'Unread'], ['saved', 'Saved']] as const).map(([v, label]) => (
                    <button key={v} className="chipbtn" aria-pressed={view === v} onClick={() => setView(v)}>{t(label)}</button>
                  ))}
                </GlideGroup>
                {decks.length > 2 && (
                  <GlideGroup className="filters" role="group" aria-label={t('Filter by deck')}>
                    {decks.map((d) => <button key={d} className="chipbtn" aria-pressed={activeDeck === d} onClick={() => setDeck(d)}>{d === 'All' ? t('All') : d}</button>)}
                  </GlideGroup>
                )}
                <div className="grid">
                  {shown.length === 0 && <p className="empty">{t(view === 'saved' ? 'Nothing saved yet. Open a card and tap Save.' : view === 'unread' ? 'You have read everything else.' : 'No other cards.')}</p>}
                  {shown.map((c) => (
                    <button key={c.id} className={`tile${pr.read[c.id] ? ' isread' : ''}`} onClick={() => pick(c.publishOn)} aria-label={t('Open card: {title}', { title: c.title })}>
                      <span className="meta">
                        {pr.read[c.id] && <span className="badge ok">{t('Read')}</span>}
                        {pr.saved.includes(c.id) && <span className="badge sv">{t('Saved')}</span>}
                        <span className="tag">{c.tag.replace(/^\d+\s*/, '')}</span>
                      </span>
                      <h2>{c.title}</h2>
                      <ul className="points">{c.items?.slice(0, 2).map((it, k) => <li key={k}>{it.head}</li>)}</ul>
                      <span className="date">{fmt(c.publishOn)} &middot; {c.deck}</span>
                      <span className="corner corner-tl" aria-hidden="true">{c.tag.match(/^\d+/)?.[0] ?? ''}</span>
                      <span className="corner corner-br" aria-hidden="true">{c.tag.match(/^\d+/)?.[0] ?? ''}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
