import React, { useState } from 'react';
import story from '../story.json';
import { Badge, PanelHead, NextLink, daysBetween, fmt, toDate } from '../lib.jsx';

// The buyer's side of any step: what has reached Tractor Supply by that step's date.
// Built from the same drafts the seller sees, so the two views can never disagree.
const L = story.buyerLens;
const outreach = story.screens.find((x) => x.id === 'outreach');
const event = story.screens.find((x) => x.id === 'event');
const journey = story.screens.find((x) => x.id === 'journey');
const recap = event.branches[Object.keys(event.branches)[0]];
const addDays = (iso, n) => { const d = toDate(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

const messages = [
  ...outreach.touches.filter((t) => !t.sellerOnly).map((t) => ({
    id: t.id, iso: addDays(story.meta.clock.start, t.day), kind: t.channel, to: t.to,
    subject: t.subject || 'Connection request', body: t.body, from: t.from || L.from,
  })),
  ...L.extras.map((x, i) => (x.ref === 'event-recap'
    ? { id: `x${i}`, ...x, subject: recap.subject, body: recap.body, from: L.from }
    : { id: `x${i}`, ...x, from: x.by || 'Grid Dynamics' })),
].sort((a, b) => daysBetween(b.iso, a.iso));

export default function BuyerInbox({ s }) {
  const [openId, setOpenId] = useState(null);
  const asOf = s.storyDate;
  const got = asOf ? messages.filter((m) => daysBetween(m.iso, asOf) >= 0) : [];
  const stageIdx = story.rail.findIndex((r) => r.id === s.stage);
  const done = journey.steps.slice(0, stageIdx + 1);

  return (
    <div className="art-stack buyer">
      <div className="panel">
        <PanelHead title={`${L.title}, ${asOf ? `${L.asOf} ${fmt(asOf, true)}` : L.before}`}>
          <Badge kind="simulated" />
        </PanelHead>
        <div className="lens-tally">
          <div><span className="lens-n">{done.length}</span><span>{L.sellerCount}</span></div>
          <div className="buyer-side"><span className="lens-n">{got.length}</span><span>{L.buyerCount}</span></div>
        </div>
      </div>
      <div className="panel">
        {got.length === 0 ? (
          <>
            <h3 className="lens-empty">{L.emptyTitle}</h3>
            <p className="lens-sub">{L.emptyBody}</p>
            <ol className="lens-done">
              {done.map((st) => (
                <li key={st.to}><strong>{story.rail.find((r) => r.id === st.to).label}</strong> <span>{st.does}</span></li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <ul className="lens-inbox">
              {got.map((m) => {
                const isOpen = openId === m.id;
                return (
                  <li key={m.id} className={isOpen ? 'open' : ''}>
                    <button className="lens-msg" onClick={() => setOpenId(isOpen ? null : m.id)} aria-expanded={isOpen} disabled={!m.body}>
                      <span className="mono lens-date">{fmt(m.iso)}</span>
                      <span className="lens-kind">{m.kind}</span>
                      <span className="lens-subj"><strong>{m.subject}</strong><span className="lens-to">To {m.to} · from {m.from}</span></span>
                      {m.body && <span className="lens-open">{isOpen ? L.close : L.open}</span>}
                    </button>
                    {isOpen && <div className="msg-body">{m.body}</div>}
                  </li>
                );
              })}
            </ul>
            <p className="fine">{L.inboxNote}</p>
          </>
        )}
        <div className="actions"><NextLink from={s.id} /></div>
      </div>
    </div>
  );
}
