import { useState } from 'react';
import { Trash2, Edit2, CheckCircle, Circle, ChevronDown, ChevronUp, Calendar, Tag, BookOpen } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { PRIORITIES, formatDate, isOverdue, isToday, getDaysLeft } from '../utils/helpers';

export default function TaskCard({ task, onEdit }) {
  const { deleteTask, toggleTask } = useTasks();
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const priority = PRIORITIES[task.priority] || PRIORITIES.medium;
  const overdue = !task.completed && isOverdue(task.dueDate);
  const today = !task.completed && isToday(task.dueDate);
  const daysLeft = getDaysLeft(task.dueDate);

  const getDueBadge = () => {
    if (task.completed) return null;
    if (overdue) return <span className="due-badge overdue-badge">⚠️ Overdue</span>;
    if (today) return <span className="due-badge today-badge">📅 Due Today</span>;
    if (daysLeft !== null && daysLeft <= 3) return <span className="due-badge soon-badge">⏰ {daysLeft}d left</span>;
    return null;
  };

  const tags = task.tags ? task.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

  return (
    <div className={`task-card ${task.completed ? 'task-completed' : ''} ${overdue ? 'task-overdue' : ''}`}>
      <div className="task-main">
        <button className="task-check" onClick={() => toggleTask(task.id)}>
          {task.completed
            ? <CheckCircle size={22} className="check-done" />
            : <Circle size={22} className="check-empty" />
          }
        </button>

        <div className="task-body" onClick={() => setExpanded(!expanded)}>
          <div className="task-top">
            <span className={`task-title ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </span>
            <div className="task-badges">
              <span
                className="priority-badge"
                style={{ color: priority.color, background: priority.bg, border: `1px solid ${priority.border}` }}
              >
                {priority.label}
              </span>
              {getDueBadge()}
            </div>
          </div>

          <div className="task-meta">
            {task.subject && (
              <span className="meta-item"><BookOpen size={12} />{task.subject}</span>
            )}
            {task.dueDate && (
              <span className="meta-item"><Calendar size={12} />{formatDate(task.dueDate)}</span>
            )}
          </div>
        </div>

        <div className="task-actions">
          <button className="action-btn expand-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button className="action-btn edit-btn" onClick={() => onEdit(task)}>
            <Edit2 size={15} />
          </button>
          {confirmDelete ? (
            <div className="delete-confirm">
              <span>Delete?</span>
              <button className="confirm-yes" onClick={() => deleteTask(task.id)}>Yes</button>
              <button className="confirm-no" onClick={() => setConfirmDelete(false)}>No</button>
            </div>
          ) : (
            <button className="action-btn delete-btn" onClick={() => setConfirmDelete(true)}>
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="task-expanded">
          {task.notes && (
            <div className="expanded-notes">
              <p className="notes-label">📝 Notes</p>
              <p className="notes-text">{task.notes}</p>
            </div>
          )}
          {tags.length > 0 && (
            <div className="expanded-tags">
              <Tag size={12} />
              {tags.map((tag, i) => (
                <span key={i} className="tag-chip">#{tag}</span>
              ))}
            </div>
          )}
          {task.completedAt && (
            <p className="completed-time">✅ Completed on {formatDate(task.completedAt)}</p>
          )}
          <p className="created-time">Created {formatDate(task.createdAt)}</p>
        </div>
      )}
    </div>
  );
}