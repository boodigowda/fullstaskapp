import { useCallback, useEffect, useMemo, useState } from 'react';
import AuthScreen from './components/AuthScreen.jsx';
import Dashboard from './components/Dashboard.jsx';
import Toast from './components/Toast.jsx';
import { request } from './services/api.js';
import { blankTodo } from './utils/todos.js';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('daymark_token'));
  const [username, setUsername] = useState(() => localStorage.getItem('daymark_user') || '');
  const [mode, setMode] = useState('login');
  const [todos, setTodos] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(blankTodo);
  const [editing, setEditing] = useState(null);
  const [authForm, setAuthForm] = useState({ username: '', email: '', first_name: '', last_name: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadTodos = useCallback(async () => {
    if (!token) return;
    try {
      setTodos(await request('/todos/', { token }));
      setError('');
    } catch (err) {
      if (err.message.includes('401')) logout();
      else setError(err.message);
    }
  }, [token]);

  useEffect(() => { loadTodos(); }, [loadTodos]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  function logout() {
    localStorage.removeItem('daymark_token');
    localStorage.removeItem('daymark_user');
    setToken(null);
    setTodos([]);
    setEditing(null);
    setForm(blankTodo);
  }

  async function submitAuth(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'register') {
        await request('/auth/', {
          method: 'POST',
          body: JSON.stringify({ ...authForm, role: 'user' }),
        });
        setNotice('Account created. Sign in to continue.');
        setMode('login');
      } else {
        const body = new URLSearchParams({ username: authForm.username, password: authForm.password });
        const data = await request('/auth/token', {
          method: 'POST',
          body,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        });
        localStorage.setItem('daymark_token', data.access_token);
        localStorage.setItem('daymark_user', authForm.username);
        setToken(data.access_token);
        setUsername(authForm.username);
        setAuthForm({ username: authForm.username, email: '', first_name: '', last_name: '', password: '' });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveTodo(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;
    setLoading(true);
    setError('');
    try {
      if (editing) {
        await request(`/todos/todo/${editing}`, { method: 'PUT', token, body: JSON.stringify(form) });
        setNotice('Changes saved');
      } else {
        await request('/todos/todo', { method: 'POST', token, body: JSON.stringify(form) });
        setNotice('Task added to your list');
      }
      setForm(blankTodo);
      setEditing(null);
      await loadTodos();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggleTodo(todo) {
    try {
      await request(`/todos/todo/${todo.id}`, {
        method: 'PUT', token,
        body: JSON.stringify({ ...todo, complete: !todo.complete }),
      });
      await loadTodos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTodo(id) {
    try {
      await request(`/todos/todo/${id}`, { method: 'DELETE', token });
      setTodos(items => items.filter(item => item.id !== id));
      if (editing === id) cancelEdit();
      setNotice('Task removed');
    } catch (err) {
      setError(err.message);
    }
  }

  function editTodo(todo) {
    setEditing(todo.id);
    setForm({ title: todo.title, description: todo.description, priority: todo.priority, complete: todo.complete });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditing(null);
    setForm(blankTodo);
    setError('');
  }

  const filteredTodos = useMemo(() => todos.filter(todo => {
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'open' && !todo.complete)
      || (activeFilter === 'done' && todo.complete);
    return matchesFilter && `${todo.title} ${todo.description}`.toLowerCase().includes(search.toLowerCase());
  }), [todos, activeFilter, search]);

  if (!token) {
    return <>
      <AuthScreen
        mode={mode} setMode={setMode} form={authForm} setForm={setAuthForm}
        loading={loading} error={error} onSubmit={submitAuth} clearError={() => setError('')}
      />
      <Toast message={notice} onClose={() => setNotice('')} />
    </>;
  }

  return <>
    <Dashboard
      username={username} todos={todos} filteredTodos={filteredTodos}
      activeFilter={activeFilter} setActiveFilter={setActiveFilter}
      search={search} setSearch={setSearch} form={form} setForm={setForm}
      editing={editing} loading={loading} error={error} onErrorClose={() => setError('')}
      onSaveTodo={saveTodo} onCancelEdit={cancelEdit} onEditTodo={editTodo}
      onToggleTodo={toggleTodo} onDeleteTodo={deleteTodo} onLogout={logout}
      onRefresh={loadTodos}
    />
    <Toast message={notice} onClose={() => setNotice('')} />
  </>;
}

export default App;
