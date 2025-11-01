import React from 'react';
import { updateTask } from '../api';

export default function TaskList({ tasks = [], onUpdated }) {
  if (!tasks.length) return <div className="card">No tasks yet</div>;

  const handleUpdate = async (id, payload) => {
    await updateTask(id, payload);
    onUpdated && onUpdated();
  };

  return (
    <div className="card">
      <h2>Tasks</h2>
      {tasks.map(t => (
        <div key={t.id} className="task">
          <div style={{ maxWidth: '70%' }}>
            <strong>{t.title}</strong>
            <div className="small">{t.description}</div>
            <div className="small">Due: {t.due_date || '—'}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select value={t.priority} onChange={e => handleUpdate(t.id, { priority: e.target.value })}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
            <select value={t.status} onChange={e => handleUpdate(t.id, { status: e.target.value })}>
              <option>Todo</option><option>In Progress</option><option>Done</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
