import React, { useState } from 'react';
import { Badge, Src, PanelHead, scoreSignal, fmt, NextLink } from '../lib.jsx';

function ScoreCard({ sig, s, asOf, live }) {
  const r = scoreSignal(sig, asOf);
  const passes = r.total >= s.threshold && !r.stale;
  return (
    <div className={`score-card ${r.stale ? 'stale' : ''} ${live ? 'live' : ''}`}>
      <div className="score-top">
        <div>
          <div className="eyebrow">{sig.label}</div>
          <div className="mono small">Dated {fmt(sig.date, true)} · {r.age} days old on {fmt(asOf)} <Src id={sig.src} /></div>
        </div>
        <div className="score-total">
          <span className="mono big">{r.total}</span>
          <span className="mono small">/ 100</span>
        </div>
      </div>
      <div className="meter" role="img" aria-label={`Score ${r.total} out of 100, threshold ${s.threshold}`}>
        <i className="fill" style={{ width: `${r.total}%` }} />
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

export default function Signal({ s }) {
  const [broken, setBroken] = useState(false);
  const [cto, sap] = s.signals;
  const asOf = s.storyDate;

  return (
    <div className="art-stack">
      <div className="panel clipping">
        <PanelHead title={s.publisher}><Src id={s.row.proof}>open the release</Src></PanelHead>
        <h3 className="headline">{s.headline}</h3>
        <ul className="facts">
          {s.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>

      <div className="panel">
        <PanelHead title="Signal record"><Badge kind="simulated" label="RECORD SIMULATED" /></PanelHead>
        <dl className="sig-row">
          <div><dt>Signal</dt><dd>{s.row.signal}</dd></div>
          <div><dt>Proof</dt><dd><Src id={s.row.proof}>press release</Src></dd></div>
          <div><dt>Expires</dt><dd>{s.row.expires} <Badge kind="assumed" id="window" /></dd></div>
          <div><dt>Owner</dt><dd>{s.row.owner}</dd></div>
          <div><dt>Next step</dt><dd>{s.row.next}</dd></div>
        </dl>
      </div>

      <div className="panel">
        <PanelHead title="How strong is it?">
          <Badge kind="working" label="MATH WORKING" />
          <Badge kind="assumed" id="weights" label="WEIGHTS ASSUMED" />
        </PanelHead>
        <ScoreCard sig={cto} s={s} asOf={asOf} live />
        {broken && (
          <>
            <ScoreCard sig={sap} s={s} asOf={asOf} />
            <div className="alert" role="status">
              <div className="stamp mono">FLAGGED</div>
              <strong>{s.breakIt.alertTitle}</strong>
              <p>{s.breakIt.alert}</p>
              <p className="mono small">{s.breakIt.fixer}</p>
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
