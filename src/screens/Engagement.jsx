import React, { useRef, useState } from 'react';
import { Badge, PanelHead, NextLink, useCountUp } from '../lib.jsx';

// Screen 8: the viewer plays the buyer. Each reaction moves the score by a written rule,
// and the score band tells the seller what to do next.
const clamp = (n) => Math.max(0, Math.min(100, n));

export default function Engagement({ s }) {
  const [hist, setHist] = useState([]); // [{ r, before, after }]
  const score = hist.length ? hist[hist.length - 1].after : s.startScore;
  const bandOf = (n) => [...s.bands].reverse().find((b) => n >= b.min);
  const band = bandOf(score);
  const last = hist[hist.length - 1];
  const meter = useRef(null);
  const shown = useCountUp(score, meter);

  const top = s.bands[s.bands.length - 1];
  const ready = score >= top.min;
  // The story's main line: the buyer books the meeting. Until the account is sales-ready, that is the primary action.
  const lead = s.reactions.reduce((a, r) => (r.delta > a.delta ? r : a));
  const react = (r) => setHist([...hist, { r, before: score, after: clamp(score + r.delta) }]);

  return (
    <div className="art-stack">
      <div className="panel">
        <PanelHead title="Account engagement score">
          <Badge kind="working" label="Rules working" />
          <Badge kind="simulated" label="Scores simulated" />
          <Badge kind="assumed" id="weights" label="Weights assumed" />
        </PanelHead>
        <div className="eng-top" aria-live="polite" ref={meter}>
          <span className="mono eng-score"><span aria-hidden="true">{Math.round(shown)}</span><span className="sr-only">{score}</span></span>
          <span className="eng-band">
            <span className="mono eng-band-label">{band.label}</span>
            <span>{band.action}</span>
          </span>
        </div>
        <div className="eng-bar" role="img" aria-label={`Score ${score} of 100, band ${band.label}`}>
          <i className="fill" style={{ width: `${shown}%` }} />
          {s.bands.filter((b) => b.min > 0).map((b) => (
            <span key={b.min} className="eng-tick" style={{ left: `${b.min}%` }}><span className="mono">{b.min}</span></span>
          ))}
        </div>
        <div className="mono eng-scale"><span>Cold</span><span>Warm</span><span>Sales-ready</span></div>

        <div className="eyebrow why-head">You are the buyer</div>
        <div className="reactions">
          {s.reactions.map((r) => (
            <button key={r.id} className={!ready && r.id === lead.id ? 'btn primary' : 'btn'} onClick={() => react(r)}>
              {r.label}<span className="mono delta-tag">{r.delta > 0 ? `+${r.delta}` : r.delta}</span>
            </button>
          ))}
        </div>
        {hist.length > 0 && (
          <div className="actions">
            {ready && <NextLink from={s.id} />}
            <button className="btn break" onClick={() => setHist([])}>Reset to {s.startScore}</button>
          </div>
        )}
      </div>

      <div className="panel" aria-live="polite">
        {last ? (
          <>
            <PanelHead title="What just changed" />
            <dl className="record">
              <div><dt>Buyer</dt><dd>{last.r.label}</dd></div>
              <div className="fresh"><dt>Score</dt><dd className="mono">{last.before} → {last.after} ({last.r.delta > 0 ? '+' : ''}{last.r.delta})</dd></div>
              <div><dt>Rule</dt><dd>{last.r.rule}</dd></div>
              <div className="fresh"><dt>Seller next</dt><dd>{last.r.seller}</dd></div>
            </dl>
          </>
        ) : (
          <>
            <PanelHead title="What just changed" />
            <p className="task-text muted">Nothing yet. Pick a reaction above.</p>
          </>
        )}
        {hist.length > 0 && (
          <ol className="log eng-log" aria-label="Score history">
            {[...hist].reverse().map((h, i) => (
              <li key={hist.length - i} className={i === 0 ? 'new' : ''}>
                <span className="t">#{hist.length - i}</span>
                <span className="a">{h.r.delta > 0 ? '+' : ''}{h.r.delta}</span>
                <span className="d">{h.r.label}</span>
                <span className="by">score {h.after} · {bandOf(h.after).label}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
