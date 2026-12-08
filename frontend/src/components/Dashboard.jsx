import { Clock3, Command, Sparkles } from 'lucide-react';
import Sidebar from './Sidebar.jsx';
import StatsCards from './StatsCards.jsx';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';

function Dashboard({
  username, todos, filteredTodos, activeFilter, setActiveFilter, search, setSearch,
  form, setForm, editing, loading, error, onErrorClose, onSaveTodo, onCancelEdit,
  onEditTodo, onToggleTodo, onDeleteTodo, onLogout, onRefresh,
}) {
  const openCount = todos.filter(todo => !todo.complete).length;
  const completedCount = todos.length - openCount;
  const filterName = { all: 'All tasks', open: 'In progress', done: 'Completed' }[activeFilter];
  const today = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

  return <main className="app-shell">
    <Sidebar username={username} total={todos.length} openCount={openCount} completedCount={completedCount} activeFilter={activeFilter} onFilterChange={setActiveFilter} onLogout={onLogout} />
    <section className="main-area">
      <header className="topbar">
        <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{filterName}</strong></div>
        <div className="topbar-right"><span className="date-label"><Clock3 size={15} /> {today}</span><span className="top-avatar">{username.slice(0, 1).toUpperCase()}</span></div>
      </header>
      <div className="content">
        <div className="welcome-row">
          <div><div className="eyebrow"><span className="live-dot" /> YOUR DAILY OVERVIEW</div><h1>A good day starts <em>here.</em></h1><p>Keep your attention on the next right thing.</p></div>
          <div className="day-chip"><span className="day-chip-icon"><Command size={17} /></span><span><b>{openCount}</b><small>things on your plate</small></span></div>
        </div>
        <StatsCards total={todos.length} openCount={openCount} completedCount={completedCount} />
        <div className="work-grid">
          <TodoForm form={form} setForm={setForm} editing={editing} loading={loading} error={error} onErrorClose={onErrorClose} onSave={onSaveTodo} onCancel={onCancelEdit} />
          <TodoList todos={filteredTodos} activeFilter={activeFilter} onFilterChange={setActiveFilter} search={search} onSearchChange={setSearch} onEditTodo={onEditTodo} onToggleTodo={onToggleTodo} onDeleteTodo={onDeleteTodo} onRefresh={onRefresh} />
        </div>
        <footer className="page-footer"><span>DAYMARK <b>·</b> MAKE TODAY COUNT</span><span>One step at a time <Sparkles size={13} /></span></footer>
      </div>
    </section>
  </main>;
}

export default Dashboard;
