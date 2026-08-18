import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/ui';
import { User, Building2, Shield, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState('signin'); // signin | signup | forgot
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState('buyer');
  const { login } = useAuth();
  const navigate = useNavigate();

  const demoLogin = (r) => {
    login(r);
    navigate(r === 'admin' ? '/admin' : r === 'developer' ? '/developer' : '/dashboard');
  };

  const handleSubmit = (e) => { e.preventDefault(); demoLogin(role); };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div style={{ marginBottom: 40, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green-700)' }}>
          <Logo size={32} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700 }}>CreditLens</span>
        </div>

        {mode === 'signin' && (
          <div className="animate-fade">
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Welcome back</h2>
            <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Sign in to access the CreditLens platform.</p>

            {/* Demo Quick Login */}
            <div style={{ marginBottom: 32 }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-500)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Demo Access</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { r: 'buyer', icon: <User size={16}/>, label: 'Login as Buyer Demo', desc: 'Explore marketplace & scores' },
                  { r: 'developer', icon: <Building2 size={16}/>, label: 'Login as Project Developer Demo', desc: 'Manage project listings' },
                  { r: 'admin', icon: <Shield size={16}/>, label: 'Login as Admin Demo', desc: 'Platform administration' },
                ].map(d => (
                  <button key={d.r} onClick={() => demoLogin(d.r)} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all .2s' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--green-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--green-700)' }}>{d.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{d.label}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{d.desc}</div>
                    </div>
                    <ArrowRight size={16} style={{ color: 'var(--gray-400)' }} />
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>or sign in with email</span>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="input-group" style={{ marginBottom: 16 }}>
                <label>Email</label>
                <input className="input" type="email" placeholder="you@company.com" defaultValue="priya@demo.com" />
              </div>
              <div className="input-group" style={{ marginBottom: 8 }}>
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <input className="input" type={showPw ? 'text' : 'password'} placeholder="Enter password" defaultValue="demo1234" style={{ width: '100%', paddingRight: 40 }} />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }}>
                    {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--gray-600)' }}>
                  <input type="checkbox" defaultChecked /> Remember me
                </label>
                <button type="button" onClick={() => setMode('forgot')} style={{ fontSize: '0.8rem', color: 'var(--green-600)', fontWeight: 500 }}>Forgot password?</button>
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full">Sign In</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--gray-500)' }}>
              Don't have an account? <button onClick={() => setMode('signup')} style={{ color: 'var(--green-600)', fontWeight: 600 }}>Create one</button>
            </p>
          </div>
        )}

        {mode === 'signup' && (
          <div className="animate-fade">
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Create your account</h2>
            <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Join CreditLens to access carbon credit quality intelligence.</p>
            <form onSubmit={handleSubmit}>
              <div className="input-group" style={{ marginBottom: 16 }}><label>Full Name</label><input className="input" placeholder="Your name" /></div>
              <div className="input-group" style={{ marginBottom: 16 }}><label>Email</label><input className="input" type="email" placeholder="you@company.com" /></div>
              <div className="input-group" style={{ marginBottom: 16 }}><label>Company</label><input className="input" placeholder="Company name" /></div>
              <div className="input-group" style={{ marginBottom: 16 }}>
                <label>Role</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['buyer', 'developer'].map(r => (
                    <button key={r} type="button" onClick={() => setRole(r)}
                      className={`card ${role === r ? 'card-elevated' : ''}`}
                      style={{ flex: 1, padding: 14, textAlign: 'center', border: role === r ? '2px solid var(--green-500)' : '1px solid var(--gray-200)', cursor: 'pointer' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', textTransform: 'capitalize' }}>{r === 'developer' ? 'Project Developer' : 'Buyer'}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="input-group" style={{ marginBottom: 24 }}><label>Password</label><input className="input" type="password" placeholder="Create password" /></div>
              <button type="submit" className="btn btn-primary btn-lg w-full">Create Account</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--gray-500)' }}>
              Already have an account? <button onClick={() => setMode('signin')} style={{ color: 'var(--green-600)', fontWeight: 600 }}>Sign in</button>
            </p>
          </div>
        )}

        {mode === 'forgot' && (
          <div className="animate-fade">
            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Reset password</h2>
            <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Enter your email and we'll send reset instructions.</p>
            <form onSubmit={(e) => { e.preventDefault(); setMode('signin'); }}>
              <div className="input-group" style={{ marginBottom: 24 }}><label>Email</label><input className="input" type="email" placeholder="you@company.com" /></div>
              <button type="submit" className="btn btn-primary btn-lg w-full">Send Reset Link</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--gray-500)' }}>
              <button onClick={() => setMode('signin')} style={{ color: 'var(--green-600)', fontWeight: 600 }}>← Back to sign in</button>
            </p>
          </div>
        )}

        <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 32 }}>
          Demo product for showcase purposes. No real authentication.
        </p>
      </div>
      <div className="auth-right">
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 48 }}>
          <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: 16 }}>Trust infrastructure for carbon markets</h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '1rem', maxWidth: 400 }}>AI-powered quality screening, transparent listings, and intelligent marketplace for carbon credits.</p>
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 40 }}>
            {[['1,248', 'Credits Screened'], ['92/100', 'Top Score'], ['76', 'Projects']].map(([v, l]) => (
              <div key={l}><div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>{v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,.6)' }}>{l}</div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
