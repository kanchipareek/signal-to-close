import React, { useRef, useState } from 'react';
import { Badge, Src, PanelHead, scoreSignal, fmt, NextLink, addDays, daysBetween, todayISO, useCountUp } from '../lib.jsx';

function ScoreCard({ sig, s, asOf, live }) {
  const r = scoreSignal(sig, asOf);
  const passes = r.total >= s.threshold && !r.stale;
  const ref = useRef(null);
  const shown = useCountUp(r.total, ref);
  return (
    <div ref={ref} className={`score-card ${r.stale ? 'stale' : ''} ${live ? 'live' : ''}`}>
      <div className="score-top">
        <div>
          <div className="eyebrow">{sig.label}</div>
          <div className="mono small">Dated {fmt(sig.date, true)} · {r.age} days old on {fmt(asOf)} <Src id={sig.src} /></div>
        </div>
        <div className="score-total">
          <span className="mono big"><span aria-hidden="true">{Math.round(shown)}</span><span className="sr-only">{r.total}</span></span>
          <span className="mono small">/ 100</span>
        </div>
      </div>
      <div className="meter" role="img" aria-label={`Score ${r.total} out of 100, threshold ${s.threshold}`}>
        <i className="fill" style={{ width: `${shown}%` }} />
        <i className="threshold" style={{ left: `${s.threshold}%` }} />
      </div>
      <table className="factors">
        <tbody>
          {r.parts.map((p) => (
            <tr key={p.id}>
              <th scope="row">{p.label}<span>{p.rule}</span></th>
              <td className="mono">{p.value.toFixed(2)} × {p.weight}</td>
              <td className="mono pts">{Number.isInteger(p.points) ? p.points : p.points.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fit-why"><span className="mono k">Fit, judged by a person</span> {sig.fitWhy}</p>
      <p className={`verdict mono ${passes ? 'pass' : 'fail'}`}>
        {r.stale
          ? `Stale: older than 90 days. Does not trigger outreach.`
          : passes
            ? `Above ${s.threshold}. Triggers the next step.`
            : `Below ${s.threshold}. Logged, no action.`}
      </p>
    </div>
  );
}

const MAX_AGE = 100;
const NRF = '2027-01-11';

// Drag the date the signal is scored on: the score falls as the news ages and stops triggering below the line.
function AgeSlider({ sig, s, age, setAge }) {
  const cross = Array.from({ length: MAX_AGE + 1 }, (_, d) => d).find((d) => scoreSignal(sig, addDays(sig.date, d)).total < s.threshold);
  const today = daysBetween(sig.date, todayISO());
  const marks = [
    { d: 0, label: 'Release' },
    today >= 0 && today <= MAX_AGE ? { d: today, label: 'Today', now: true } : null,
    { d: cross, label: `Below ${s.threshold}` },
    { d: daysBetween(sig.date, NRF), label: 'NRF' },
  ].filter(Boolean);
  return (
    <div className="age">
      <div className="age-top">
        <label htmlFor="sig-age">Score it on <strong className="mono">{fmt(addDays(sig.date, age), true)}</strong></label>
        <span className="muted">{age === 0 ? 'the day it was published' : `${age} days after the release`}</span>
      </div>
      <div className="age-track">
        <input id="sig-age" type="range" min="0" max={MAX_AGE} value={age} onChange={(e) => setAge(Number(e.target.value))}
          aria-valuetext={`${fmt(addDays(sig.date, age), true)}, ${age} days old`} />
        <i className="age-cross" style={{ left: `${(cross / MAX_AGE) * 100}%` }} aria-hidden />
      </div>
      <div className="age-marks">
        {marks.map((m) => (
          <button key={m.label} type="button" className={`age-mark ${m.now ? 'now' : ''} ${age === m.d ? 'on' : ''}`}
            style={{ left: `${(m.d / MAX_AGE) * 100}%` }} onClick={() => setAge(m.d)}>
            {m.label}<span className="mono">{fmt(addDays(sig.date, m.d))}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Signal({ s }) {
  const [broken, setBroken] = useState(false);
  const [age, setAge] = useState(0);
  const [cto, sap] = s.signals;
  const asOf = addDays(cto.date, age);

  return (
    <div className="art-stack">
      <div className="panel clipping">
        <PanelHead title={s.publisher}><Src id={s.row.proof}>open the release</Src></PanelHead>
        <h3 className="headline">{s.headline}</h3>
        <ul className="facts">
          {s.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <dl className="sig-row">
          <div><dt>Logged as</dt><dd>{s.row.signal} <Badge kind="simulated" label="Record simulated" /></dd></div>
          <div><dt>Owner</dt><dd>{s.row.owner}</dd></div>
          <div><dt>Expires</dt><dd>{s.row.expires} <Badge kind="assumed" id="window" /></dd></div>
          <div><dt>Next step</dt><dd>{s.row.next}</dd></div>
        </dl>
      </div>

      <div className="panel">
        <PanelHead title="How strong is it?">
          <Badge kind="working" label="Math working" />
          <Badge kind="assumed" id="weights" label="Weights assumed" />
        </PanelHead>
        <AgeSlider sig={cto} s={s} age={age} setAge={setAge} />
        <ScoreCard sig={cto} s={s} asOf={asOf} live />
        {broken && (
          <>
            <ScoreCard sig={sap} s={s} asOf={s.storyDate} />
            <div className="alert" role="status">
              <div className="stamp">Flagged</div>
              <strong>{s.breakIt.alertTitle}</strong>
              <p>{s.breakIt.alert}</p>
              <p className="small">{s.breakIt.fixer}</p>
            </div>
          </>
        )}
        <div className="actions">
          <button className={broken ? 'btn break' : 'btn primary'} onClick={() => setBroken(!broken)}>
            {broken ? s.breakIt.undo : s.breakIt.button}
          </button>
          {broken && <NextLink from={s.id} />}
        </div>
      </div>
    </div>
  );
}
