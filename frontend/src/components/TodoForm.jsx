import { ArrowDown, ArrowUp, Check, Plus } from 'lucide-react';
import { priorityNames } from '../utils/todos.js';

function TodoForm({ form, setForm, editing, loading, error, onErrorClose, onSave, onCancel }) {
  return <section className="panel composer">
    <div className="panel-heading">
      <div><span className="panel-kicker">MAKE IT HAPPEN</span><h2>{editing ? 'Shape your task' : 'Add a new task'}</h2></div>
      <span className="heading-plus"><Plus size={17} /></span>
    </div>
    <p className="panel-desc">Get it out of your head and into your day.</p>
    <form className="todo-form" onSubmit={onSave}>
      <label>Task name<input required minLength={3} maxLength={120} value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="What needs your attention?" /></label>
      <label>A few details<textarea required minLength={3} maxLength={100} rows="3" value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="Add a note to help you get started…" /></label>
      <div className="form-bottom">
        <label className="priority-label">Priority<span className="priority-control">
          <button type="button" onClick={() => setForm({ ...form, priority: Math.max(1, Number(form.priority) - 1) })} aria-label="Lower priority"><ArrowDown size={14} /></button>
          <b>{priorityNames[form.priority] || 'Normal'}</b>
          <button type="button" onClick={() => setForm({ ...form, priority: Math.min(5, Number(form.priority) + 1) })} aria-label="Raise priority"><ArrowUp size={14} /></button>
        </span></label>
        <label className="complete-check"><input type="checkbox" checked={form.complete} onChange={event => setForm({ ...form, complete: event.target.checked })} /><span className="custom-check">{form.complete && <Check size={12} />}</span> Mark done</label>
      </div>
      {error && <div className="error-box inline-error">{error}<button type="button" className="error-dismiss" onClick={onErrorClose} aria-label="Dismiss error">×</button></div>}
      <div className="form-actions">
        <button className="primary-btn" disabled={loading}>{loading ? 'Saving…' : editing ? 'Save changes' : 'Create task'} <span>↗</span></button>
        {editing && <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  </section>;
}

export default TodoForm;
