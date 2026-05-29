import { useTasks } from '../context/TaskContext';
import { CATEGORIES, isToday, isOverdue, isUpcoming } from '../utils/helpers';

export default function Sidebar() {
  const { tasks, activeCategory, setActiveCategory, filterSubject, setFilterSubject } = useTasks();

  const getCategoryCount = (catId) => {
    switch (catId) {
      case 'all': return tasks.filter(t => !t.completed).length;
      case 'today': return tasks.filter(t => !t.completed && isToday(t.dueDate)).length;
      case 'upcoming': return tasks.filter(t => !t.completed && isUpcoming(t.dueDate)).length;
      case 'overdue': return tasks.filter(t => !t.completed && isOverdue(t.dueDate)).length;
      case 'completed': return tasks.filter(t => t.completed).length;
      default: return 0;
    }
  };

  const subjectsInUse = ['all', ...new Set(tasks.map(t => t.subject).filter(Boolean))];

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <p className="sidebar-label">CATEGORIES</p>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`sidebar-item ${activeCategory === cat.id ? 'active' : ''} ${cat.id === 'overdue' && getCategoryCount('overdue') > 0 ? 'overdue-item' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span className="sidebar-icon">{cat.icon}</span>
            <span className="sidebar-text">{cat.label}</span>
            {getCategoryCount(cat.id) > 0 && (
              <span className="sidebar-badge">{getCategoryCount(cat.id)}</span>
            )}
          </button>
        ))}
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">SUBJECTS</p>
        {subjectsInUse.map(subj => (
          <button
            key={subj}
            className={`sidebar-item ${filterSubject === subj ? 'active' : ''}`}
            onClick={() => setFilterSubject(subj)}
          >
            <span className="sidebar-icon">📚</span>
            <span className="sidebar-text">{subj === 'all' ? 'All Subjects' : subj}</span>
            {subj !== 'all' && (
              <span className="sidebar-badge">
                {tasks.filter(t => t.subject === subj).length}
              </span>
            )}
          </button>
        ))}
      </div>
    </aside>
  );
}