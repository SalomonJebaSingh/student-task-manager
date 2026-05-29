import { useState, useEffect } from 'react';
import { X, Plus, Save } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { SUBJECTS, PRIORITIES } from '../utils/helpers';

const EMPTY_FORM = {
  title: '',
  subject: '',
  dueDate: '',
  priority: 'medium',
  notes: '',
  tags: '',
};

export default function TaskForm({ editTask, onClose }) {
  const { addTask, editTask: updateTask } = useTasks();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || '',
        subject: editTask.subject || '',
        dueDate: editTask.dueDate || '',
        priority: editTask.priority || 'medium',
        notes: editTask.notes || '',
        tags: editTask.tags || '',
      });
    }
  }, [editTask]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }
    if (editTask) {
      updateTask(editTask.id, form);
    } else {
      addTask(form);
    }
    setForm(EMPTY_FORM);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{editTask ? '✏️ Edit Task' : '➕ New Task'}</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label className="form-label">Task Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Complete Math homework Chapter 5"
              className="form-input"
              autoFocus
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Subject</label>
              <select name="subject" value={form.subject} onChange={handleChange} className="form-input">
                <option value="">Select subject...</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange} className="form-input">
                {Object.entries(PRIORITIES).map(([key, val]) => (
                  <option key={key} value={key}>{val.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tags (comma separated)</label>
            <input
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="e.g. exam, important, revision"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any additional notes..."
              className="form-input form-textarea"
              rows={3}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              {editTask ? <><Save size={16} /> Save Changes</> : <><Plus size={16} /> Add Task</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}