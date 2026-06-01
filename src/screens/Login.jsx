import { useState } from 'react';
import { C } from '../constants/colors';
import Btn from '../components/Btn';
import { Droplets, ArrowRight } from 'lucide-react';

function Login({ onNavigate, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('subscriber');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const userData = {
      email,
      fullName: email.split('@')[0],
      meterNumber: 'CF-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      role,
    };

    onLogin && onLogin(userData);
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: C.white, borderRadius: 12, padding: "40px", width: "100%", maxWidth: 420, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 32 }}>
          <div 
            onClick={() => onNavigate && onNavigate('landing')}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          >
            <Droplets size={40} color={C.bluePrimary} />
          </div>
          <span style={{ fontSize: 24, fontWeight: 600, color: C.textPrimary }}>CAMFLOW</span>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 500, color: C.textPrimary, margin: "0 0 8px" }}>Welcome back</h1>
          <p style={{ fontSize: 13, color: C.textSecondary, margin: 0 }}>Sign in to your account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{ marginBottom: 20, padding: "12px", borderRadius: 8, background: "#fee2e2", border: "1px solid #fecaca", color: "#dc2626", fontSize: 13 }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "100%",
                height: 48,
                borderRadius: 8,
                border: `1px solid ${C.borderDefault}`,
                background: C.white,
                padding: "0 14px",
                fontSize: 14,
                fontFamily: "inherit",
                color: C.textPrimary,
                boxSizing: "border-box",
              }}
              required
            >
              <option value="subscriber">Subscriber (Consumer)</option>
              <option value="admin">Administrator</option>
              <option value="technician">Technician</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              autoComplete="off"
              style={{
                width: "100%",
                height: 48,
                borderRadius: 8,
                border: `1px solid ${C.borderDefault}`,
                background: C.white,
                padding: "0 14px",
                fontSize: 14,
                fontFamily: "inherit",
                color: C.textPrimary,
                boxSizing: "border-box",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="new-password"
              style={{
                width: "100%",
                height: 48,
                borderRadius: 8,
                border: `1px solid ${C.borderDefault}`,
                background: C.white,
                padding: "0 14px",
                fontSize: 14,
                fontFamily: "inherit",
                color: C.textPrimary,
                boxSizing: "border-box",
              }}
              required
            />
            <div style={{ textAlign: "right", marginTop: 8 }}>
              <span style={{ fontSize: 13, color: C.bluePrimary, cursor: "pointer" }}>Forgot password?</span>
            </div>
          </div>

          <Btn type="submit" style={{ width: "100%", padding: "12px 0", fontSize: 14, marginBottom: 16 }}>
            Sign In
          </Btn>

          <div style={{ textAlign: "center", fontSize: 13, color: C.textSecondary }}>
            Don't have an account?{" "}
            <span 
              onClick={() => onNavigate && onNavigate('register')}
              style={{ color: C.bluePrimary, cursor: "pointer", fontWeight: 500 }}
            >
              Register
            </span>
          </div>
        </form>

        {/* Back to home */}
        <div style={{ textAlign: "center", marginTop: 24, paddingTop: 24, borderTop: `1px solid ${C.borderDefault}` }}>
          <span 
            onClick={() => onNavigate && onNavigate('landing')}
            style={{ fontSize: 12, color: C.textSecondary, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            <ArrowRight size={14} style={{ transform: "rotate(180deg)" }} />
            Back to home
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;
