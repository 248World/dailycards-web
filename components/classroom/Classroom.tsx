'use client';
import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { useT } from '@/components/I18n';
import CourseSidebar from './CourseSidebar';
import LessonPanel from './LessonPanel';
import type { ClassroomData, PanelData } from './types';

const PREFS = 'dc-cr';
type Drawer = null | 'side' | 'panel';

/**
 * The lesson workspace: course menu on the left, the lesson in the middle, lesson details on the right.
 * From 1100px up both side columns sit beside the lesson and can be collapsed. Below that they become drawers.
 * Reading mode hides everything except the lesson and the lesson navigation.
 */
export default function Classroom({ data, panel, dock, children }: { data: ClassroomData; panel?: PanelData; dock?: ReactNode; children: ReactNode }) {
  const { t } = useT();
  const [sideOff, setSideOff] = useState(false);
  const [panelOffPref, setPanelOff] = useState(false);
  const noPanel = !panel;
  const panelOff = noPanel || panelOffPref;
  const [focus, setFocus] = useState(false);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [wide, setWide] = useState(true);
  const [read, setRead] = useState(0);
  const loaded = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const sideRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(PREFS) || '{}'); setSideOff(!!s.side); setPanelOff(!!s.panel); setFocus(!!s.focus); } catch { /* defaults */ }
    loaded.current = true;
  }, []);
  useEffect(() => { if (loaded.current) try { localStorage.setItem(PREFS, JSON.stringify({ side: sideOff, panel: panelOffPref, focus })); } catch { /* ignore */ } }, [sideOff, panelOffPref, focus]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width:1100px)');
    const on = () => { setWide(mq.matches); if (mq.matches) setDrawer(null); };
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const closeDrawer = useCallback(() => { setDrawer(null); opener.current?.focus(); }, []);
  const navigated = useCallback(() => setDrawer(null), []);

  // Escape closes a drawer first, then leaves reading mode. Tab stays inside an open drawer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (drawer) closeDrawer(); else if (focus) setFocus(false); return; }
      if (e.key !== 'Tab' || !drawer) return;
      const box = (drawer === 'side' ? sideRef : panelRef).current;
      const f = box ? Array.from(box.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')).filter((x) => x.offsetParent !== null) : [];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer, focus, closeDrawer]);

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    (drawer === 'side' ? sideRef : panelRef).current?.querySelector<HTMLElement>('a[href],button')?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [drawer]);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setRead(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [data.lessonId]);

  const toggleSide = (e: React.MouseEvent<HTMLElement>) => { if (wide) setSideOff((v) => !v); else { opener.current = e.currentTarget; setDrawer((d) => (d === 'side' ? null : 'side')); } };
  const togglePanel = (e: React.MouseEvent<HTMLElement>) => { if (wide) setPanelOff((v) => !v); else { opener.current = e.currentTarget; setDrawer((d) => (d === 'panel' ? null : 'panel')); } };
  const sideExpanded = wide ? !sideOff : drawer === 'side';
  const panelExpanded = wide ? !panelOff : drawer === 'panel';
  const modal = !wide && drawer;

  return (
    <div className={`classroom${noPanel ? ' no-panel' : ''}${focus ? ' is-focus' : ''}${sideOff ? ' side-off' : ''}${panelOff ? ' panel-off' : ''}`} data-drawer={drawer ?? ''}>
      <a className="cr-skip" href="#lesson-main">{t('Skip to the lesson')}</a>
      <header className="cr-top">
        {!focus && (
          <button type="button" className="cr-btn" onClick={toggleSide} aria-expanded={sideExpanded} aria-controls="cr-side" aria-label={sideExpanded ? t('Hide course menu') : t('Show course menu')}>
            {t('Menu')}
          </button>
        )}
        <Link href="/" className="logo cr-logo" aria-label={t('DailyCards home')}><span className="dot" aria-hidden="true" /><span className="cr-logo-t">DailyCards</span></Link>
        <nav className="cr-crumbs" aria-label={t('Breadcrumb')}>
          <ol>
            <li><Link href={`/learn/${data.courseId}`}>{data.courseTitle}</Link></li>
            <li className="cr-crumb-ch" aria-current="page"><span>{data.chapterTitle}</span></li>
          </ol>
        </nav>
        {data.whereLabel
          ? <p className="cr-where"><b>{t(data.whereLabel)}</b></p>
          : <p className="cr-where" aria-label={t('Lesson {n} of {total}', { n: data.lessonNo, total: data.lessonCount })}><b>{data.lessonNo}</b><span aria-hidden="true">/{data.lessonCount}</span><span className="cr-where-l"> {t('lessons')}</span></p>}
        <div className="cr-actions">
          <Link className="cr-btn cr-hide-s" href={`/learn/${data.courseId}`}>{t('Course')}</Link>
          <button type="button" className={`cr-btn${focus ? ' is-on' : ''}`} onClick={() => { setFocus((v) => !v); setDrawer(null); }} aria-pressed={focus} title={focus ? t('Leave reading mode (Esc)') : t('Reading mode')}>
            <span>{focus ? t('Exit reading mode') : <><span className="cr-hide-s">{t('Reading mode')}</span><span className="cr-show-s">{t('Reading')}</span></>}</span>
          </button>
          {!focus && !noPanel && (
            <button type="button" className="cr-btn" onClick={togglePanel} aria-expanded={panelExpanded} aria-controls="cr-panel" aria-label={panelExpanded ? t('Hide lesson details') : t('Show lesson details')}>
              {t('Details')}
            </button>
          )}
          <ThemeToggle />
        </div>
      </header>
      <div className="cr-read" aria-hidden="true"><span style={{ transform: `scaleX(${read})` }} /></div>

      <div className="cr-body">
        <aside id="cr-side" ref={sideRef} className="cr-side" aria-label={t('Course navigation')} role={modal && drawer === 'side' ? 'dialog' : undefined} aria-modal={modal && drawer === 'side' ? true : undefined}>
          {drawer === 'side' && <button type="button" className="cr-close" onClick={closeDrawer} aria-label={t('Close course menu')}>{t('Close')}</button>}
          <CourseSidebar data={data} onNavigate={navigated} />
        </aside>
        <main id="lesson-main" className="cr-main" tabIndex={-1}>
          {children}
          {dock}
        </main>
        {panel && (
        <aside id="cr-panel" ref={panelRef} className="cr-panel" aria-label={t('Lesson details')} role={modal && drawer === 'panel' ? 'dialog' : undefined} aria-modal={modal && drawer === 'panel' ? true : undefined}>
          {drawer === 'panel' && <button type="button" className="cr-close" onClick={closeDrawer} aria-label={t('Close lesson details')}>{t('Close')}</button>}
          <LessonPanel p={panel} lessonId={data.lessonId} onNavigate={navigated} />
        </aside>
        )}
      </div>
      {drawer && <button type="button" className="cr-backdrop" onClick={closeDrawer} aria-label={t('Close')} tabIndex={-1} />}
    </div>
  );
}
