import React from 'react';
import story from '../story.json';
import { Badge, Rich } from '../lib.jsx';

// Day 1 storyboard, kept at #storyboard for wording review. Not part of the demo.
export default function Storyboard() {
  const { meta, screens, ui, storyboard } = story;
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#start">{meta.product}<small>{meta.subtitle}</small></a>
          <span className="eyebrow">Storyboard · internal</span>
        </div>
      </header>
      <main className="wrap">
        <section className="section board">
          <p className="eyebrow">All {screens.length} screens · words from story.json</p>
          <h2>One account, start to finish.</h2>
          {screens.map((s, i) => (
            <article className={`frame ${s.stage ? 'on' : ''}`} key={s.id}>
              <div className="num">{String(i).padStart(2, '0')}</div>
              <div className="body">
                <div className="eyebrow">{s.eyebrow}</div>
                <h3>{s.title} {s.titleBadge && <Badge kind="simulated" />}</h3>
                {s.lede && <p>{s.lede}</p>}
                {(s.body || []).map((b, j) => <p key={j}><Rich text={b} /></p>)}
              </div>
              <div className="art"><div className="eyebrow"><a href={`#${s.id}`}>#{s.id}</a></div>{storyboard[s.kind]}</div>
              <div className="strip">
                {['happened', 'acted', 'next'].map((k) => <div key={k}><b>{ui.stripLabels[k]}</b>{s.strip[k]}</div>)}
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
