import React from 'react';

export default function Insights({ data, refresh }) {
  if (!data) return <div className="card">Loading insights…</div>;
  return (
    <div className="card">
      <h2>Insights</h2>
      <div className="summary">{data.summary}</div>
      <div className="panel">
        <h4>By Priority</h4>
        <ul>
          {data.byPriority && data.byPriority.length
            ? data.byPriority.map(p => <li key={p.priority}>{p.priority}: {p.c}</li>)
            : <li className="small">No data</li>}
        </ul>
      </div>
      <div className="small">Due soon (3 days): {data.dueSoon}</div>
      <div style={{ marginTop: 8 }}>
        <button onClick={refresh}>Refresh</button>
      </div>
    </div>
  );
}