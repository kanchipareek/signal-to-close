import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import story from './story.json';

export const DrawerCtx = createContext(() => {});
export const useDrawer = () => useContext(DrawerCtx);
// Whose view the whole demo is in: the seller's (default) or the buyer's.
export const LensCtx = createContext('seller');
export const useLens = () => useContext(LensCtx);

// ---------- dates ----------
const DAY = 86400000;
export const toDate = (iso) => new Date(iso + 'T12:00:00Z');
export const daysBetween = (a, b) => Math.round((toDate(b) - toDate(a)) / DAY);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const addDays = (iso, n) => new Date(toDate(iso).getTime() + n * DAY).toISOString().slice(0, 10);
// The viewer's own date, read from the local clock (not UTC), so "today" is today wherever the demo is opened.
export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const fmt = (iso, year = false) => {
  const d = toDate(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}${year ? ' ' + d.getUTCFullYear() : ''}`;
};

// Signal clock: WORKING maths on the story's dates.
export function clockState(asOf) {
  const { start, end, days } = story.meta.clock;
  if (!asOf) return { state: 'off', used: 0, left: days, days };
  const used = daysBetween(start, asOf);
  if (used < 0) return { state: 'pending', startsIn: -used, used: 0, left: days, days };
  if (used > days) return { state: 'closed', used: days, left: 0, days };
  return { state: 'running', used, left: days - used, days, end };
}

// Signal score: WORKING maths, ASSUMED weights (story.json).
export function scoreSignal(sig, asOf) {
  const factors = story.screens.find((s) => s.id === 'signal').factors;
  const age = Math.max(0, daysBetween(sig.date, asOf));
  const values = { ...sig.values, recency: Math.max(0, 1 - age / 90) };
  const parts = factors.map((f) => ({ ...f, value: values[f.id], points: values[f.id] * f.weight }));
  parts.forEach((p) => { p.points = Math.round(p.points * 10) / 10; });
  const total = Math.round(parts.reduce((a, p) => a + p.points, 0));
  return { age, parts, total, stale: age > 90 };
}

// ---------- labels ----------
export function Badge({ kind, id, label }) {
  const open = useDrawer();
  const k = kind.toLowerCase();
  if (k === 'assumed') {
    return (
      <button type="button" className="badge assumed" onClick={() => open({ type: 'assumed', id })}
        aria-label={`Assumed${id ? ': ' + story.assumptions[id]?.label : ''}. Show what to confirm`}>
        {label || 'Assumed'}<span className="q" aria-hidden>?</span>
      </button>
    );
  }
  return <span className={`badge ${k}`}>{label || k.charAt(0).toUpperCase() + k.slice(1)}</span>;
}

export function Src({ id, children }) {
  const open = useDrawer();
  return (
    <button type="button" className="src" onClick={() => open({ type: 'source', id })} title={story.sources[id]?.title}>
      {children || 'source'}
    </button>
  );
}

export function Term({ id }) {
  const t = story.glossary[id]?.term || '';
  return <span className="term">{t === t.toUpperCase() ? t : t.toLowerCase()}</span>;
}

// Inline markup from story.json: **bold**, {src:id}, {assumed:id}, {sim}, {term:id}
export function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\{[a-z]+(?::[a-z0-9-]+)?\})/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\{([a-z]+)(?::([a-z0-9-]+))?\}$/);
    if (!m) return <React.Fragment key={i}>{p}</React.Fragment>;
    const [, type, id] = m;
    if (type === 'src') return <Src key={i} id={id} />;
    if (type === 'assumed') return <Badge key={i} kind="assumed" id={id} />;
    if (type === 'sim') return <Badge key={i} kind="simulated" />;
    if (type === 'term') return <Term key={i} id={id} />;
    return null;
  });
}

// A screen title. The one phrase wrapped in _underscores_ is set in olive serif italic: one per screen.
export function Title({ text }) {
  return text.split(/(_[^_]+_)/g).filter(Boolean).map((p, i) => (
    p.startsWith('_') && p.endsWith('_') ? <em key={i} className="olive">{p.slice(1, -1)}</em> : <React.Fragment key={i}>{p}</React.Fragment>
  ));
}

// Small helper for a panel heading with its label(s)
export function PanelHead({ title, children }) {
  return (
    <div className="panel-head">
      <span className="panel-title">{title}</span>
      <span className="panel-badges">{children}</span>
    </div>
  );
}

// A screen's short name: its step on the route, or its own short label.
export const screenName = (x) => story.rail.find((r) => r.id === x.stage)?.label || x.short || x.eyebrow;

// The primary action once a screen has made its point: go to the next screen.
export function NextLink({ from }) {
  const i = story.screens.findIndex((x) => x.id === from);
  const n = story.screens[i + 1];
  if (!n) return null;
  return <a className="btn primary" href={`#${n.id}`}>{story.ui.next}: {screenName(n)} ↗</a>;
}

// ---------- motion ----------
export const reducedMotion = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// True once the element has been on screen. Without IntersectionObserver it is true at once.
export function useSeen(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (seen || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen, ref, threshold]);
  return seen;
}

// A number that counts up from zero the first time it is seen, then glides to each new value.
export function useCountUp(value, ref, ms = 900) {
  const seen = useSeen(ref);
  const [n, setN] = useState(() => (reducedMotion() ? value : 0));
  const cur = useRef(n);
  useEffect(() => {
    if (!seen) return undefined;
    if (reducedMotion()) { cur.current = value; setN(value); return undefined; }
    const from = cur.current;
    const dur = from === 0 ? ms : 420;
    const t0 = performance.now();
    let raf = 0;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const v = from + (value - from) * (1 - (1 - k) ** 3);
      cur.current = v; setN(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, seen, ms]);
  return n;
}

// The animated figure is for the eye; screen readers get the real value once.
export function CountUp({ value, format = (x) => String(x), className }) {
  const ref = useRef(null);
  const n = useCountUp(value, ref);
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{format(Math.round(n))}</span><span className="sr-only">{format(value)}</span>
    </span>
  );
}
