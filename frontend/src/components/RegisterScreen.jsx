import { ShieldCheck } from 'lucide-react';

function RegisterScreen({ form, setForm, loading, error, onSubmit, onLogin }) {
  return <div className="auth-content">
    <div className="eyebrow"><ShieldCheck size={14} /> YOUR PERSONAL WORKSPACE</div>
    <h2>Start with a clean slate</h2>
    <p className="auth-sub">Create an account and make today count.</p>
    <form className="auth-form" onSubmit={onSubmit}>
      <div className="input-row">
        <label>First name<input required value={form.first_name} onChange={event => setForm({ ...form, first_name: event.target.value })} placeholder="Alex" /></label>
        <label>Last name<input required value={form.last_name} onChange={event => setForm({ ...form, last_name: event.target.value })} placeholder="Morgan" /></label>
      </div>
      <label>Email address<input type="email" required value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
      <label>Username<input required autoComplete="username" value={form.username} onChange={event => setForm({ ...form, username: event.target.value })} placeholder="Your username" /></label>
      <label>Password<input type="password" required minLength={6} autoComplete="new-password" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} placeholder="••••••••" /></label>
      {error && <div className="error-box">{error}</div>}
      <button className="primary-btn auth-submit" disabled={loading}>{loading ? 'Please wait…' : 'Create account'} <span>↗</span></button>
    </form>
    <div className="auth-switch">Already have an account? <button onClick={onLogin}>Sign in</button></div>
    <div className="auth-foot">A calmer way to get things done <span>✳</span></div>
  </div>;
}

export default RegisterScreen;
