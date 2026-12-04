import React, { useState } from 'react';
import story from '../story.json';
import { Badge, PanelHead, NextLink } from '../lib.jsx';

const STAMP = story.screens.find((x) => x.id === 'outreach').previewStamp;

// Screen 7: NRF. Four steps, then one branch: he came, or he didn't.
export default function Event({ s }) {
  const keys = Object.keys(s.branches);
  const [b, setB] = useState(keys[0]);
  const br = s.branches[b];

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="NRF 2027 · Javits Center, New York">
          <Badge kind="simulated" label="Meeting simulated" />
          <Badge kind="assumed" id="gd-nrf27" label="Grid Dynamics at NRF" />
        </PanelHead>
        <ol className="steps event-steps">
          {s.steps.map((st, i) => (
            <li key={st.label} className="done">
              <span className="mono n">{String(i + 1).padStart(2, '0')}</span>
              <span className="event-row">
                <span className="mono ev-date">{st.date}</span>
                <span className="ev-label">{st.label}</span>
                <span className="ev-who">{st.who}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="panel" aria-live="polite">
        <PanelHead title="Then one of two things happens" />
        <div className="seg" role="group" aria-label="Did he attend">
          {keys.map((k) => (
            <button key={k} aria-pressed={b === k} onClick={() => setB(k)}>{s.branches[k].label}</button>
          ))}
        </div>
        <div className="inbox">
          <div className="inbox-from"><strong>Recap email</strong><span className="mono stamp-inline">{STAMP}</span></div>
          <div className="inbox-subject">{br.subject}</div>
          <div className="msg-body">{br.body}</div>
        </div>
        <dl className="record after-msg">
          <div><dt>Next step</dt><dd>{br.next}</dd></div>
          <div><dt>CRM change</dt><dd>{br.crm}</dd></div>
        </dl>
        <div className="actions">
          {b === keys[0]
            ? <button className="btn primary" onClick={() => setB(keys[1])}>{story.ui.otherPath}: {s.branches[keys[1]].label} →</button>
            : <NextLink from={s.id} />}
        </div>
      </div>
    </div>
  );
}
