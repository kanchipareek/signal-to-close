import React from 'react';
import { PanelHead, NextLink } from '../lib.jsx';

// Screen 1: the same week, two ways. Rows are paired so each line compares like with like.
export default function BeforeAfter({ s }) {
  return (
    <div className="art-stack">
      <div className="panel ba">
        <PanelHead title="The same week" />
        <div className="ba-grid" role="table" aria-label="Done by hand compared with a connected system">
          <div className="ba-row ba-head" role="row">
            <span role="columnheader" className="ba-k" />
            <span role="columnheader" className="eyebrow">{s.left.label}</span>
            <span role="columnheader" className="eyebrow">{s.right.label}</span>
          </div>
          {s.rowLabels.map((k, i) => (
            <div className="ba-row" role="row" key={k}>
              <span role="rowheader" className="ba-k mono">{k}</span>
              <span role="cell" className="ba-hand"><span className="ba-m mono">{s.left.label}</span>{s.left.lines[i]}</span>
              <span role="cell" className="ba-sys"><span className="ba-m mono">{s.right.label}</span>{s.right.lines[i]}</span>
            </div>
          ))}
        </div>
        <p className="fine">{s.note}</p>
        <div className="actions"><NextLink from={s.id} /></div>
      </div>
    </div>
  );
}
