import React, { useEffect, useRef, useState } from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, NextLink } from '../lib.jsx';

// The sequence as a mail client: touches on the left, the message on the right, so "Next touch" changes
// what is beside the button. Each reason is tied to the line it backs: point at either to light up both.
// Nothing is ever sent.

function pieces(body, why) {
  const hits = why
    .map((w, i) => ({ i, at: w.match ? body.indexOf(w.match) : -1, len: w.match?.length || 0 }))
    .filter((h) => h.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out = [];
  let pos = 0;
  hits.forEach((h) => {
    if (h.at < pos) return;
    if (h.at > pos) out.push({ text: body.slice(pos, h.at) });
    out.push({ text: body.slice(h.at, h.at + h.len), i: h.i });
    pos = h.at + h.len;
  });
  if (pos < body.length) out.push({ text: body.slice(pos) });
  return out;
}

export default function Outreach({ s }) {
  const [view, setView] = useState('seller');
  const [sel, setSel] = useState('t2');
  const [bounced, setBounced] = useState(false);
  const [hover, setHover] = useState(null);
  const [pin, setPin] = useState(null);
  const lit = hover ?? pin;
  // On a phone the touch list scrolls sideways: keep the chosen touch in sight (never on first render).
  const list = useRef(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) { moved.current = true; return; }
    list.current?.querySelector('.touch.sel')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }, [sel]);
  const t = s.touches.find((x) => x.id === sel);
  const nextT = s.touches[s.touches.findIndex((x) => x.id === sel) + 1];
  const bounceTouch = s.touches.find((x) => x.bounceable);
  const isBounced = (x) => bounced && x.id === bounceTouch.id;
  const status = (x) => (isBounced(x) ? 'Bounce' : x.sellerOnly ? 'Task' : x.program ? `Program · ${x.channel}` : x.channel);
  const pick = (id) => { setSel(id); setHover(null); setPin(null); };
  const point = (i) => ({
    onMouseEnter: () => setHover(i), onMouseLeave: () => setHover(null),
    onFocus: () => setHover(i), onBlur: () => setHover(null),
    onClick: () => setPin(pin === i ? null : i),
  });

  return (
    <div className="art-stack">
      <div className="panel mail-top">
        <PanelHead title="Messages and programs · 22 Oct to 3 Dec">
          <Badge kind="simulated" label="Drafts simulated" />
        </PanelHead>
        <div className="seg" role="group" aria-label="Whose view">
          <button aria-pressed={view === 'seller'} onClick={() => setView('seller')}>Seller's draft</button>
          <button aria-pressed={view === 'buyer'} onClick={() => setView('buyer')}>What lands</button>
        </div>
      </div>

      <div className="mail">
        <div className="mail-list">
          <ol className="touches" ref={list}>
            {s.touches.map((x) => (
              <li key={x.id}>
                <button className={`touch ${sel === x.id ? 'sel' : ''} ${isBounced(x) ? 'bounced' : ''} ${x.sellerOnly ? 'task' : ''}`}
                  onClick={() => pick(x.id)} aria-pressed={sel === x.id}>
                  <span className="touch-l1"><span className="mono">{x.date}</span><span className="touch-status">{status(x)}</span></span>
                  <span className="touch-to">{x.to}</span>
                  {x.from && <span className="touch-from">from {x.from.replace(', Grid Dynamics', '')}</span>}
                </button>
              </li>
            ))}
          </ol>
          <div className="actions">
            {nextT
              ? <button className="btn primary" onClick={() => pick(nextT.id)}>{story.ui.nextTouch} ↗</button>
              : <NextLink from={s.id} />}
          </div>
        </div>

        <div className="mail-pane" aria-live="polite">
          {t.sellerOnly ? (
            <>
              <div className="pane-head"><strong>{view === 'seller' ? `Task for the ${t.to.toLowerCase()}` : 'What the buyer sees'}</strong><span className="mono muted">{t.date}</span></div>
              <p className={`task-text ${view === 'buyer' ? 'muted' : ''}`}>
                {view === 'seller' ? t.task : 'Nothing. This step is a task for the seller, so nothing reaches Tractor Supply.'}
              </p>
            </>
          ) : view === 'buyer' && isBounced(t) ? (
            <>
              <div className="pane-head"><strong>What the buyer sees</strong><span className="mono muted">{t.date}</span></div>
              <p className="task-text muted">Nothing. This email would bounce, so it never arrives.</p>
            </>
          ) : (
            <>
              <div className="pane-head">
                <strong>{t.program ? (view === 'seller' ? `Program: ${t.channel.toLowerCase()}` : t.channel === 'Ads' ? 'In their LinkedIn feed' : t.channel === 'Page' ? 'A page made for them' : 'In their inbox') : view === 'seller' ? `${t.channel} draft` : t.channel === 'LinkedIn' ? 'LinkedIn connection request' : 'In their inbox'}</strong>
                <span className="stamp-inline">{s.previewStamp}</span>
              </div>
              <dl className="msg-meta">
                {view === 'seller' && <div><dt>From</dt><dd>{t.from || s.sender}{t.draftedBy && !(t.from || '').startsWith(t.draftedBy) && <span className="muted"> · drafted by {t.draftedBy.charAt(0).toLowerCase() + t.draftedBy.slice(1)}</span>}</dd></div>}
                <div><dt>{view === 'seller' ? 'To' : 'From'}</dt><dd>{view === 'seller' ? <>{t.to}{t.toRole && <span className="muted"> · {t.toRole}</span>}</> : (t.from || s.sender)}</dd></div>
                {view === 'seller' && t.program && <div><dt>Owner</dt><dd>{t.owner}</dd></div>}
                {view === 'seller' && t.program && <div><dt>Audience</dt><dd>{t.audience}</dd></div>}
                {t.subject && <div><dt>{t.program ? 'What' : 'Subject'}</dt><dd className="subj">{t.subject}</dd></div>}
              </dl>
              <div className="msg-body">
                {view === 'seller'
                  ? pieces(t.body, t.why).map((p, k) => (p.i == null ? <React.Fragment key={k}>{p.text}</React.Fragment> : (
                    <mark key={k} className={`cite ${lit === p.i ? 'lit' : ''}`} {...point(p.i)}>{p.text}</mark>
                  )))
                  : t.body}
              </div>
              {view === 'seller' && (
                <>
                  <div className="why-head"><strong>Why each line is there</strong><span className="muted">Point at one</span></div>
                  <ul className="why-list">
                    {t.why.map((w, i) => (
                      <li key={i} className={`${lit === i ? 'lit' : ''} ${w.match ? 'has-line' : ''}`} {...(w.match ? point(i) : {})} tabIndex={w.match ? 0 : undefined}>
                        <span>{w.text}</span>
                        <span className="why-tag">
                          {w.src && <Src id={w.src} />}
                          {w.assumed && <Badge kind="assumed" id={w.assumed} />}
                          {w.kind === 'rule' && <span className="rule-tag">Rule</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}

          {bounced && t.id === bounceTouch.id && (
            <div className="alert" role="status">
              <div className="stamp">Would bounce</div>
              <strong>{s.breakIt.alertTitle}</strong>
              <p>{s.breakIt.alert}</p>
              <p className="small">{s.breakIt.fixer}</p>
            </div>
          )}
          <div className="actions">
            <button className="btn break" onClick={() => { setBounced(!bounced); pick(bounceTouch.id); }}>
              {bounced ? s.breakIt.undo : s.breakIt.button}
            </button>
          </div>
        </div>
      </div>

      {s.senders && (
        <div className="panel">
          <PanelHead title={s.senders.title}><Badge kind="assumed" id="roles" label="Grid roles assumed" /></PanelHead>
          <div className="table-scroll">
            <table className="contacts">
              <thead><tr>{s.senders.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>{s.senders.rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="fine"><span className="rule-tag">Rule</span> {s.senders.rule}</p>
        </div>
      )}
    </div>
  );
}
