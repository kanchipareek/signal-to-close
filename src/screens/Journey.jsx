import React from 'react';
import story from '../story.json';
import { Badge, PanelHead, NextLink, Rich } from '../lib.jsx';

// The whole journey on one page: what happens, who acts, what each side sees.
// Each step links to its own screen. Step numbers come from the rail, so they match the progress line.
export default function Journey({ s }) {
  const num = (id) => String(story.rail.findIndex((r) => r.id === id) + 1).padStart(2, '0');
  const label = (id) => story.rail.find((r) => r.id === id)?.label;
  return (
    <div className="art-stack">
      <div className="panel journey">
        <PanelHead title="Grid Dynamics × Tractor Supply">
          <Badge kind="simulated" />
        </PanelHead>
        <div className="jr" role="table" aria-label="The journey, step by step">
          <div className="jr-row jr-head" role="row">
            <span role="columnheader">{s.cols.step}</span>
            <span role="columnheader">{s.cols.does}</span>
            <span role="columnheader">{s.cols.seller}</span>
            <span role="columnheader">{s.cols.buyer}</span>
          </div>
          {s.steps.map((st) => (
            <div className="jr-row" role="row" key={st.to}>
              <span role="rowheader" className="jr-step">
                <a href={`#${st.to}`}><span className="mono jr-n">{num(st.to)}</span>{label(st.to)}</a>
                <span className="jr-when">{st.when}</span>
                <span className="jr-piece">{st.piece}</span>
              </span>
              <span role="cell" className="jr-does">
                {st.does}
                <span className="jr-who">
                  {st.who.map((w) => <span key={w} className={`who-chip ${w === 'Buyer' ? 'buyer' : ''}`}>{w}</span>)}
                </span>
              </span>
              <span role="cell" className="jr-side"><span className="jr-m">{s.cols.seller}</span>{st.seller}</span>
              <span role="cell" className={`jr-side ${st.buyer ? '' : 'none'}`}><span className="jr-m">{s.cols.buyer}</span>{st.buyer || s.nothing}</span>
            </div>
          ))}
        </div>
        <p className="fine"><Rich text={s.note} /></p>
        <div className="actions"><NextLink from={s.id} /></div>
      </div>
    </div>
  );
}
