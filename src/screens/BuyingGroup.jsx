import React, { useState } from 'react';
import story from '../story.json';
import { Badge, Src, PanelHead, NextLink } from '../lib.jsx';

const lineClass = (inv) => (inv === 'Decides' ? 'decides' : inv === 'Can block' ? 'blocks' : 'influences');

export default function BuyingGroup({ s }) {
  const [sel, setSel] = useState('ctdo');
  const all = [s.center, ...s.seats];
  const seat = all.find((x) => x.id === sel);
  const idx = all.findIndex((x) => x.id === sel);
  const nextSeat = all[idx + 1];

  return (
    <div className="art-stack bg-duo">
      <div className="panel">
        <PanelHead title="Buying group map · tap a seat">
          <Badge kind="assumed" id="seats" label="Seats assumed" />
        </PanelHead>
        <div className="bg-map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {s.seats.map((x) => (
              <line key={x.id} x1="50" y1="50" x2={x.x} y2={x.y}
                className={`bg-line ${lineClass(x.involvement)} ${sel === x.id ? 'sel' : ''}`} />
            ))}
          </svg>
          {s.seats.map((x) => (
            <button key={x.id} className={`seat ${lineClass(x.involvement)} ${sel === x.id ? 'sel' : ''}`}
              style={{ left: `${x.x}%`, top: `${x.y}%` }} onClick={() => setSel(x.id)} aria-pressed={sel === x.id}>
              <span className="seat-title">{x.title}</span>
              <span className="seat-inv mono">{x.real ? `${x.short} · ` : ''}{x.involvement}</span>
            </button>
          ))}
          <button className={`seat center ${sel === 'ctdo' ? 'sel' : ''}`} style={{ left: '50%', top: '50%' }}
            onClick={() => setSel('ctdo')} aria-pressed={sel === 'ctdo'}>
            <span className="seat-title">{s.center.title}</span>
            <span className="seat-inv mono">EVP, CTDO · {s.center.involvement}</span>
          </button>
        </div>
        <ul className="bg-legend mono">
          {s.legend.map((l) => (
            <li key={l.k}><i className={`swatch-line ${lineClass(l.k)}`} />{l.k}: {l.v}</li>
          ))}
        </ul>
        <div className="actions">
          {nextSeat
            ? <button className="btn primary" onClick={() => setSel(nextSeat.id)}>{story.ui.nextSeat}: {nextSeat.title} ↗</button>
            : <NextLink from={s.id} />}
        </div>
      </div>

      <div className="panel seat-detail" aria-live="polite">
        <PanelHead title={seat.real ? 'Real, public name' : 'Seat, title only'}>
          {seat.real ? <Src id={seat.src} /> : <Badge kind="assumed" id="seats" />}
        </PanelHead>
        <h3>{seat.title}</h3>
        {seat.real && <p className="center-role">{seat.role}</p>}
        <dl className="record">
          <div><dt>How involved</dt><dd>{seat.involvement} {seat.real && <Badge kind="assumed" id="seats" label="Role assumed" />}</dd></div>
          <div><dt>Cares about</dt><dd>{seat.cares}</dd></div>
          <div><dt>Needs to see</dt><dd>{seat.needs}</dd></div>
        </dl>
      </div>
    </div>
  );
}
