import { ShieldCheck } from 'lucide-react';

function LoginScreen({ form, setForm, loading, error, onSubmit, onRegister }) {
  return <div className="auth-content">
    <div className="eyebrow"><ShieldCheck size={14} /> YOUR PERSONAL WORKSPACE</div>
    <h2>Welcome back</h2>
    <p className="auth-sub">Sign in and pick up right where you left off.</p>
    <form className="auth-form" onSubmit={onSubmit}>
      <label>Username<input required autoComplete="username" value={form.username} onChange={event => setForm({ ...form, username: event.target.value })} placeholder="Your username" /></label>
      <label>Password<input type="password" required autoComplete="current-password" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} placeholder="••••••••" /></label>
      {error && <div className="error-box">{error}</div>}
      <button className="primary-btn auth-submit" disabled={loading}>{loading ? 'Please wait…' : 'Sign in'} <span>↗</span></button>
    </form>
    <div className="auth-switch">New to Daymark? <button onClick={onRegister}>Create an account</button></div>
    <div className="auth-foot">A calmer way to get things done <span>✳</span></div>
  </div>;
}

export default LoginScreen;
