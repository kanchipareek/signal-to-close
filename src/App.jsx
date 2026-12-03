import React, { useEffect, useState, useCallback } from 'react';
import story from './story.json';
import { DrawerCtx, Badge, Rich, clockState, fmt } from './lib.jsx';
import Icp from './screens/Icp.jsx';
import Signal from './screens/Signal.jsx';
import BuyingGroup from './screens/BuyingGroup.jsx';
import Contacts from './screens/Contacts.jsx';
import Storyboard from './screens/Storyboard.jsx';
import Start from './screens/Start.jsx';
import BeforeAfter from './screens/BeforeAfter.jsx';

const FULL = { start: Start };
const BUILT = { 'before-after': BeforeAfter, icp: Icp, signal: Signal, 'buying-group': BuyingGroup, contacts: Contacts };
const { meta, rail, screens, ui, glossary, sources, assumptions } = story;
const navName = (x) => x.short || rail.find((r) => r.id === x.stage)?.label || x.eyebrow;

function useHash() {
  const read = () => (window.location.hash || '').replace('#', '') || 'start';
  const [h, setH] = useState(read);
  useEffect(() => {
    const on = () => { setH(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return h;
}

function Rail({ screen }) {
  useEffect(() => {
    document.querySelector('.rail li.here')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [screen.id]);
  const idx = rail.findIndex((r) => r.id === screen.stage);
  const atEnd = screen.id === 'whats-real';
  const chipIdx = idx >= 0 ? idx : atEnd ? rail.length - 1 : 0;
  return (
    <nav className="rail" aria-label="Journey">
      <div className="wrap">
        <ol>
          {rail.map((r, i) => (
            <li key={r.id} className={`${i === idx ? 'here' : ''} ${idx >= 0 && i < idx ? 'past' : ''}`}>
              <a href={`#${r.id}`} aria-current={i === idx ? 'step' : undefined}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>{r.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="chip-track" aria-hidden>
          <span className={`chip mono ${idx >= 0 ? '' : 'idle'}`} style={{ transform: `translateX(${chipIdx * 100}%)` }}>
            <span>{meta.accountChip}</span>
          </span>
        </div>
      </div>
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
        {open.type !== 'source' && (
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

function Margin({ terms }) {
  if (!terms?.length) return null;
  return (
    <aside className="margin" aria-label="Definitions">
      {terms.map((t) => (
        <p key={t}><span className="mono k">{glossary[t].term}</span>{glossary[t].def}</p>
      ))}
    </aside>
  );
}

function Strip({ s }) {
  return (
    <div className="strip">
      {['happened', 'acted', 'next'].map((k) => (
        <div key={k}><b>{ui.stripLabels[k]}</b>{s.strip[k]}</div>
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

export default function App() {
  const hash = useHash();
  const [drawer, setDrawer] = useState(null);
  const open = useCallback((d) => setDrawer(d), []);
  const close = useCallback(() => setDrawer(null), []);

  const i = Math.max(0, screens.findIndex((s) => s.id === hash));
  const s = screens[i];
  const prev = screens[i - 1];
  const next = screens[i + 1];

  useEffect(() => {
    const k = (e) => {
      if (drawer || e.target.closest?.('input, textarea')) return;
      if (e.key === 'ArrowRight' && next) window.location.hash = next.id;
      if (e.key === 'ArrowLeft' && prev) window.location.hash = prev.id;
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [prev, next, drawer]);

  if (hash === 'storyboard') return <DrawerCtx.Provider value={open}><Storyboard /><Drawer open={drawer} onClose={close} /></DrawerCtx.Provider>;

  const Art = BUILT[s.id];
  return (
    <DrawerCtx.Provider value={open}>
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
      <Rail screen={s} />
      {s.stage && <div className="wrap"><Clock asOf={s.storyDate} /></div>}

      {FULL[s.id] ? (
        <main className="wrap screen full" key={s.id}>
          {React.createElement(FULL[s.id], { s })}
          <Strip s={s} />
        </main>
      ) : (
      <main className="wrap screen" key={s.id}>
        <div className="story">
          <div className="story-text">
            <div className="eyebrow">{s.eyebrow}{s.storyDateLabel ? ` · ${s.storyDateLabel}` : ''}</div>
            <h1>{s.title}</h1>
            {s.lede && <p className="lede">{s.lede}</p>}
            {(s.body || []).map((b, j) => <p key={j}><Rich text={b} /></p>)}
          </div>
          <Margin terms={s.terms} />
        </div>
        <div className="artifact">{Art ? <Art s={s} /> : <NotBuilt s={s} />}</div>
        <Strip s={s} />
      </main>
      )}

      <footer className="wrap pager">
        {prev ? <a className="btn" href={`#${prev.id}`}>← {ui.prev}: {navName(prev)}</a> : <span />}
        <span className="mono muted keys">{i} / {screens.length - 1} · {ui.keys}</span>
        {next ? <a className="btn primary" href={`#${next.id}`}>{ui.next}: {navName(next)} →</a> : <span />}
      </footer>
      <Drawer open={drawer} onClose={close} />
    </DrawerCtx.Provider>
  );
}
