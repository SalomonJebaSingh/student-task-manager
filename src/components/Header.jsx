import { Moon, Sun, GraduationCap, Search } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

export default function Header() {
  const { darkMode, setDarkMode, searchQuery, setSearchQuery } = useTasks();

  return (
    <header className="header">
      <div className="header-brand">
        <div className="brand-icon">
          <GraduationCap size={22} />
        </div>
        <div>
          <h1 className="brand-title">StudyDesk</h1>
          <p className="brand-sub">Personal Task Manager</p>
        </div>
      </div>

      <div className="header-search">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}