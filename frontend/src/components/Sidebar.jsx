import { CheckCheck, Circle, ClipboardList, LogOut, Sparkles } from 'lucide-react';

function Sidebar({ username, total, openCount, completedCount, activeFilter, onFilterChange, onLogout }) {
  const links = [
    { id: 'all', label: 'All tasks', count: total, Icon: ClipboardList },
    { id: 'open', label: 'In progress', count: openCount, Icon: Circle },
    { id: 'done', label: 'Completed', count: completedCount, Icon: CheckCheck },
  ];

  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><CheckCheck size={20} /></span><span>DAYMARK</span><span className="brand-dot">.</span></div>
    <div className="workspace-label">WORKSPACE</div>
    {links.map(({ id, label, count, Icon }) => <button key={id} className={`nav-item ${activeFilter === id ? 'selected' : ''}`} onClick={() => onFilterChange(id)}>
      <Icon size={17} /><span>{label}</span><b>{count}</b>
    </button>)}
    <div className="sidebar-bottom">
      <div className="focus-card">
        <div className="focus-spark"><Sparkles size={16} /></div>
        <strong>Keep your focus</strong>
        <p>Small steps add up to meaningful progress.</p>
        <div className="focus-progress"><span style={{ width: `${total ? (completedCount / total) * 100 : 0}%` }} /></div>
        <small>{completedCount} of {total} tasks complete</small>
      </div>
      <div className="profile">
        <div className="avatar">{username.slice(0, 1).toUpperCase()}</div>
        <div className="profile-info"><strong>{username}</strong><span>Personal account</span></div>
        <button className="icon-btn logout" title="Sign out" onClick={onLogout}><LogOut size={16} /></button>
      </div>
    </div>
  </aside>;
}

export default Sidebar;
