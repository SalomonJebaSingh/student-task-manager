import { useState } from 'react';
import { Plus, Filter, Trash2, SortAsc } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { isToday, isOverdue, isUpcoming } from '../utils/helpers';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

export default function TaskList() {
  const {
    tasks, clearCompleted,
    activeCategory, searchQuery,
    filterSubject, filterPriority, setFilterPriority
  } = useTasks();

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [sortBy, setSortBy] = useState('createdAt');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = tasks.filter(task => {
    if (activeCategory === 'today' && (task.completed || !isToday(task.dueDate))) return false;
    if (activeCategory === 'upcoming' && (task.completed || !isUpcoming(task.dueDate))) return false;
    if (activeCategory === 'overdue' && (task.completed || !isOverdue(task.dueDate))) return false;
    if (activeCategory === 'completed' && !task.completed) return false;
    if (activeCategory === 'all' && task.completed) return false;

    if (filterSubject !== 'all' && task.subject !== filterSubject) return false;
    if (filterPriority !== 'all' && task.priority !== filterPriority) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        (task.subject || '').toLowerCase().includes(q) ||
        (task.notes || '').toLowerCase().includes(q) ||
        (task.tags || '').toLowerCase().includes(q)
      );
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      return (order[a.priority] || 1) - (order[b.priority] || 1);
    }
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const categoryLabels = {
    all: 'Active Tasks',
    today: 'Due Today',
    upcoming: 'Upcoming (7 days)',
    overdue: 'Overdue Tasks',
    completed: 'Completed Tasks',
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const hasCompleted = tasks.some(t => t.completed);

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <div>
          <h2 className="list-title">{categoryLabels[activeCategory]}</h2>
          <p className="list-count">{sorted.length} task{sorted.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="list-controls">
          <button
            className={`control-btn ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
            title="Filters"
          >
            <Filter size={16} /> Filters
          </button>

          <div className="sort-select-wrap">
            <SortAsc size={15} />
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="createdAt">Newest First</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">A–Z</option>
            </select>
          </div>

          {activeCategory === 'completed' && hasCompleted && (
            <button className="control-btn danger-btn" onClick={clearCompleted}>
              <Trash2 size={15} /> Clear All
            </button>
          )}

          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={16} /> New Task
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="filter-bar">
          <select
            className="filter-select"
            value={filterPriority}
            onChange={e => setFilterPriority(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {activeCategory === 'completed' ? '🎉' : activeCategory === 'overdue' ? '✅' : '📋'}
          </div>
          <p className="empty-title">
            {activeCategory === 'completed' ? 'No completed tasks yet' :
             activeCategory === 'overdue' ? 'No overdue tasks!' :
             searchQuery ? 'No tasks match your search' :
             'No tasks here'}
          </p>
          <p className="empty-sub">
            {activeCategory === 'overdue'
              ? 'Great job staying on top of things!'
              : "Click 'New Task' to get started"}
          </p>
          {activeCategory !== 'completed' && activeCategory !== 'overdue' && (
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              <Plus size={16} /> Add Your First Task
            </button>
          )}
        </div>
      ) : (
        <div className="task-list">
          {sorted.map(task => (
            <TaskCard key={task.id} task={task} onEdit={handleEdit} />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm editTask={editingTask} onClose={handleCloseForm} />
      )}
    </div>
  );
}