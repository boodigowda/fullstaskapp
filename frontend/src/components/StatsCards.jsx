import { Check, ClipboardList, Clock3 } from 'lucide-react';

function StatsCards({ total, openCount, completedCount }) {
  const stats = [
    { label: 'TOTAL TASKS', value: total, hint: 'in your list', Icon: ClipboardList, color: 'mint' },
    { label: 'IN PROGRESS', value: openCount, hint: 'ready for you', Icon: Clock3, color: 'amber' },
    { label: 'COMPLETED', value: completedCount, hint: 'nice work', Icon: Check, color: 'lilac' },
  ];

  return <div className="stats-row">{stats.map(({ label, value, hint, Icon, color }) => <div className="stat-card" key={label}>
    <span className={`stat-icon ${color}`}><Icon size={17} /></span>
    <div><small>{label}</small><strong>{value}</strong></div>
    <span className="stat-hint">{hint}</span>
  </div>)}</div>;
}

export default StatsCards;
