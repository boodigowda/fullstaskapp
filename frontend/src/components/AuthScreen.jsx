import { Check, CheckCheck, Sparkles } from 'lucide-react';
import LoginScreen from './LoginScreen.jsx';
import RegisterScreen from './RegisterScreen.jsx';

function AuthScreen({ mode, setMode, form, setForm, loading, error, onSubmit, clearError }) {
  return <main className="auth-page">
    <div className="auth-art">
      <div className="art-top"><span className="brand-mark"><CheckCheck size={20} /></span><span>DAYMARK</span></div>
      <div className="art-copy">
        <div className="eyebrow light"><Sparkles size={14} /> A LITTLE MORE CLARITY</div>
        <h1>Make room<br />for <em>what matters.</em></h1>
        <p>A thoughtful space for your plans, priorities, and small daily wins.</p>
      </div>
      <div className="art-card">
        <div className="art-card-icon"><Check size={18} /></div>
        <div><strong>One thing at a time.</strong><span>Progress is built in the everyday.</span></div>
        <div className="art-dots"><i /><i /><i /></div>
      </div>
      <span className="art-note">YOUR DAY, WITH INTENTION</span>
    </div>

    <section className="auth-panel">
      <div className="mobile-brand"><span className="brand-mark"><CheckCheck size={19} /></span> DAYMARK</div>
      {mode === 'login'
        ? <LoginScreen form={form} setForm={setForm} loading={loading} error={error} onSubmit={onSubmit} onRegister={() => { setMode('register'); clearError(); }} />
        : <RegisterScreen form={form} setForm={setForm} loading={loading} error={error} onSubmit={onSubmit} onLogin={() => { setMode('login'); clearError(); }} />}
    </section>
  </main>;
}

export default AuthScreen;
