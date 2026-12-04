import React from 'react';
import story from '../story.json';
import { Badge, PanelHead } from '../lib.jsx';

// Screen 10: every element sorted into real / simulated / assumed, then what to confirm, then sources.
export default function Final({ s }) {
  const assumed = Object.entries(story.assumptions);
  return (
    <div className="art-stack">
      <div className="panel">
        <div className="cols3">
          <section>
            <PanelHead title="Runs for real"><Badge kind="working" /></PanelHead>
            <ul className="final-list">{s.working.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section>
            <PanelHead title="Sample data"><Badge kind="simulated" /></PanelHead>
            <ul className="final-list">{s.simulated.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section>
            <PanelHead title="Guesses to check"><Badge kind="assumed" id="window" /></PanelHead>
            <ul className="final-list">
              {assumed.map(([id, a]) => (
                <li key={id}><span>{a.label}</span> <Badge kind="assumed" id={id} label="Check" /></li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="panel">
        <PanelHead title="What to confirm with Tractor Supply" />
        <ol className="confirm-list">{s.confirmProspect.map((x) => <li key={x}>{x}</li>)}</ol>
        <div className="why-head"><PanelHead title="And with Grid Dynamics" /></div>
        <ol className="confirm-list">{s.confirmSeller.map((x) => <li key={x}>{x}</li>)}</ol>
      </div>

      <div className="panel">
        <PanelHead title="Sources · every real fact comes from one of these" />
        <ol className="src-list final-sources">
          {Object.entries(story.sources).map(([id, src]) => (
            <li key={id}>
              <a href={src.url} target="_blank" rel="noreferrer">{src.title}</a>
              <span className="small">{src.publisher} · {src.date} · {src.backs}</span>
            </li>
          ))}
        </ol>
        <div className="actions"><a className="btn primary" href="#start">{story.ui.backToStart} ↑</a></div>
      </div>
    </div>
  );
}
