import React from 'react';
import story from './story.json';

// Day 1 shell: palette, type, badges, and a storyboard of all 11 screens
// rendered straight from story.json. Real screens replace this from Day 2.

export function Badge({ kind, children }) {
  const k = kind.toLowerCase();
  return (
    <span className={`badge ${k}`}>
      {children || kind.toUpperCase()}
      {k === 'assumed' && <span className="q" aria-hidden>?</span>}
    </span>
  );
}

// Inline markup from story.json: **bold**, {src:id}, {assumed:id}, {sim}, {term:id}
export function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\{[a-z]+(?::[a-z0-9-]+)?\})/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\{([a-z]+)(?::([a-z0-9-]+))?\}$/);
    if (!m) return <React.Fragment key={i}>{p}</React.Fragment>;
    const [, type, id] = m;
    if (type === 'src') {
      const s = story.sources[id];
      return <a key={i} className="src" href={s?.url} target="_blank" rel="noreferrer" title={s?.title}>source</a>;
    }
    if (type === 'assumed') return <Badge key={i} kind="assumed" />;
    if (type === 'sim') return <Badge key={i} kind="simulated" />;
    if (type === 'term') { const t = story.glossary[id]?.term || ''; return <span key={i} className="term">{t === t.toUpperCase() ? t : t.toLowerCase()}</span>; }
    return null;
  });
}

const swatches = [
  ['Paper', '--paper', '#F3EFE6'], ['Surface', '--card', '#FAF8F2'], ['Ink', '--ink', '#1D1C1A'],
  ['Ink, quiet', '--ink-2', '#5C574E'], ['Rule', '--rule', '#CFC8B8'], ['Accent · signal only', '--rust', '#B4441C'],
  ['Assumed', '--amber', '#A87A12'],
];

export default function App() {
  const { meta, rail, screens, ui, storyboard } = story;
  const labels = ui.stripLabels;
  return (
    <>
      <header className="top">
        <div className="wrap">
          <div className="brand">{meta.product}<small>{meta.subtitle}</small></div>
          <span className="eyebrow">Day 1 · storyboard</span>
        </div>
      </header>
      <div className="disclaimer"><div className="wrap">{meta.disclaimer}</div></div>
      <nav className="rail" aria-label="Journey">
        <div className="wrap">
          <ol>
            {rail.map((r, i) => (
              <li key={r.id} className={i === 1 ? 'here' : ''}><span className="n">{String(i + 1).padStart(2, '0')}</span>{r.label}</li>
            ))}
          </ol>
        </div>
      </nav>

      <main className="wrap">
        <section className="section">
          <p className="eyebrow">Fonts, palette, labels</p>
          <h2>A case file, not a dashboard.</h2>
          <p className="lead">The rail above is the journey every screen shares. Rust marks only the signal and where you are.</p>
          <div className="specimen">
            <div>
              <div className="type-big">Fahim Siddiqui, CTDO. Named 21 Oct.</div>
              <p className="type-body">IBM Plex Sans for the story. Short lines, real nouns. <span className="mono">IBM Plex Mono · 24 Jan 2027 · score 94</span> for facts, so they read like records.</p>
            </div>
            <div>
              <div className="swatches">
                {swatches.map(([n, v, hex]) => (
                  <div className="swatch" key={v}><i style={{ background: `var(${v})` }} />{n}<br />{hex}</div>
                ))}
              </div>
              <ul className="legend">
                {ui.legend.map((l) => (
                  <li key={l.badge}>
                    <span>{l.badge === 'SOURCE' ? <a className="src" href="#">source</a> : <Badge kind={l.badge} />}</span>
                    <span>{l.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section board">
          <p className="eyebrow">Storyboard · all {screens.length} screens · words from story.json</p>
          <h2>One account, start to finish.</h2>
          <p className="lead">Left is the story, as it will read. Right describes what the screen shows. Check the wording here before any screen is built.</p>
          {screens.map((s, i) => (
            <article className={`frame ${s.stage ? 'on' : ''}`} key={s.id} id={s.id}>
              <div className="num">{String(i).padStart(2, '0')}</div>
              <div className="body">
                <div className="eyebrow">{s.eyebrow}{s.storyDate ? ` · ${s.storyDate}` : ''}</div>
                <h3>{s.title} {s.titleBadge && <Badge kind="simulated" />}</h3>
                {s.lede && <p>{s.lede}</p>}
                {(s.body || []).map((b, j) => <p key={j}><Rich text={b} /></p>)}
              </div>
              <div className="art">
                <div className="eyebrow">#{s.id}</div>
                {storyboard[s.kind]}
              </div>
              <div className="strip">
                {['happened', 'acted', 'next'].map((k) => (
                  <div key={k}><b>{labels[k]}</b>{s.strip[k]}</div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>
      <footer className="foot"><div className="wrap">{Object.keys(story.sources).length} public sources · {Object.keys(story.assumptions).length} labelled assumptions</div></footer>
    </>
  );
}
