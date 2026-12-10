import React, { useState } from 'react';
import { Badge, PanelHead, NextLink, Rich, Src } from '../lib.jsx';

// Amit's note 2: work out the CTDO's priorities, then place Grid's strengths against Tractor Supply's
// needs on a 2x2 and pick the overlap. Evidence per item is sourced; the placement is ASSUMED.
const PICK = 60; // both axes above this line = the overlap quadrant

export default function Priorities({ s }) {
  const [sel, setSel] = useState(s.items[0].id);
  const it = s.items.find((x) => x.id === sel);
  const idx = s.items.findIndex((x) => x.id === sel);
  const nextIt = s.items[idx + 1];
  const inPick = (x) => x.need >= PICK && x.strength >= PICK;

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="Tractor Supply need against Grid strength">
          <Badge kind="assumed" id="placement" label="Placement assumed" />
        </PanelHead>
        <div className="pri">
          <div className="pri-plot" role="group" aria-label={`${s.axes.y} up, ${s.axes.x} across`}>
            <div className="pri-pick" style={{ left: `${PICK}%`, bottom: `${PICK}%` }}><span className="mono">{s.axes.pick}</span></div>
            <i className="pri-mid x" style={{ left: `${PICK}%` }} aria-hidden />
            <i className="pri-mid y" style={{ bottom: `${PICK}%` }} aria-hidden />
            {s.items.map((x, i) => (
              <button key={x.id} type="button" className={`pri-dot ${sel === x.id ? 'sel' : ''} ${inPick(x) ? 'in' : ''} ${x.track === 'Dropped' ? 'drop' : ''}`}
                style={{ left: `${x.strength}%`, bottom: `${x.need}%` }} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}
                aria-label={`${i + 1}. ${x.label}: need ${x.need}, Grid strength ${x.strength}. ${x.track}`}>
                <span className="mono">{i + 1}</span>
              </button>
            ))}
            <span className="pri-ax y mono">{s.axes.y} ↑</span>
            <span className="pri-ax x mono">{s.axes.x} →</span>
          </div>
          <ol className="pri-list">
            {s.items.map((x, i) => (
              <li key={x.id}>
                <button type="button" className={sel === x.id ? 'sel' : ''} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}>
                  <span className="mono n">{i + 1}</span>
                  <span className="pri-l">{x.label}</span>
                  <span className={`pri-track ${inPick(x) ? 'in' : ''}`}>{x.track}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="pri-detail" aria-live="polite">
          <div className="pane-head"><strong>{idx + 1}. {it.label}</strong><span className={`pri-track ${inPick(it) ? 'in' : ''}`}>{it.track}</span></div>
          <dl className="record">
            <div><dt>Their need</dt><dd><Rich text={it.needWhy} /></dd></div>
            <div><dt>Grid strength</dt><dd><Rich text={it.strengthWhy} /></dd></div>
          </dl>
        </div>
        <div className="actions">
          {nextIt
            ? <button className="btn primary" onClick={() => setSel(nextIt.id)}>Next item: {nextIt.label} ↗</button>
            : <NextLink from={s.id} />}
        </div>
        <p className="task-text pri-verdict">{s.verdict}</p>
      </div>

      <div className="panel">
        <PanelHead title="What we triangulated from" />
        <dl className="record">
          {s.inputs.map((x) => (
            <div key={x.k} className={x.found ? '' : 'pending'}>
              <dt>{x.k}</dt>
              <dd>{x.v} {x.src && <Src id={x.src} />} {!x.found && <span className="tag">Not found</span>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
