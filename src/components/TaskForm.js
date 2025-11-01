import React, { useState } from 'react';
import { createTask } from '../api';

export default function TaskForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [due, setDue] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) { setErr('Title required'); return; }
    setErr('');
    await createTask({ title, description: desc, priority, due_date: due || null, status: 'Todo' });
    setTitle(''); setDesc(''); setPriority('Medium'); setDue('');
    onCreated && onCreated();
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Create Task</h2>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
      <div className="row small-inputs">
        <label>Priority
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <label>Due date
          <input type="date" value={due} onChange={e => setDue(e.target.value)} />
        </label>
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit">Add</button>
        <button type="button" onClick={() => { setTitle(''); setDesc(''); setPriority('Medium'); setDue(''); }} className="btn-muted">Clear</button>
      </div>
      {err && <div className="error">{err}</div>}
    </form>
  );
}