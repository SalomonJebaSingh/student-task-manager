export const PRIORITIES = {
    high: { label: 'High', color: '#ef4444', bg: '#fef2f2', border: '#fecaca' },
    medium: { label: 'Medium', color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
    low: { label: 'Low', color: '#10b981', bg: '#f0fdf4', border: '#bbf7d0' },
  };
  
  export const SUBJECTS = [
    'Mathematics', 'Science', 'English', 'History',
    'Geography', 'Physics', 'Chemistry', 'Biology',
    'Computer Science', 'Arts', 'Physical Education', 'Other'
  ];
  
  export const CATEGORIES = [
    { id: 'all', label: 'All Tasks', icon: '📋' },
    { id: 'today', label: 'Due Today', icon: '📅' },
    { id: 'upcoming', label: 'Upcoming', icon: '🗓️' },
    { id: 'overdue', label: 'Overdue', icon: '⚠️' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ];
  
  export function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  
  export function isToday(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    const date = new Date(dateStr);
    return date.toDateString() === today.toDateString();
  }
  
  export function isOverdue(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr);
    return date < today;
  }
  
  export function isUpcoming(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr);
    const week = new Date(today);
    week.setDate(week.getDate() + 7);
    return date > today && date <= week;
  }
  
  export function getDaysLeft(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr);
    const diff = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
    return diff;
  }