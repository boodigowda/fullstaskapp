import { Check, ChevronDown, ClipboardList, Search, Trash2 } from 'lucide-react';
import { priorityNames } from '../utils/todos.js';

function TodoList({ todos, activeFilter, onFilterChange, search, onSearchChange, onEditTodo, onToggleTodo, onDeleteTodo, onRefresh }) {
  const filters = [['all', 'All'], ['open', 'In progress'], ['done', 'Completed']];

  return <section className="panel task-panel">
    <div className="task-header">
      <div><span className="panel-kicker">YOUR FOCUS LIST</span><h2>Tasks <span className="task-count">{todos.length}</span></h2></div>
      <div className="search-box"><Search size={15} /><input value={search} onChange={event => onSearchChange(event.target.value)} placeholder="Find a task…" /></div>
    </div>
    <div className="filter-row">{filters.map(([id, label]) => <button key={id} className={activeFilter === id ? 'filter-active' : ''} onClick={() => onFilterChange(id)}>{label}</button>)}</div>
    <div className="task-list">
      {todos.length ? todos.map(todo => <article className={`task-item ${todo.complete ? 'task-done' : ''}`} key={todo.id}>
        <button className="task-toggle" onClick={() => onToggleTodo(todo)} aria-label={todo.complete ? 'Mark incomplete' : 'Mark complete'}>
          {todo.complete ? <span className="checked-circle"><Check size={13} /></span> : <span className="empty-circle" />}
        </button>
        <button className="task-copy" onClick={() => onEditTodo(todo)}>
          <span className="task-title">{todo.title}</span><span className="task-description">{todo.description}</span>
        </button>
        <span className={`priority-pill p${todo.priority}`}>{priorityNames[todo.priority] || 'Normal'}</span>
        <button className="icon-btn delete-btn" title="Delete task" onClick={() => onDeleteTodo(todo.id)}><Trash2 size={15} /></button>
      </article>) : <div className="empty-state">
        <span className="empty-illustration"><ClipboardList size={24} /></span>
        <strong>{search ? 'No matching tasks' : activeFilter === 'done' ? 'Nothing completed yet' : 'A little space to begin'}</strong>
        <p>{search ? 'Try a different search.' : activeFilter === 'done' ? 'Your finished tasks will show up here.' : 'Add a task and make your next step clear.'}</p>
      </div>}
    </div>
    <div className="list-footer"><span><span className="footer-dot" /> Synced to your workspace</span><button onClick={onRefresh}><ChevronDown size={14} /> Refresh list</button></div>
  </section>;
}

export default TodoList;
