import React, { useState } from 'react';
import story from '../story.json';
import { Badge, PanelHead, NextLink, Rich, daysBetween, fmt, todayISO } from '../lib.jsx';

// The whole journey as swimlanes: steps across, the people who act down the side.
// A filled dot means that person acts at that step; an open dot on the buyer's lane means the buyer only
// receives something. Pick a step (or press Next step) and the panel under it says what each side sees.
export default function Journey({ s }) {
  const [sel, setSel] = useState(0);
  const st = s.steps[sel];
  const label = (id) => story.rail.find((r) => r.id === id)?.label;
  const dateOf = (id) => story.screens.find((x) => x.id === id)?.storyDate;

  // Today sits after the last step already dated in the past, if a later step is still ahead.
  const today = todayISO();
  let past = -1;
  s.steps.forEach((x, i) => { const d = dateOf(x.to); if (d && daysBetween(d, today) >= 0) past = i; });
  const todayAt = past >= 0 && past < s.steps.length - 1 ? past + 1 : null;

  const acts = (lane, x) => x.who.includes(lane);
  const gets = (lane, x) => lane === 'Buyer' && !x.who.includes('Buyer') && !!x.buyer;

  return (
    <div className="art-stack">
      <div className="panel journey">
        <PanelHead title="Grid Dynamics × Tractor Supply">
          <Badge kind="simulated" />
        </PanelHead>

        <div className="swim-scroll">
          <div className="swim" style={{ '--n': s.steps.length }} role="grid" aria-label="Who acts at each step">
            <div className="swim-corner" role="presentation" />
            {s.steps.map((x, i) => (
              <button key={x.to} type="button" role="columnheader" aria-pressed={sel === i}
                className={`swim-head ${sel === i ? 'on' : ''} ${i < (todayAt ?? 99) ? 'done' : ''}`} onClick={() => setSel(i)}>
                <span className="mono swim-n">{i + 1}</span>
                <span className="swim-l">{label(x.to)}</span>
                <span className="swim-when">{x.when}</span>
              </button>
            ))}
            {s.lanes.map((lane) => (
              <React.Fragment key={lane}>
                <div className={`swim-lane ${lane === 'Buyer' ? 'buyer' : ''}`} role="rowheader">{lane}</div>
                {s.steps.map((x, i) => (
                  <div key={x.to} role="gridcell" className={`swim-cell ${sel === i ? 'on' : ''} ${lane === 'Buyer' ? 'buyer' : ''}`}
                    onClick={() => setSel(i)}>
                    {acts(lane, x) && <i className="dot act" aria-label={`${lane} acts`} />}
                    {gets(lane, x) && <i className="dot gets" aria-label={`${lane} receives`} />}
                  </div>
                ))}
              </React.Fragment>
            ))}
            {todayAt != null && (
              <span className="swim-today" style={{ '--at': todayAt }} aria-label={`Today, ${fmt(today)}`}><b>Today</b></span>
            )}
          </div>
        </div>
        <div className="swim-key">
          <span><i className="dot act" /> {s.keyActs}</span>
          <span><i className="dot gets" /> {s.keyGets}</span>
        </div>

        <div className="swim-detail" aria-live="polite" key={sel}>
          <div className="sd-head">
            <span className="mono swim-n">{sel + 1}</span>
            <strong>{label(st.to)}</strong>
            <span className="muted">{st.when}</span>
            <span className="jr-piece">{st.piece}</span>
            <a className="sd-open" href={`#${st.to}`}>{s.open} ↓</a>
          </div>
          <div className="sd-grid">
            <div><span className="sd-k">{s.cols.does}</span>{st.does}</div>
            <div><span className="sd-k">{s.cols.seller}</span>{st.seller}</div>
            <div className={st.buyer ? '' : 'none'}><span className="sd-k">{s.cols.buyer}</span>{st.buyer || s.nothing}</div>
          </div>
        </div>

        <div className="actions">
          {sel < s.steps.length - 1
            ? <button className="btn primary" onClick={() => setSel(sel + 1)}>{s.nextStep}: {label(s.steps[sel + 1].to)} ↗</button>
            : <NextLink from={s.id} />}
          {sel > 0 && <button className="btn ghost" onClick={() => setSel(0)}>Back to step 1</button>}
        </div>
        <p className="fine"><Rich text={s.note} /></p>
      </div>

      {s.raciTitle && (
        <div className="panel">
          <PanelHead title={s.raciTitle}><Badge kind="assumed" id="roles" label="Grid roles assumed" /></PanelHead>
          <div className="table-scroll">
            <table className="contacts raci">
              <thead>
                <tr><th>Step</th>{s.raciKey.map(([k, v]) => <th key={k}><span className="mono raci-k">{k}</span> {v}</th>)}</tr>
              </thead>
              <tbody>
                {s.steps.map((x, i) => (
                  <tr key={x.to} className={sel === i ? 'on' : ''} onClick={() => setSel(i)}>
                    <td><span className="mono swim-n">{i + 1}</span> {label(x.to)}</td>
                    {s.raciKey.map(([k]) => <td key={k}>{x.raci?.[k]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine"><Rich text={s.raciNote} /></p>
        </div>
      )}
    </div>
  );
}
