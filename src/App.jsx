import React, { useEffect, useState, useCallback } from 'react';
import story from './story.json';
import { DrawerCtx, Badge, Rich, clockState, fmt, useDrawer } from './lib.jsx';
import Icp from './screens/Icp.jsx';
import Signal from './screens/Signal.jsx';
import BuyingGroup from './screens/BuyingGroup.jsx';
import Contacts from './screens/Contacts.jsx';
import Storyboard from './screens/Storyboard.jsx';
import Start from './screens/Start.jsx';
import BeforeAfter from './screens/BeforeAfter.jsx';
import Outreach from './screens/Outreach.jsx';
import Event from './screens/Event.jsx';
import Engagement from './screens/Engagement.jsx';
import Close from './screens/Close.jsx';
import Final from './screens/Final.jsx';
import Journey from './screens/Journey.jsx';

const FULL = { start: Start };
const BUILT = { journey: Journey, 'before-after': BeforeAfter, icp: Icp, signal: Signal, 'buying-group': BuyingGroup, contacts: Contacts,
  outreach: Outreach, event: Event, engagement: Engagement, close: Close, 'whats-real': Final };
const { meta, rail, screens, ui, glossary, sources, assumptions } = story;
const readHash = () => (window.location.hash || '').replace('#', '');

function useHash() {
  const [h, setH] = useState(readHash);
  useEffect(() => {
    const on = () => setH(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return h;
}

// The only navigation: a 2px line fixed at the top that fills as you scroll.
// Every section is an even step along the line, so the stage markers never collide.
function Progress() {
  const [state, setState] = useState({ fill: 0, active: 0 });
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const els = screens.map((x) => document.getElementById(x.id));
      if (els.some((e) => !e)) return;
      const probe = window.scrollY + window.innerHeight * 0.35;
      const tops = els.map((e) => e.getBoundingClientRect().top + window.scrollY);
      const end = document.documentElement.scrollHeight - window.innerHeight * 0.65;
      const n = tops.length;
      let active = 0;
      for (let k = 0; k < n; k++) if (probe >= tops[k]) active = k;
      const segEnd = active + 1 < n ? tops[active + 1] : end;
      const within = Math.min(1, Math.max(0, (probe - tops[active]) / Math.max(1, segEnd - tops[active])));
      const fill = window.scrollY <= 0 ? 0 : Math.min(100, ((active + within) / n) * 100);
      setState({ fill, active });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  const n = screens.length;
  const activeStage = screens[state.active]?.stage;
  return (
    <nav className="progress" aria-label="Progress through the case file">
      <div className="progress-fill" style={{ width: `${state.fill}%` }} />
      <ol className="progress-marks">
        {screens.map((x, k) => {
          const r = rail.findIndex((st) => st.id === x.stage);
          if (r < 0) return null;
          return (
            <li key={x.id} className={`progress-mark ${x.stage === activeStage ? 'on' : ''} ${k < state.active ? 'past' : ''}`}
              style={{ left: `${(k / n) * 100}%` }}>
              <a href={`#${x.id}`} aria-current={x.stage === activeStage ? 'step' : undefined}>
                {String(r + 1).padStart(2, '0')} {rail[r].label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Clock({ asOf }) {
  const c = clockState(asOf);
  const label =
    c.state === 'off' ? 'Signal clock · not started'
    : c.state === 'pending' ? `Signal clock · starts 26 Oct, in ${c.startsIn} days`
    : c.state === 'closed' ? 'Signal clock · window closed'
    : `Signal clock · day ${c.used} of ${c.days} · ${c.left} left`;
  return (
    <div className="clock">
      <span className="mono">{label}</span>
      <span className="clock-bar" role="img" aria-label={label}>
        <i style={{ width: `${(c.left / c.days) * 100}%` }} />
      </span>
      {asOf && <span className="mono muted">Story date {fmt(asOf, true)}</span>}
    </div>
  );
}

function Drawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  const focusSrc = open.type === 'source' ? sources[open.id] : null;
  const focusAss = open.type === 'assumed' ? assumptions[open.id] : null;
  const focusTerm = open.type === 'term' ? glossary[open.id] : null;
  return (
    <div className="drawer-back" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-label="Details" onClick={(e) => e.stopPropagation()}>
        <button className="btn close" onClick={onClose}>Close</button>
        {focusAss && (
          <section className="focus assumed-focus">
            <Badge kind="assumed" label="ASSUMED" />
            <h3>{focusAss.label}</h3>
            <p><span className="mono k">To confirm</span> {focusAss.confirm}</p>
          </section>
        )}
        {focusTerm && (
          <section className="focus">
            <div className="eyebrow">Term</div>
            <h3>{focusTerm.term}</h3>
            <p>{focusTerm.def}</p>
          </section>
        )}
        {open.type === 'term' && (
          <section>
            <div className="eyebrow">All terms</div>
            <ul className="src-list">
              {Object.entries(glossary).map(([id, g]) => (
                <li key={id} className={open.id === id ? 'on' : ''}><strong>{g.term}.</strong> {g.def}</li>
              ))}
            </ul>
          </section>
        )}
        {focusSrc && (
          <section className="focus">
            <div className="eyebrow">{focusSrc.publisher} · {focusSrc.date}</div>
            <h3>{focusSrc.title}</h3>
            <p><span className="mono k">Backs</span> {focusSrc.backs}</p>
            <a className="btn primary" href={focusSrc.url} target="_blank" rel="noreferrer">Open the page</a>
          </section>
        )}
        {open.type === 'legend' && (
          <section className="focus">
            <h3>{ui.legendTitle}</h3>
            <ul className="legend">
              {ui.legend.map((l) => (
                <li key={l.badge}>
                  <span>{l.badge === 'SOURCE' ? <span className="src">source</span> : <Badge kind={l.badge} id={l.badge === 'ASSUMED' ? 'window' : undefined} />}</span>
                  <span>{l.text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <div className="eyebrow">{ui.sourcesTitle}</div>
          <p className="fine">{ui.sourcesNote}</p>
          <ol className="src-list">
            {Object.entries(sources).map(([id, s]) => (
              <li key={id} className={open.id === id ? 'on' : ''}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="mono small">{s.publisher} · {s.date}</span>
              </li>
            ))}
          </ol>
        </section>
        {open.type !== 'source' && open.type !== 'term' && (
          <section>
            <div className="eyebrow">Everything labeled ASSUMED</div>
            <ul className="src-list">
              {Object.entries(assumptions).map(([id, a]) => (
                <li key={id} className={open.id === id ? 'on' : ''}><strong>{a.label}.</strong> {a.confirm}</li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}

// Glossary terms stay off the page; each is one tap away in the drawer.
function TermTaps({ terms }) {
  const open = useDrawer();
  if (!terms?.length) return null;
  return (
    <span className="term-taps">
      {terms.map((t) => (
        <button key={t} type="button" className="term-tap" onClick={() => open({ type: 'term', id: t })}
          aria-label={`What ${glossary[t].term} means`}>
          {glossary[t].term}<span className="q" aria-hidden>?</span>
        </button>
      ))}
    </span>
  );
}

function Strip({ s }) {
  return (
    <div className="strip">
      {['happened', 'acted', 'next'].map((k) => (
        s.strip[k] ? <div key={k}><b>{ui.stripLabels[k]}</b>{s.strip[k]}</div> : null
      ))}
    </div>
  );
}

function NotBuilt({ s }) {
  return (
    <div className="panel notbuilt">
      <div className="eyebrow">Not built yet</div>
      <p>{story.storyboard[s.kind]}</p>
    </div>
  );
}

function Section({ s }) {
  if (FULL[s.id]) {
    return (
      <section className="wrap screen full" id={s.id}>
        {React.createElement(FULL[s.id], { s })}
        <Strip s={s} />
      </section>
    );
  }
  const Art = BUILT[s.id];
  return (
    <section className="wrap screen" id={s.id}>
      <div className="story">
        <div className="story-text">
          {s.stage && !s.noClock && <Clock asOf={s.storyDate} />}
          <div className="eyebrow">{s.eyebrow}{s.storyDateLabel ? ` · ${s.storyDateLabel}` : ''}<TermTaps terms={s.terms} /></div>
          <h1>{s.title}</h1>
          {s.lede && <p className="lede">{s.lede}</p>}
          {(s.body || []).map((b, j) => <p key={j}><Rich text={b} /></p>)}
        </div>
      </div>
      <div className="artifact">{Art ? <Art s={s} /> : <NotBuilt s={s} />}</div>
      <Strip s={s} />
    </section>
  );
}

export default function App() {
  const hash = useHash();
  const [drawer, setDrawer] = useState(null);
  const open = useCallback((d) => setDrawer(d), []);
  const close = useCallback(() => setDrawer(null), []);

  // Deep links (#signal, #buying-group ...) scroll to that section on load.
  useEffect(() => {
    if (!hash || hash === 'storyboard') return;
    const go = () => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    go();
    // Web fonts change line heights after first paint; land again once they are in.
    document.fonts?.ready.then(() => requestAnimationFrame(go));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Presenter keys: left / right jump between sections. Up / down scroll as normal.
  useEffect(() => {
    const k = (e) => {
      if (drawer || e.target.closest?.('input, textarea')) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tops = screens.map((x) => document.getElementById(x.id)?.getBoundingClientRect().top ?? 0);
      const cur = tops.reduce((acc, t, idx) => (t <= window.innerHeight * 0.35 ? idx : acc), 0);
      const to = screens[cur + (e.key === 'ArrowRight' ? 1 : -1)];
      if (to) { e.preventDefault(); document.getElementById(to.id)?.scrollIntoView({ behavior: 'smooth' }); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [drawer]);

  if (hash === 'storyboard') return <DrawerCtx.Provider value={open}><Storyboard /><Drawer open={drawer} onClose={close} /></DrawerCtx.Provider>;

  return (
    <DrawerCtx.Provider value={open}>
      <Progress />
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#start">{meta.product}<small>{meta.subtitle}</small></a>
          <div className="top-actions">
            <button className="btn ghost" onClick={() => open({ type: 'legend' })}>Labels</button>
            <button className="btn ghost" onClick={() => open({ type: 'sources' })}>Sources</button>
          </div>
        </div>
      </header>
      <div className="disclaimer"><div className="wrap">{meta.disclaimer}</div></div>
      <main className="article">
        {screens.map((s) => <Section key={s.id} s={s} />)}
      </main>
      <footer className="wrap colophon">
        <p>{meta.disclaimer}</p>
        <button className="btn ghost" onClick={() => open({ type: 'sources' })}>All sources and assumptions</button>
      </footer>
      <Drawer open={drawer} onClose={close} />
    </DrawerCtx.Provider>
  );
}
