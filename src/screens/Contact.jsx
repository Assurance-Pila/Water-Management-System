import { useState } from 'react';
import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import { Droplets, Mail, Phone, MapPin, Send, Clock, LogOut } from 'lucide-react';

function Contact({ onNavigate, user }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message. We will get back to you soon!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.white }}>
      {/* Navbar */}
      <div style={{
        height: 60, background: C.bluePrimary,
        display: "flex", alignItems: "center",
        padding: "0 40px", justifyContent: "space-between",
      }}>
        <div 
          onClick={() => onNavigate && onNavigate('landing')}
          style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
        >
          <Droplets size={32} color={C.white} />
          <span style={{ fontSize: 18, fontWeight: 600, color: C.white, letterSpacing: "0.02em" }}>CAMFLOW</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["Home", "About", "Services", "Tariffs", "News", "Contact"].map(n => (
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "Contact" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "Contact" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {user ? (
            <>
              <Btn variant="navOutline" onClick={() => onNavigate && onNavigate('dashboard')}>Dashboard</Btn>
              <div 
                onClick={() => {
                  removeItem('camflow_user');
                  window.location.reload();
                }}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.3)", color: C.white, fontSize: 12, cursor: "pointer", background: "transparent" }}
              >
                <LogOut size={14} />
                Logout
              </div>
            </>
          ) : (
            <>
              <Btn variant="navOutline" onClick={() => onNavigate && onNavigate('login')}>Login</Btn>
              <Btn variant="navWhite" onClick={() => onNavigate && onNavigate('register')}>Register</Btn>
            </>
          )}
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: C.bluePrimary, padding: "80px 40px", textAlign: "center" }}>
        <h1 style={{ fontSize: 36, fontWeight: 500, color: C.white, margin: "0 0 16px" }}>Contact Us</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 600, margin: "0 auto" }}>
          We're here to help. Reach out with any questions or concerns.
        </p>
      </div>

      {/* Contact Content */}
      <div style={{ padding: "60px 40px", background: C.white }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, maxWidth: 1200, margin: "0 auto" }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 500, color: C.textPrimary, margin: "0 0 32px" }}>Get in Touch</h2>
            
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Mail size={24} color={C.bluePrimary} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 4px" }}>Email</h3>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>support@camflow.cm</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>info@camflow.cm</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Phone size={24} color={C.bluePrimary} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 4px" }}>Phone</h3>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>+237 222 123 456</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>+237 677 890 123</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <MapPin size={24} color={C.bluePrimary} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 4px" }}>Address</h3>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>CAMFLOW Headquarters</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>Avenue Charles de Gaulle</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>Yaoundé, Cameroon</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Clock size={24} color={C.bluePrimary} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 4px" }}>Business Hours</h3>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>Saturday: 9:00 AM - 2:00 PM</p>
                  <p style={{ fontSize: 14, color: C.textSecondary, margin: 0 }}>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 500, color: C.textPrimary, margin: "0 0 32px" }}>Send a Message</h2>
            
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 8,
                    border: `1px solid ${C.borderDefault}`,
                    background: C.pageBg,
                    padding: "0 16px",
                    fontSize: 14,
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 8,
                    border: `1px solid ${C.borderDefault}`,
                    background: C.pageBg,
                    padding: "0 16px",
                    fontSize: 14,
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 8,
                    border: `1px solid ${C.borderDefault}`,
                    background: C.pageBg,
                    padding: "0 16px",
                    fontSize: 14,
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    border: `1px solid ${C.borderDefault}`,
                    background: C.pageBg,
                    padding: "12px 16px",
                    fontSize: 14,
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                    resize: "vertical",
                  }}
                  required
                />
              </div>

              <Btn type="submit" style={{ width: "100%", padding: "12px 0", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Send size={16} />
                Send Message
              </Btn>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: C.blueDark, padding: "40px" }}>
        <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
          © 2026 CAMFLOW. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default Contact;
