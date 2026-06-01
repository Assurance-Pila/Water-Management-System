import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import { Droplets, Camera, FileText, AlertTriangle, BarChart3, Bell, HeadphonesIcon, CreditCard, Smartphone, Zap, LogOut } from 'lucide-react';

function Services({ onNavigate, user }) {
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
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "Services" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "Services" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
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
        <h1 style={{ fontSize: 36, fontWeight: 500, color: C.white, margin: "0 0 16px" }}>Our Services</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 600, margin: "0 auto" }}>
          Comprehensive water utility management solutions designed for modern Cameroon.
        </p>
      </div>

      {/* Services Grid */}
      <div style={{ padding: "60px 40px", background: C.white }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 1200, margin: "0 auto" }}>
          {[
            [Camera, "AI Meter Reading", "Upload a photo of your meter — our AI extracts the reading instantly with confidence scoring."],
            [FileText, "Online Billing", "View your full billing history, check amounts due, and download receipts anytime."],
            [AlertTriangle, "Fault Reporting", "Report water supply issues, pipe bursts, or meter problems directly from your phone."],
            [BarChart3, "Usage Analytics", "Track your water consumption over time with visual charts and trend analysis."],
            [Bell, "Smart Notifications", "Receive alerts for bill due dates, payment confirmations, and fault updates."],
            [HeadphonesIcon, "24/7 Support", "Reach our support team through the portal for any account or infrastructure queries."],
            [CreditCard, "Mobile Payments", "Pay bills via MTN Mobile Money, Orange Money, or bank card."],
            [Smartphone, "Self-Service Portal", "Manage your account, submit readings, and track requests from anywhere."],
            [Zap, "Real-Time Updates", "Get instant notifications about service changes, maintenance, and outages."],
          ].map(([Icon, title, desc], i) => (
            <div key={i} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 12, padding: 24, transition: "all 0.2s", cursor: "pointer" }}>
              <div style={{ width: 56, height: 56, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon size={28} color={C.bluePrimary} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary, margin: "0 0 12px" }}>{title}</h3>
              <p style={{ fontSize: 14, color: C.textSecondary, lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: C.blueLight, padding: "60px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 500, color: C.blueDark, margin: "0 0 12px" }}>Get started today</h2>
        <p style={{ fontSize: 14, color: C.bluePrimary, margin: "0 0 24px" }}>Register now to access all our services.</p>
        <Btn onClick={() => onNavigate && onNavigate('register')}>Create Account</Btn>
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

export default Services;
