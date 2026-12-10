import React, { useRef, useState } from 'react';
import { Badge, PanelHead, NextLink, useCountUp, addDays, fmt } from '../lib.jsx';

// Screen 8: the viewer plays the buyer. Each reaction moves the score by a written rule.
// Three rules sit on top of the score (Amit's notes 10-12):
//  - a booked meeting makes the account sales-ready whatever the score (override);
//  - "not now" holds sales-ready routing until the date they gave; a new signal or a meeting lifts the hold;
//  - once sales-ready, the AE has 48 hours to act.
const clamp = (n) => Math.max(0, Math.min(100, n));

export default function Engagement({ s }) {
  const [hist, setHist] = useState([]); // [{ r, before, after, hold, booked }]
  const last = hist[hist.length - 1];
  const score = last ? last.after : s.startScore;
  const hold = last ? last.hold : null; // ISO date or null
  const booked = last ? last.booked : false;
  const top = s.bands[s.bands.length - 1];
  const ready = !hold && (booked || score >= top.min);
  const bandOf = (n) => [...s.bands].reverse().find((b) => n >= b.min);
  const band = hold
    ? { label: s.holdLabel, action: s.holdAction.replace('{date}', fmt(hold, true)) }
    : ready ? top : bandOf(score);
  const meter = useRef(null);
  const shown = useCountUp(score, meter);

  const lead = s.reactions.find((r) => r.override);
  const react = (r) => {
    const nextHold = r.lifts ? null : r.hold ? addDays(s.storyDate, r.hold) : hold;
    setHist([...hist, { r, before: score, after: clamp(score + r.delta), hold: nextHold, booked: booked || !!r.override }]);
  };
  const wasReady = (h) => !h.hold && (h.booked || h.after >= top.min);

  // Funnel math (WORKING) on the stage targets (ASSUMED): out of 100 target accounts.
  let n = 100;
  const counts = s.stages.map((st) => { const here = n; n = (n * st.target) / 100; return here; });
  const signed = n;
  const per = Math.round(100 / signed);
  const show = (x) => (x >= 10 ? Math.round(x) : x.toFixed(1));

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="Account engagement score">
          <Badge kind="working" label="Rules working" />
          <Badge kind="simulated" label="Scores simulated" />
          <Badge kind="assumed" id="weights" label="Weights assumed" />
        </PanelHead>
        <div className={`eng-top ${hold ? 'held' : ''}`} aria-live="polite" ref={meter}>
          <span className="mono eng-score"><span aria-hidden="true">{Math.round(shown)}</span><span className="sr-only">{score}</span></span>
          <span className="eng-band">
            <span className="mono eng-band-label">{band.label}</span>
            <span>{band.action}</span>
          </span>
        </div>
        <div className="eng-bar" role="img" aria-label={`Score ${score} of 100, ${band.label}`}>
          <i className="fill" style={{ width: `${shown}%` }} />
          {s.bands.filter((b) => b.min > 0).map((b) => (
            <span key={b.min} className="eng-tick" style={{ left: `${b.min}%` }}><span className="mono">{b.min}</span></span>
          ))}
        </div>
        <div className="mono eng-scale">{s.bands.map((b) => <span key={b.min}>{b.label}</span>)}</div>
        {booked && !hold && <p className="eng-flag">{s.overrideLabel}</p>}

        <div className="eyebrow why-head">You are the buyer</div>
        <div className="reactions">
          {s.reactions.map((r) => (
            <button key={r.id} className={`${!ready && r.id === lead.id ? 'btn primary' : 'btn'} ${r.system ? 'sys' : ''}`} onClick={() => react(r)}>
              {r.label}<span className="mono delta-tag">{r.override ? 'Ready' : r.delta > 0 ? `+${r.delta}` : r.delta}</span>
            </button>
          ))}
        </div>
        <p className="fine">{s.notScored} {s.startNote}</p>
        {hist.length > 0 && (
          <div className="actions">
            {ready && <NextLink from={s.id} />}
            <button className="btn break" onClick={() => setHist([])}>Reset to {s.startScore}</button>
          </div>
        )}
      </div>

      <div className="panel" aria-live="polite">
        <PanelHead title="What just changed" />
        {last ? (
          <dl className="record">
            <div><dt>{last.r.system ? 'System' : 'Buyer'}</dt><dd>{last.r.label}</dd></div>
            <div className="fresh"><dt>Score</dt><dd className="mono">{last.before} → {last.after} ({last.r.delta > 0 ? '+' : ''}{last.r.delta})</dd></div>
            <div><dt>Rule</dt><dd>{last.r.rule}</dd></div>
            <div className="fresh"><dt>Seller next</dt><dd>{last.r.seller}</dd></div>
            {ready && <div className="fresh sla"><dt>{s.sla.k}</dt><dd>{s.sla.v} <Badge kind="working" label="Rule working" /></dd></div>}
          </dl>
        ) : (
          <p className="task-text muted">Nothing yet. Pick a reaction above.</p>
        )}
        {hist.length > 0 && (
          <ol className="log eng-log" aria-label="Score history">
            {[...hist].reverse().map((h, i) => (
              <li key={hist.length - i} className={i === 0 ? 'new' : ''}>
                <span className="t">#{hist.length - i}</span>
                <span className="a">{h.r.override ? 'ready' : `${h.r.delta > 0 ? '+' : ''}${h.r.delta}`}</span>
                <span className="d">{h.r.label}</span>
                <span className="by">score {h.after} · {h.hold ? s.holdLabel : wasReady(h) ? top.label : bandOf(h.after).label}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="panel">
        <PanelHead title={s.stagesTitle}>
          <Badge kind="assumed" id="targets" label="Targets assumed" />
          <Badge kind="working" label="Math working" />
        </PanelHead>
        <div className="table-scroll">
          <table className="contacts stages-table">
            <thead><tr>{s.stagesCols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {s.stages.map((st, i) => (
                <tr key={st.stage}>
                  <td><strong>{st.stage}</strong></td>
                  <td>{st.when}</td>
                  <td>{st.next}</td>
                  <td>{st.owner}</td>
                  <td className="mono">{st.target}%</td>
                  <td className="mono">{show(counts[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine"><strong>{s.sla.k}.</strong> {s.sla.v} {s.funnelNote.replace('{per}', per)}</p>
      </div>
    </div>
  );
}
