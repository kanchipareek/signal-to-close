import React, { useState } from 'react';
import story from '../story.json';
import { Badge, PanelHead, daysBetween, clockState, NextLink, CountUp } from '../lib.jsx';

// Screen 9: won, or not now. Both paths are handled; the measures are calculated from the story dates.
function Measure({ m }) {
  if (m.calc === 'days') {
    return <dd><span className="mono">{daysBetween(m.from, m.to)} days</span> <Badge kind="working" label="Calculated" /></dd>;
  }
  if (m.calc === 'window') {
    const c = clockState(m.date);
    const inside = c.state === 'running';
    return <dd><span className="mono">{inside ? `Yes · day ${c.used} of ${c.days}` : 'No'}</span> <Badge kind="working" label="Calculated" /></dd>;
  }
  return <dd>{m.v} <Badge kind="simulated" /></dd>;
}

export default function Close({ s }) {
  const [path, setPath] = useState('won');
  const { won, notnow } = s;

  return (
    <div className="art-stack">
      <div className="panel" aria-live="polite">
        <div className="seg" role="group" aria-label="Which path">
          <button aria-pressed={path === 'won'} onClick={() => setPath('won')}>{won.label}</button>
          <button aria-pressed={path === 'notnow'} onClick={() => setPath('notnow')}>{notnow.label}</button>
        </div>

        {path === 'won' ? (
          <>
            <PanelHead title="Opportunity">
              <Badge kind="simulated" label="Stages simulated" />
            </PanelHead>
            <h3>{won.deal}</h3>
            <div className="deal-value">
              {/^\$[\d,]+$/.test(won.value)
                ? <CountUp className="mono" value={Number(won.value.replace(/\D/g, ''))} format={(x) => `$${x.toLocaleString('en-US')}`} />
                : <span className="mono">{won.value}</span>}
              <Badge kind="assumed" id={won.valueAssumed} label="Profile average, not a quote" />
            </div>
            <ol className="stages">
              {won.stages.map((st) => (
                <li key={st.label} className={`stage ${st.state}`}>
                  <span className="mono stage-mark">{st.state === 'done' ? '✓' : st.state === 'current' ? '●' : '○'}</span>
                  <span className="stage-label">{st.label}</span>
                  {st.date && <span className="mono stage-date">{st.date}</span>}
                </li>
              ))}
            </ol>
            <p className="task-text">{won.next}</p>
          </>
        ) : (
          <>
            <PanelHead title="Nurture, then back to signal">
              <Badge kind="simulated" />
            </PanelHead>
            <ol className="steps">
              {notnow.steps.map((st, i) => (
                <li key={st.label} className="done">
                  <span className="mono n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="event-row">
                    <span className="ev-label">{st.label} {st.assumed && <Badge kind="assumed" id={st.assumed} />}</span>
                    <span className="ev-who">{st.who}</span>
                  </span>
                </li>
              ))}
            </ol>
          </>
        )}
        <div className="actions">
          {path === 'won'
            ? <button className="btn primary" onClick={() => setPath('notnow')}>{story.ui.otherPath}: {notnow.label} ↗</button>
            : <NextLink from={s.id} />}
        </div>
      </div>

      <div className="panel">
        <PanelHead title="What gets measured" />
        <dl className="record measures">
          {s.measures.map((m) => (
            <div key={m.k}><dt>{m.k}</dt><Measure m={m} /></div>
          ))}
        </dl>
      </div>

      {s.feedback && (
        <div className="panel">
          <PanelHead title={s.feedback.title}><Badge kind="simulated" label="Reasons simulated" /></PanelHead>
          <div className="table-scroll">
            <table className="contacts">
              <thead><tr>{s.feedback.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {s.feedback.rows.map((r) => (
                  <tr key={r.reason}><td><strong>{r.reason}</strong></td><td>{r.change}</td><td><span className="tag">{r.where}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine">{s.feedback.note}</p>
        </div>
      )}
    </div>
  );
}
