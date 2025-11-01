import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Insights from './components/Insights';
import { fetchTasks, fetchInsights } from './api';

import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState(null);

  async function load() {
    const t = await fetchTasks();
    setTasks(t.tasks || []);
    const i = await fetchInsights();
    setInsights(i);
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>Task Tracking App</h1>
        <div className="small">Backend: http://localhost:5000</div>
      </header>

      <div className="row">
        <div className="left">
          <TaskForm onCreated={load} />
          <TaskList tasks={tasks} onUpdated={load} />
        </div>
        <aside className="right">
          <Insights data={insights} refresh={load} />
        </aside>
      </div>

    </div>
  );
}