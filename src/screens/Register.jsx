import { useState } from 'react';
import { C } from '../constants/colors';
import Btn from '../components/Btn';
import { Droplets, ArrowRight } from 'lucide-react';

function Register({ onNavigate, onLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    meterNumber: '',
    password: '',
    confirmPassword: '',
    role: 'subscriber',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.role === 'subscriber' && !formData.meterNumber) {
      setError('Meter number is required for subscribers');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const userData = {
      email: formData.email,
      fullName: formData.fullName,
      phone: formData.phone,
      meterNumber: formData.meterNumber,
      role: formData.role,
    };

    onLogin && onLogin(userData);
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: C.white, borderRadius: 12, padding: "40px", width: "100%", maxWidth: 480, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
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
          <h1 style={{ fontSize: 24, fontWeight: 500, color: C.textPrimary, margin: "0 0 8px" }}>Create your account</h1>
          <p style={{ fontSize: 13, color: C.textSecondary, margin: 0 }}>Register to manage your water utility services</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{ marginBottom: 20, padding: "12px", borderRadius: 8, background: "#fee2e2", border: "1px solid #fecaca", color: "#dc2626", fontSize: 13 }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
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

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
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
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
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
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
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

          {formData.role === 'subscriber' && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Meter Number</label>
              <input
                type="text"
                name="meterNumber"
                value={formData.meterNumber}
                onChange={handleChange}
                placeholder="Enter your meter number"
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
                required={formData.role === 'subscriber'}
              />
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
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
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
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
            </div>
          </div>

          {/* Terms */}
          <div style={{ marginBottom: 24, display: "flex", alignItems: "flex-start", gap: 8 }}>
            <input type="checkbox" id="terms" style={{ marginTop: 2 }} required />
            <label htmlFor="terms" style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.5 }}>
              I agree to the <span style={{ color: C.bluePrimary, cursor: "pointer" }}>Terms of Service</span> and <span style={{ color: C.bluePrimary, cursor: "pointer" }}>Privacy Policy</span>
            </label>
          </div>

          <Btn type="submit" style={{ width: "100%", padding: "12px 0", fontSize: 14, marginBottom: 16 }}>
            Create Account
          </Btn>

          <div style={{ textAlign: "center", fontSize: 13, color: C.textSecondary }}>
            Already have an account?{" "}
            <span 
              onClick={() => onNavigate && onNavigate('login')}
              style={{ color: C.bluePrimary, cursor: "pointer", fontWeight: 500 }}
            >
              Sign in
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

export default Register;
