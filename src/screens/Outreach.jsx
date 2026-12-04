import React, { useState } from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, NextLink } from '../lib.jsx';

// Screen 6: the sequence, seen two ways. Seller sees tasks, drafts and why each line is there.
// Buyer sees only the message that lands. Nothing is ever sent.

function WhyList({ items }) {
  return (
    <ul className="why-list">
      {items.map((w, i) => (
        <li key={i}>
          <span>{w.text}</span>
          <span className="why-tag">
            {w.src && <Src id={w.src} />}
            {w.assumed && <Badge kind="assumed" id={w.assumed} />}
            {w.kind === 'rule' && <span className="mono rule-tag">Rule</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Outreach({ s }) {
  const [view, setView] = useState('seller');
  const [sel, setSel] = useState('t2');
  const [bounced, setBounced] = useState(false);
  const t = s.touches.find((x) => x.id === sel);
  const nextT = s.touches[s.touches.findIndex((x) => x.id === sel) + 1];
  const bounceTouch = s.touches.find((x) => x.bounceable);
  const isBounced = (x) => bounced && x.id === bounceTouch.id;
  const status = (x) => (isBounced(x) ? 'Bounce' : x.sellerOnly ? 'Task' : 'Preview');

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="Sequence · 22 Oct to 3 Dec">
          <Badge kind="simulated" label="DRAFTS SIMULATED" />
        </PanelHead>
        <div className="seg" role="group" aria-label="Whose view">
          <button aria-pressed={view === 'seller'} onClick={() => setView('seller')}>Seller view</button>
          <button aria-pressed={view === 'buyer'} onClick={() => setView('buyer')}>Buyer view</button>
        </div>
        <ol className="touches">
          {s.touches.map((x) => (
            <li key={x.id}>
              <button className={`touch ${sel === x.id ? 'sel' : ''} ${isBounced(x) ? 'bounced' : ''} ${x.sellerOnly ? 'task' : ''}`}
                onClick={() => setSel(x.id)} aria-pressed={sel === x.id}>
                <span className="mono touch-date">{x.date}</span>
                <span className="mono touch-day">{x.day < 0 ? `${-x.day}d before start` : `Day ${x.day}`}</span>
                <span className="touch-ch mono">{x.channel}</span>
                <span className="touch-to">{x.to}</span>
                <span className="mono touch-status">{status(x)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="actions">
          {nextT
            ? <button className="btn primary" onClick={() => setSel(nextT.id)}>{story.ui.nextTouch}: {nextT.date} →</button>
            : <NextLink from={s.id} />}
        </div>
      </div>

      <div className="panel" aria-live="polite">
        {view === 'seller' ? (
          t.sellerOnly ? (
            <>
              <PanelHead title={`Task for the ${t.to.toLowerCase()} · ${t.date}`} />
              <p className="task-text">{t.task}</p>
            </>
          ) : (
            <>
              <PanelHead title={`${t.channel} draft · ${t.date}`}>
                <span className="mono stamp-inline">{s.previewStamp}</span>
              </PanelHead>
              <dl className="record msg-meta">
                <div><dt>To</dt><dd>{t.to}{t.toRole && <span className="muted"> · {t.toRole}</span>}</dd></div>
                {t.subject && <div><dt>Subject</dt><dd>{t.subject}</dd></div>}
              </dl>
              <div className="msg-body">{t.body}</div>
              <div className="eyebrow why-head">Why each line is there</div>
              <WhyList items={t.why} />
            </>
          )
        ) : t.sellerOnly ? (
          <>
            <PanelHead title={`What the buyer sees · ${t.date}`} />
            <p className="task-text muted">Nothing. This step is a task for the seller, so nothing reaches Tractor Supply.</p>
          </>
        ) : isBounced(t) ? (
          <>
            <PanelHead title={`What the buyer sees · ${t.date}`} />
            <p className="task-text muted">Nothing. This email would bounce, so it never arrives.</p>
          </>
        ) : (
          <>
            <PanelHead title={`What lands · ${t.channel === 'LinkedIn' ? 'LinkedIn connection request' : 'Inbox'}`}>
              <span className="mono stamp-inline">{s.previewStamp}</span>
            </PanelHead>
            <div className="inbox">
              <div className="inbox-from"><strong>{s.sender}</strong><span className="mono muted">{t.date}</span></div>
              {t.subject && <div className="inbox-subject">{t.subject}</div>}
              <div className="msg-body">{t.body}</div>
            </div>
          </>
        )}

        {bounced && (
          <div className="alert" role="status">
            <div className="stamp">Would bounce</div>
            <strong>{s.breakIt.alertTitle}</strong>
            <p>{s.breakIt.alert}</p>
            <p className="mono small">{s.breakIt.fixer}</p>
          </div>
        )}
        <div className="actions">
          <button className="btn break" onClick={() => { setBounced(!bounced); setSel(bounceTouch.id); }}>
            {bounced ? s.breakIt.undo : s.breakIt.button}
          </button>
        </div>
      </div>
    </div>
  );
}
