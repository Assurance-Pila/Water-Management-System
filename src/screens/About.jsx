import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import { Droplets, Target, Users, Globe, Award, ArrowRight, LogOut } from 'lucide-react';

function About({ onNavigate, user }) {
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
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "About" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "About" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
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
        <h1 style={{ fontSize: 36, fontWeight: 500, color: C.white, margin: "0 0 16px" }}>About CAMFLOW</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 600, margin: "0 auto" }}>
          National Water Resource Management System — bringing utility services online for every Cameroonian.
        </p>
      </div>

      {/* Mission */}
      <div style={{ padding: "60px 40px", background: C.white }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 500, color: C.textPrimary, margin: "0 0 20px" }}>Our Mission</h2>
          <p style={{ fontSize: 15, color: C.textSecondary, lineHeight: 1.8, marginBottom: 32 }}>
            CAMFLOW is dedicated to modernizing water utility management across Cameroon. By digitizing the entire subscriber experience—from meter readings to bill payments—we're making water services more accessible, transparent, and efficient for everyone.
          </p>
          
          <h2 style={{ fontSize: 28, fontWeight: 500, color: C.textPrimary, margin: "0 0 20px" }}>Our Vision</h2>
          <p style={{ fontSize: 15, color: C.textSecondary, lineHeight: 1.8, marginBottom: 32 }}>
            To become Africa's leading digital water utility platform, setting the standard for innovation, customer service, and operational excellence in the water sector.
          </p>

          <h2 style={{ fontSize: 28, fontWeight: 500, color: C.textPrimary, margin: "0 0 32px" }}>Our Values</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              [Target, "Excellence", "We strive for the highest standards in everything we do."],
              [Users, "Customer-First", "Our subscribers are at the heart of every decision."],
              [Globe, "Sustainability", "Committed to environmental responsibility and conservation."],
              [Award, "Innovation", "Embracing technology to solve real-world challenges."],
              [Users, "Transparency", "Open and honest in all our communications and operations."],
              [Target, "Reliability", "Dependable service you can count on, every day."],
            ].map(([Icon, title, desc], i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ width: 60, height: 60, borderRadius: 12, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Icon size={28} color={C.bluePrimary} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 8px" }}>{title}</h3>
                <p style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: C.blueLight, padding: "60px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 500, color: C.blueDark, margin: "0 0 12px" }}>Ready to join CAMFLOW?</h2>
        <p style={{ fontSize: 14, color: C.bluePrimary, margin: "0 0 24px" }}>Create your account today and start managing your water services online.</p>
        <Btn onClick={() => onNavigate && onNavigate('register')}>Get Started</Btn>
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

export default About;
