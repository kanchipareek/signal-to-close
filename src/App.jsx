import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import story from './story.json';
import { DrawerCtx, LensCtx, Badge, Rich, Title, clockState, fmt, useDrawer, daysBetween, todayISO, reducedMotion } from './lib.jsx';
import BuyerInbox from './screens/BuyerInbox.jsx';
import Icp from './screens/Icp.jsx';
import Signal from './screens/Signal.jsx';
import Priorities from './screens/Priorities.jsx';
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
import logoDark from './assets/logo-lockup-dark.svg?raw';
import logoLight from './assets/logo-lockup-light.svg?raw';

const FULL = { start: Start };
const BUILT = { journey: Journey, 'before-after': BeforeAfter, icp: Icp, signal: Signal, priorities: Priorities, 'buying-group': BuyingGroup, contacts: Contacts,
  outreach: Outreach, event: Event, engagement: Engagement, close: Close, 'whats-real': Final };
const { meta, rail, screens, ui, glossary, sources, assumptions, buyerLens } = story;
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

const THEME_KEY = 'stc-theme-2'; // renamed so earlier saved choices reset: everyone starts on dark
const root = document.documentElement;
// Dark by default. The viewer can flip to light; the choice is remembered on this device.
// The theme lives on our own attribute (data-stc), never on color-scheme or data-theme, which a host page can set.
const storedTheme = () => { try { const v = localStorage.getItem(THEME_KEY); return v === 'light' || v === 'dark' ? v : null; } catch { return null; } };

function useTheme() {
  const [theme, setTheme] = useState(() => root.dataset.stc || storedTheme() || 'dark');
  useEffect(() => { root.dataset.stc = theme; }, [theme]);
  const toggle = useCallback(() => {
    setTheme((cur) => {
      const next = cur === 'dark' ? 'light' : 'dark';
      root.dataset.stc = next;
      try { localStorage.setItem(THEME_KEY, next); } catch { /* private window: still switches for this visit */ }
      return next;
    });
  }, []);
  return [theme, toggle];
}

// Which section is under the reading line (a third of the way down the screen).
function useActive() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const probe = window.innerHeight * 0.35;
      let a = 0;
      screens.forEach((x, k) => { const el = document.getElementById(x.id); if (el && el.getBoundingClientRect().top <= probe) a = k; });
      setActive(a);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return active;
}

const firstOfStage = (id) => screens.find((x) => x.stage === id)?.id;
const lastStageAt = screens.reduce((acc, x, k) => (x.stage ? k : acc), 0);

// The account's route: eight stations, the token sits where the story is.
function Route({ active }) {
  const here = screens[active];
  let cur = rail.findIndex((r) => r.id === here?.stage);
  if (cur < 0) cur = active > lastStageAt ? rail.length : -1;
  const n = rail.length;
  const fill = cur < 0 ? 0 : Math.min(1, cur / (n - 1));
  return (
    <nav className="route" aria-label="Steps of the account">
      <div className="route-track">
      <span className="route-line" aria-hidden><i style={{ width: `${fill * 100}%` }} /></span>
      <ol>
        {rail.map((r, i) => (
          <li key={r.id} className={i < cur ? 'past' : i === cur ? 'now' : ''}>
            <a href={`#${firstOfStage(r.id)}`} aria-current={i === cur ? 'step' : undefined}>
              <i aria-hidden /><span>{r.label}</span>
            </a>
          </li>
        ))}
      </ol>
      </div>
      <span className="route-now" aria-hidden>{cur >= 0 && cur < n ? rail[cur].label : cur >= n ? "What's real" : 'Overview'}</span>
    </nav>
  );
}

function Clock({ active }) {
  const s = screens[active];
  if (!s?.storyDate || s.noClock) {
    return (
      <div className="clock">
        <span className="clock-main">90-day window</span>
        <span className="clock-sub">26 Oct to 24 Jan</span>
      </div>
    );
  }
  const c = clockState(s.storyDate);
  const rel = daysBetween(todayISO(), s.storyDate);
  const when = rel === 0 ? 'today' : rel < 0 ? `${-rel} day${rel === -1 ? '' : 's'} ago` : `in ${rel} day${rel === 1 ? '' : 's'}`;
  const main = c.state === 'pending' ? `Starts in ${c.startsIn} days` : c.state === 'closed' ? 'Window closed' : `Day ${c.used} of ${c.days}`;
  return (
    <div className="clock" aria-label={`${main}. Story date ${fmt(s.storyDate, true)}`}>
      <span className="clock-main">{main}</span>
      <span className="clock-bar" aria-hidden><i style={{ width: `${(c.used / c.days) * 100}%` }} /></span>
      <span className="clock-sub">{fmt(s.storyDate, true)} <span className={`clock-rel ${rel > 0 ? 'ahead' : ''}`}>· {when}</span></span>
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark';
  return (
    <button type="button" className="icon-btn" onClick={onToggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>
      {dark ? (
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden><circle cx="10" cy="10" r="3.6" fill="currentColor" /><g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <line key={d} x1="10" y1="1.8" x2="10" y2="4" transform={`rotate(${d} 10 10)`} />)}</g></svg>
      ) : (
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden><path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

function LensSwitch({ lens, onLens }) {
  return (
    <div className="lens-switch" role="group" aria-label={buyerLens.switchLabel}>
      {['seller', 'buyer'].map((k) => (
        <button key={k} type="button" aria-pressed={lens === k} onClick={() => onLens(k)}>{buyerLens[k]}</button>
      ))}
    </div>
  );
}

function Masthead({ active, theme, onTheme, open, lens, onLens, onPresent }) {
  return (
    <header className="mast">
      <div className="wrap mast-top">
        <div className="brand-row">
          {/* Motive GTM lockup: Amit's supplied SVGs, inlined unchanged so they use the page's Geist (an <img> would fall back to Arial) */}
          <a className="lockup" href="#start" title="Back to start">
            <span className="logo-dark" dangerouslySetInnerHTML={{ __html: logoDark }} />
            <span className="logo-light" dangerouslySetInnerHTML={{ __html: logoLight }} />
          </a>
          <a className="brand" href="#start">{meta.product}<span>{meta.seller} × {meta.account}</span></a>
        </div>
        <Clock active={active} />
        <div className="mast-actions">
          <LensSwitch lens={lens} onLens={onLens} />
          <button className="btn band hide-sm" onClick={() => open({ type: 'sources' })}>Labels and sources</button>
          <button className="btn band hide-sm" onClick={onPresent} title="Presenter mode (P)">{ui.present}</button>
          <ThemeToggle theme={theme} onToggle={onTheme} />
        </div>
      </div>
      <div className="wrap"><Route active={active} /></div>
    </header>
  );
}

function PresentBar({ onExit }) {
  return (
    <div className="present-bar" role="status">
      <div className="present-top"><strong>{ui.presenting}</strong><button className="btn band" onClick={onExit}>{ui.exit}</button></div>
      <div className="present-keys">{ui.presentKeys.map(([k, v]) => <span key={k}><kbd>{k}</kbd> {v}</span>)}</div>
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
            <Badge kind="assumed" />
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
        {(open.type === 'legend' || open.type === 'sources') && (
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
            <div className="eyebrow">Everything marked assumed</div>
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
    <div className="term-taps"><span className="term-taps-k">Terms on this step</span>
      {terms.map((t) => (
        <button key={t} type="button" className="term-tap" onClick={() => open({ type: 'term', id: t })}
          aria-label={`What ${glossary[t].term} means`}>
          {glossary[t].term}<span className="q" aria-hidden>?</span>
        </button>
      ))}
    </div>
  );
}

// Who acts at this step, one line under the story. The full what / who / what's seen next is the journey table.
function WhoActs({ s }) {
  if (!s.strip?.acted || !s.stage) return null;
  return <p className="who-acts"><span>{ui.stripLabels.acted}</span>{s.strip.acted}</p>;
}

function NotBuilt({ s }) {
  return (
    <div className="panel notbuilt">
      <div className="eyebrow">Not built yet</div>
      <p>{story.storyboard[s.kind]}</p>
    </div>
  );
}

function Section({ s, isActive, lens }) {
  if (FULL[s.id]) {
    return (
      <section className={`wrap screen full ${isActive ? 'is-active' : ''}`} id={s.id}>
        {React.createElement(FULL[s.id], { s })}
      </section>
    );
  }
  const Art = BUILT[s.id];
  // In the buyer's view every step shows Tractor Supply's inbox on that date. Engagement already is the buyer's side.
  const buyerSide = lens === 'buyer' && s.stage && s.id !== 'engagement';
  return (
    <section className={`wrap screen ${s.layout === 'stack' ? 'stack' : 'split'} ${isActive ? 'is-active' : ''}`} id={s.id}>
      <div className="story">
        {s.eyebrow && <div className="eyebrow signal">{s.eyebrow}</div>}
        <h1><Title text={s.title} /></h1>
        {s.lede && <p className="lede">{s.lede}</p>}
        {(s.body || []).map((b, j) => <p key={j}><Rich text={b} /></p>)}
        <WhoActs s={s} />
        <TermTaps terms={s.terms} />
      </div>
      <div className="artifact">
        {lens === 'buyer' && s.id === 'engagement' && <p className="lens-note">{buyerLens.engagementNote}</p>}
        {buyerSide ? <BuyerInbox s={s} /> : Art ? <Art s={s} /> : <NotBuilt s={s} />}
      </div>
    </section>
  );
}

export default function App() {
  const hash = useHash();
  const [drawer, setDrawer] = useState(null);
  const open = useCallback((d) => setDrawer(d), []);
  const close = useCallback(() => setDrawer(null), []);
  const [theme, toggleTheme] = useTheme();
  const active = useActive();
  const [lens, setLensRaw] = useState('seller');
  // Switching view changes heights; keep the section you are reading where it was on screen.
  const anchor = useRef(null);
  const setLens = useCallback((v) => {
    const el = document.getElementById(screens[active]?.id);
    anchor.current = el ? { el, top: el.getBoundingClientRect().top } : null;
    setLensRaw(v);
  }, [active]);
  useLayoutEffect(() => {
    const a = anchor.current; anchor.current = null;
    if (a) window.scrollBy(0, a.el.getBoundingClientRect().top - a.top);
  }, [lens]);
  const [presenting, setPresenting] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle('presenting', presenting); }, [presenting]);
  useEffect(() => { document.documentElement.dataset.lens = lens; }, [lens]);

  // Sections fade and rise into place as they come on screen, once each. Anything on screen at load is
  // never hidden, so the first view, deep links and screenshots always show finished content.
  useEffect(() => {
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.dataset.reveal = 'in'; io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.04 });
    const t0 = setTimeout(() => {
      document.querySelectorAll('section.screen').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return;
        el.dataset.reveal = 'wait'; // a data attribute, because React rewrites className when the active step changes
        io.observe(el);
      });
    }, 60);
    return () => { clearTimeout(t0); io.disconnect(); };
  }, []);

  // Deep links (#signal, #buying-group ...) scroll to that section on load.
  useEffect(() => {
    if (!hash || hash === 'storyboard') return;
    const go = () => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    go();
    // Web fonts change line heights after first paint; land again once they are in.
    document.fonts?.ready.then(() => requestAnimationFrame(go));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Arrow keys move between sections. In presenter mode, right first runs the screen's main action
  // (the one filled button), and only moves on once that button has become "Next".
  useEffect(() => {
    const k = (e) => {
      if (drawer || e.target.closest?.('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'p' || e.key === 'P') { setPresenting((v) => !v); return; }
      if (e.key === 'Escape' && presenting) { setPresenting(false); return; }
      const fwd = e.key === 'ArrowRight' || (presenting && e.key === 'PageDown');
      const back = e.key === 'ArrowLeft' || (presenting && e.key === 'PageUp');
      if (!fwd && !back) return;
      const tops = screens.map((x) => document.getElementById(x.id)?.getBoundingClientRect().top ?? 0);
      const cur = tops.reduce((acc, t, idx) => (t <= window.innerHeight * 0.35 ? idx : acc), 0);
      if (fwd && presenting) {
        const btn = document.getElementById(screens[cur].id)?.querySelector('.artifact button.btn.primary');
        if (btn) { e.preventDefault(); btn.click(); btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
      }
      const to = screens[cur + (fwd ? 1 : -1)];
      if (to) { e.preventDefault(); document.getElementById(to.id)?.scrollIntoView({ behavior: 'smooth' }); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [drawer, presenting]);

  if (hash === 'storyboard') return <DrawerCtx.Provider value={open}><Storyboard /><Drawer open={drawer} onClose={close} /></DrawerCtx.Provider>;

  return (
    <DrawerCtx.Provider value={open}>
     <LensCtx.Provider value={lens}>
      <Masthead active={active} theme={theme} onTheme={toggleTheme} open={open} lens={lens} onLens={setLens} onPresent={() => setPresenting(true)} />
      <main className="article">
        {screens.map((s, k) => <Section key={s.id} s={s} isActive={k === active} lens={lens} />)}
      </main>
      <footer className="wrap colophon">
        <p>{meta.disclaimer}</p>
        <button className="btn ghost" onClick={() => open({ type: 'sources' })}>All sources and assumptions</button>
      </footer>
      {presenting && <PresentBar onExit={() => setPresenting(false)} />}
      <Drawer open={drawer} onClose={close} />
     </LensCtx.Provider>
    </DrawerCtx.Provider>
  );
}
