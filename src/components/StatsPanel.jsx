import { CheckCircle, Clock, AlertTriangle, BookOpen } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { isOverdue, isToday } from '../utils/helpers';

export default function StatsPanel() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;
  const overdue = tasks.filter(t => !t.completed && isOverdue(t.dueDate)).length;
  const dueToday = tasks.filter(t => !t.completed && isToday(t.dueDate)).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { icon: <BookOpen size={18} />, label: 'Total Tasks', value: total, color: 'stat-blue' },
    { icon: <CheckCircle size={18} />, label: 'Completed', value: completed, color: 'stat-green' },
    { icon: <Clock size={18} />, label: 'Due Today', value: dueToday, color: 'stat-amber' },
    { icon: <AlertTriangle size={18} />, label: 'Overdue', value: overdue, color: 'stat-red' },
  ];

  return (
    <div className="stats-panel">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.color}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Overall Progress</span>
          <span className="progress-percent">{percent}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="progress-sub">{completed} of {total} tasks completed</p>
      </div>
    </div>
  );
}