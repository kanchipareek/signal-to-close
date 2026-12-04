import React, { useState } from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, scoreSignal, fmt, NextLink } from '../lib.jsx';

export default function Contacts({ s }) {
  const [step, setStep] = useState(0); // 0 = nothing run yet, 1..5 = steps done
  const [broken, setBroken] = useState(false);
  const sigScreen = story.screens.find((x) => x.id === 'signal');
  const score = scoreSignal(sigScreen.signals[0], s.storyDate).total;

  // Map story steps (1..5) to log steps (0..4): log step n shows after story step n+1 runs.
  const logShown = s.log.filter((l) => l.step === 0 || l.step <= step - 1);
  const newest = step === 0 ? 0 : step - 1;
  const verified = step >= 3;
  const merged = step >= 4;
  const landed = step >= 5;
  const rows = step >= 2 ? s.contacts.filter((c) => !(merged && c.duplicateOf)) : [];

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="Five checks before anything lands">
          <Badge kind="working" label="CHECKS WORKING" />
          <Badge kind="simulated" label="RECORDS SIMULATED" />
        </PanelHead>
        <ol className="steps">
          {s.steps.map((st, i) => (
            <li key={st.label} className={i < step ? 'done' : i === step ? 'todo next' : 'todo'}>
              <span className="mono n">{i < step ? '✓' : String(i + 1).padStart(2, '0')}</span>
              <span><strong>{st.label}.</strong> {st.text}</span>
            </li>
          ))}
        </ol>
        <div className="actions">
          {step < s.steps.length ? (
            <button className="btn primary" onClick={() => setStep(step + 1)}>Run step {step + 1}: {s.steps[step].label}</button>
          ) : <NextLink from={s.id} />}
          {step > 0 && <button className="btn" onClick={() => { setStep(0); setBroken(false); }}>Start over</button>}
        </div>
      </div>

      {rows.length > 0 && (
        <div className="panel">
          <PanelHead title="Contacts"><span className="mono small">Addresses masked</span></PanelHead>
          <table className="contacts">
            <thead><tr><th>Name</th><th>Title</th><th>Email</th>{verified && <th>Check</th>}</tr></thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className={c.duplicateOf && step === 3 ? 'dupe' : ''}>
                  <td>{c.name}{c.realName && <> <Src id="tsco-pr" /></>}</td>
                  <td>{c.title}{c.duplicateOf && step === 3 && <span className="mono tag">possible duplicate</span>}</td>
                  <td className="mono">{c.email}</td>
                  {verified && <td className={`mono status ${c.status}`}>{c.status}</td>}
                </tr>
              ))}
              {broken && (
                <tr className="blocked">
                  <td>{s.breakIt.badRecord.name}</td>
                  <td>{s.breakIt.badRecord.title}</td>
                  <td className="mono">address masked</td>
                  {verified && <td className="mono status blocked">blocked</td>}
                </tr>
              )}
            </tbody>
          </table>
          {broken && (
            <div className="alert" role="status">
              <div className="stamp mono">BLOCKED</div>
              <strong>{s.breakIt.alertTitle}</strong>
              <p>{s.breakIt.alert}</p>
              <p className="mono small">{s.breakIt.fixer}</p>
            </div>
          )}
          <div className="actions">
            <button className="btn break" onClick={() => setBroken(!broken)}>{broken ? s.breakIt.undo : s.breakIt.button}</button>
          </div>
        </div>
      )}

      <div className="crm-split">
        <div className="panel">
          <PanelHead title="CRM record"><Badge kind="simulated" /></PanelHead>
          <dl className="record">
            {s.record.map((r) => {
              const pending = !landed && ['Why now', 'Signal strength', 'Signal expires', 'Next step'].includes(r.k);
              return (
                <div key={r.k} className={pending ? 'pending' : landed && ['Why now', 'Signal strength', 'Signal expires', 'Next step'].includes(r.k) ? 'fresh' : ''}>
                  <dt>{r.k}</dt>
                  <dd>
                    {pending ? <span className="mono muted">empty</span> : r.v === 'score'
                      ? <span className="mono">{score} / 100 <span className="muted">as of {fmt(s.storyDate)}</span></span>
                      : r.v}
                    {!pending && r.src && <> <Src id={r.src} /></>}
                    {!pending && r.assumed && <> <Badge kind="assumed" id={r.assumed} /></>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="panel">
          <PanelHead title="Change log"><span className="mono small">newest highlighted</span></PanelHead>
          <ol className="log mono">
            {broken && (
              <li className="new">
                <span className="t">10:08</span><span className="a">Blocked</span>
                <span className="d">No source link · sent to review queue</span><span className="by">Rule: proof required</span>
              </li>
            )}
            {[...logShown].reverse().map((l, i) => (
              <li key={i} className={l.step === newest && step > 0 ? 'new' : ''}>
                <span className="t">{l.t}</span>
                <span className="a">{l.action}</span>
                <span className="d">{l.detail}</span>
                <span className="by">{l.by}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
