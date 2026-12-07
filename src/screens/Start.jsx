import React from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, daysBetween, fmt, todayISO, clockState, Title } from '../lib.jsx';

// Screen 0: outcome first. Full width. The timeline is drawn to scale by date.
function Label({ t }) {
  return (
    <span className="tl-badges">
      {t.kind === 'real' && t.src && <Src id={t.src} />}
      {t.kind === 'sim' && <Badge kind="simulated" />}
      {t.assumed && <Badge kind="assumed" id={t.assumed} />}
    </span>
  );
}

export default function Start({ s }) {
  const span = daysBetween(s.axis.from, s.axis.to);
  const pos = (iso) => (daysBetween(s.axis.from, iso) / span) * 100;
  const months = ['2026-11-01', '2026-12-01', '2027-01-01'];
  const next = story.screens[1];
  const today = todayISO();
  const c = clockState(today);
  const nrfIn = daysBetween(today, s.nrf);
  const showToday = today >= s.axis.from && today <= s.axis.to;
  // Rows in date order, with today slotted in where it falls.
  const rows = [...s.timeline];
  if (showToday) rows.splice(rows.findIndex((t) => t.from > today) < 0 ? rows.length : rows.findIndex((t) => t.from > today), 0, { today: true, from: today });

  return (
    <div className="start">
      <div className="start-copy">
        {s.eyebrow && <div className="eyebrow signal">{s.eyebrow}</div>}
        <h1 className="start-title"><Title text={s.title} /></h1>
        <p className="lede">{s.lede}</p>
        {c.state === 'running' && (
          <dl className="today-strip" aria-label="Where the account is today">
            <div><dt>Today</dt><dd className="mono">{fmt(today)}</dd></div>
            <div><dt>Window</dt><dd>Day <span className="mono">{c.used}</span> of {c.days}</dd></div>
            <div><dt>Left</dt><dd><span className="mono">{c.left}</span> days</dd></div>
            {nrfIn > 0 && <div><dt>NRF</dt><dd>in <span className="mono">{nrfIn}</span> days</dd></div>}
          </dl>
        )}
        <div className="start-cta">
          <a className="btn primary cta" href={`#${next.id}`}>{s.cta} ↗</a>
          <Badge kind="simulated" label="Meeting simulated" />
        </div>
        <p className="howto">{s.howTo}</p>
        <p className="fine">{story.meta.disclaimer}</p>
      </div>

      <div className="panel tl-panel">
        <PanelHead title="The account's 90 days, to scale" />
        <div className="tl-axis" aria-hidden>
          <i className="tl-window" style={{ left: `${pos(story.meta.clock.start)}%`, right: `${100 - pos(story.meta.clock.end)}%` }} />
          {months.filter((m) => !showToday || Math.abs(pos(m) - pos(today)) > 9).map((m) => (
            <span key={m} className="tl-month mono" style={{ left: `${pos(m)}%` }}>{fmt(m).split(' ')[1]}</span>
          ))}
          {s.timeline.map((t, i) =>
            t.to ? (
              <i key={t.from} className="tl-range" style={{ left: `${pos(t.from)}%`, width: `${pos(t.to) - pos(t.from)}%` }} />
            ) : (
              <i key={t.from} className={`tl-dot ${t.kind} ${i === 0 ? 'signal' : ''}`} style={{ left: `${pos(t.from)}%` }} />
            )
          )}
          {showToday && <span className="tl-today" style={{ left: `${pos(today)}%` }}><b>Today · {fmt(today)}</b></span>}
        </div>
        <ol className="tl-list">
          {rows.map((t) => t.today ? (
            <li key="today" className="tl-item tl-now">
              <span className="mono tl-date">{fmt(today, true)}</span>
              <span className="tl-label"><strong>Today.</strong> {s.todayNote}</span>
              <span />
            </li>
          ) : (
            <li key={t.from} className={`tl-item ${t.kind}`}>
              <span className="mono tl-date">{t.date}</span>
              <span className="tl-label">{t.label}</span>
              <Label t={t} />
            </li>
          ))}
        </ol>
        <p className="fine">{s.scaleNote}</p>
      </div>
    </div>
  );
}
