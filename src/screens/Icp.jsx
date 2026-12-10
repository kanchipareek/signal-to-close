import React, { useState } from 'react';
import { Badge, Rich, Src, PanelHead, NextLink, CountUp } from '../lib.jsx';

export default function Icp({ s }) {
  const [applied, setApplied] = useState(1);
  const done = applied === s.filters.length;
  const current = s.filters[applied - 1];
  const nextF = s.filters[applied];

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="The ICP, in three lines" />
        <dl className="record">
          {s.profile.map((p) => (
            <div key={p.k}><dt>{p.k}</dt><dd>{p.v}</dd></div>
          ))}
          {s.exclude && <div className="exclude"><dt>{s.exclude.k}</dt><dd><Rich text={s.exclude.v} /></dd></div>}
        </dl>
      </div>

      <div className="panel">
        <PanelHead title="Filters, one at a time">
          <Badge kind="simulated" label="Counts simulated" />
          <Badge kind="working" label="Checks working" />
        </PanelHead>

        <div className="count-row" aria-live="polite">
          <CountUp className="count mono" value={current.count} format={(x) => x.toLocaleString('en-US')} />
          <span className="count-label">{current.count === 1 ? 'account fits all four' : 'accounts left'}</span>
        </div>

        <ol className="filters">
          {s.filters.map((f, i) => {
            const on = i < applied;
            return (
              <li key={f.label} className={`filter ${on ? 'on' : 'off'} ${i === applied - 1 ? 'latest' : ''}`}>
                <div className="filter-top">
                  <span className="mono filter-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="filter-label">{f.label}</span>
                  <span className="mono filter-count">{on ? f.count.toLocaleString('en-US') : '·'}</span>
                </div>
                {on && (
                  <div className="filter-body">
                    <p className="why"><span className="mono k">Why</span> <Rich text={f.why} /></p>
                    <p className="check"><span className="mono k">Tractor Supply</span> <span className="tick" aria-hidden>✓</span> {f.check} <Src id={f.checkSrc} /></p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="actions">
          {!done ? (
            <button className="btn primary" onClick={() => setApplied(applied + 1)}>
              Add filter: {nextF.label}
            </button>
          ) : <NextLink from={s.id} />}
          {applied > 1 && <button className="btn" onClick={() => setApplied(1)}>Start over</button>}
        </div>
        <p className="fine">{s.countsNote}</p>
      </div>

      {done && (
        <div className="panel account-card">
          <PanelHead title="One account left" />
          <h3>Tractor Supply Company</h3>
          <p className="mono small">Rural lifestyle retail · 2,602 stores · 49 states <Src id="tsco-10k" /></p>
          <p>Passes all four filters. It goes on the target list and the system starts watching it for a signal.</p>
        </div>
      )}
    </div>
  );
}
