import React, { useState } from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, scoreSignal, fmt, NextLink } from '../lib.jsx';

// Source, check, clean. The run button, the result of the last run and the record it changed sit together,
// so every click shows its effect without scrolling. The tab follows the step that just ran.
const tabFor = (step) => (step === 1 || step === 5 ? 'record' : step >= 2 ? 'contacts' : 'record');

export default function Contacts({ s }) {
  const [step, setStep] = useState(0); // 0 = nothing run yet, 1..5 = steps done
  const [tab, setTab] = useState('record');
  const [broken, setBroken] = useState(false);
  const sigScreen = story.screens.find((x) => x.id === 'signal');
  const score = scoreSignal(sigScreen.signals[0], s.storyDate).total;

  // Log lines and record fields carry the step that writes them (0 = there before any run).
  const logShown = s.log.filter((l) => l.step <= step);
  const justNow = step === 0 ? [] : s.log.filter((l) => l.step === step);
  const verified = step >= 3;
  const merged = step >= 4;
  const rows = step >= 2 ? s.contacts.filter((c) => !(merged && c.duplicateOf)) : [];
  const done = step >= s.steps.length;
  const run = () => { const n = step + 1; setStep(n); setTab(tabFor(n)); };
  const reset = () => { setStep(0); setBroken(false); setTab('record'); };
  const breakIt = () => { setBroken(!broken); setTab('contacts'); };

  const tabs = [
    { id: 'contacts', label: 'Contacts', n: rows.length + (broken ? 1 : 0) },
    { id: 'record', label: 'CRM record' },
    { id: 'log', label: 'Change log', n: logShown.length + (broken ? 1 : 0) },
  ];

  const pc = s.precheck;

  return (
    <div className="art-stack">
      {pc && (
        <div className="panel">
          <PanelHead title={pc.title}>
            <Badge kind="simulated" label="Results simulated" />
          </PanelHead>
          <div className="pre-grid">
            <section>
              <div className="pre-k">{pc.crmTitle}</div>
              <dl className="record">
                {pc.crm.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}
              </dl>
            </section>
            <section>
              <div className="pre-k">{pc.warmTitle}</div>
              <dl className="record">
                {pc.warm.map((x) => (
                  <div key={x.k}><dt>{x.k}</dt><dd>{x.v} <span className="tag">{x.state}</span>{x.assumed && <> <Badge kind="assumed" id={x.assumed} /></>}</dd></div>
                ))}
              </dl>
            </section>
          </div>
          <p className="fine"><span className="rule-tag">Rule</span> {pc.rule}</p>
          <p className="task-text">{pc.result}</p>
        </div>
      )}
      <div className="panel">
        <PanelHead title="Five checks before anything lands">
          <Badge kind="working" label="Checks working" />
          <Badge kind="simulated" label="Records simulated" />
        </PanelHead>

        <ol className="stepper" aria-label="Steps">
          {s.steps.map((st, i) => (
            <li key={st.label} className={i < step ? 'done' : i === step ? 'next' : ''}>
              <span className="mono n" aria-hidden>{i < step ? '✓' : i + 1}</span>
              <span className="stepper-l">{st.label}</span>
            </li>
          ))}
        </ol>

        <div className="run-row">
          <div className="run-what">
            {done
              ? <><strong>All five checks done.</strong> Two clean contacts are in the CRM with a reason and a proof link.</>
              : <><strong>Step {step + 1}. {s.steps[step].label}.</strong> {s.steps[step].text}</>}
          </div>
          <div className="actions tight">
            {done ? <NextLink from={s.id} />
              : <button className="btn primary" onClick={run}>Run step {step + 1}</button>}
            {step > 0 && <button className="btn ghost" onClick={reset}>Start over</button>}
          </div>
        </div>

        <div className={`just ${justNow.length || broken ? 'on' : ''}`} aria-live="polite">
          <span className="just-k">{broken ? 'Just blocked' : step === 0 ? 'Nothing run yet' : `Step ${step} changed`}</span>
          {broken ? (
            <span className="just-v">One record from a bought list, with no source. Sent to review, not the CRM.</span>
          ) : justNow.length ? (
            <ul className="just-v">
              {justNow.map((l, i) => <li key={i}><b>{l.action}</b> {l.detail}</li>)}
            </ul>
          ) : (
            <span className="just-v muted">The CRM holds only the account and its owner.</span>
          )}
        </div>
      </div>

      <div className="panel tabbed">
        <div className="tabs" role="tablist" aria-label="What changed">
          {tabs.map((t) => (
            <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}{t.n != null && <span className="mono tab-n">{t.n}</span>}
            </button>
          ))}
        </div>

        <div className="tab-body" role="tabpanel">
          {tab === 'contacts' && (
            rows.length === 0 ? (
              <p className="empty">No contacts yet. Step 2 finds them.</p>
            ) : (
              <>
                <div className="table-scroll">
                  <table className="contacts">
                    <thead><tr><th>Name</th><th>Title</th><th>Email</th>{verified && <th>Check</th>}</tr></thead>
                    <tbody>
                      {rows.map((c) => (
                        <tr key={c.id} className={c.duplicateOf && step === 3 ? 'dupe' : ''}>
                          <td>{c.name}{c.realName && <> <Src id="tsco-pr" /></>}</td>
                          <td>{c.title}{c.duplicateOf && step === 3 && <span className="tag">Possible duplicate</span>}</td>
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
                </div>
                {broken && (
                  <div className="alert" role="status">
                    <div className="stamp">Blocked</div>
                    <strong>{s.breakIt.alertTitle}</strong>
                    <p>{s.breakIt.alert}</p>
                    <p className="small">{s.breakIt.fixer}</p>
                  </div>
                )}
                <div className="actions">
                  <button className="btn break" onClick={breakIt}>{broken ? s.breakIt.undo : s.breakIt.button}</button>
                </div>
              </>
            )
          )}

          {tab === 'record' && (
            <dl className="record">
              {s.record.map((r) => {
                const from = r.from || 0;
                const pending = step < from;
                return (
                  <div key={r.k} className={pending ? 'pending' : from > 0 && from === step ? 'fresh' : ''}>
                    <dt>{r.k}</dt>
                    <dd>
                      {pending ? <span className="muted">Empty until step {from}</span> : r.v === 'score'
                        ? <span className="mono">{score} / 100 <span className="muted">on {fmt(s.storyDate)}</span></span>
                        : r.v}
                      {!pending && r.src && <> <Src id={r.src} /></>}
                      {!pending && r.assumed && <> <Badge kind="assumed" id={r.assumed} /></>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          )}

          {tab === 'log' && (
            <ol className="log mono">
              {broken && (
                <li className="new">
                  <span className="t">10:08</span><span className="a">Blocked</span>
                  <span className="d">No source link · sent to review queue</span><span className="by">Rule: proof required</span>
                </li>
              )}
              {[...logShown].reverse().map((l, i) => (
                <li key={i} className={l.step === step && step > 0 ? 'new' : ''}>
                  <span className="t">{l.t}</span>
                  <span className="a">{l.action}</span>
                  <span className="d">{l.detail}</span>
                  <span className="by">{l.by}</span>
                </li>
              ))}
              {logShown.length === 0 && !broken && <li><span className="t" /><span className="d">No changes yet.</span></li>}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
