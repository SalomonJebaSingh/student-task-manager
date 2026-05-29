import { useTasks } from './context/TaskContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import StatsPanel from './components/StatsPanel';
import TaskList from './components/TaskList';
import './App.css';

function AppContent() {
  const { darkMode } = useTasks();

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <StatsPanel />
          <TaskList />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}