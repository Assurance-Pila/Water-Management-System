import { C } from '../constants/colors';
import { removeItem } from '../utils/storage';
import Btn from '../components/Btn';
import { Droplets, Home, Building2, Factory, Info, LogOut } from 'lucide-react';

function Tariffs({ onNavigate, user }) {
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
            <span key={n} onClick={() => onNavigate && onNavigate(n.toLowerCase())} style={{ fontSize: 12, color: n === "Tariffs" ? C.white : "rgba(255,255,255,0.8)", padding: "0 12px", cursor: "pointer", borderBottom: n === "Tariffs" ? `2px solid ${C.white}` : "2px solid transparent", lineHeight: "60px" }}>{n}</span>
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
        <h1 style={{ fontSize: 36, fontWeight: 500, color: C.white, margin: "0 0 16px" }}>Water Tariffs</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 600, margin: "0 auto" }}>
          Transparent pricing for residential, commercial, and industrial water consumption.
        </p>
      </div>

      {/* Tariff Cards */}
      <div style={{ padding: "60px 40px", background: C.white }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 1200, margin: "0 auto" }}>
          {[
            [Home, "Residential", "For households and domestic use", [
              ["0-10 m³", "250 FCFA/m³"],
              ["11-20 m³", "350 FCFA/m³"],
              ["21-50 m³", "450 FCFA/m³"],
              ["50+ m³", "550 FCFA/m³"],
            ]],
            [Building2, "Commercial", "For businesses and offices", [
              ["0-50 m³", "400 FCFA/m³"],
              ["51-100 m³", "500 FCFA/m³"],
              ["101-200 m³", "600 FCFA/m³"],
              ["200+ m³", "700 FCFA/m³"],
            ]],
            [Factory, "Industrial", "For factories and large facilities", [
              ["0-100 m³", "550 FCFA/m³"],
              ["101-500 m³", "650 FCFA/m³"],
              ["501-1000 m³", "750 FCFA/m³"],
              ["1000+ m³", "850 FCFA/m³"],
            ]],
          ].map(([Icon, title, subtitle, tiers], i) => (
            <div key={i} style={{ border: `1px solid ${C.borderDefault}`, borderRadius: 12, padding: 32, textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <Icon size={32} color={C.bluePrimary} />
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 500, color: C.textPrimary, margin: "0 0 8px" }}>{title}</h3>
              <p style={{ fontSize: 14, color: C.textSecondary, marginBottom: 24 }}>{subtitle}</p>
              <div style={{ textAlign: "left" }}>
                {tiers.map(([range, price], j) => (
                  <div key={j} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: j < tiers.length - 1 ? `1px solid ${C.borderDefault}` : "none" }}>
                    <span style={{ fontSize: 14, color: C.textPrimary }}>{range}</span>
                    <span style={{ fontSize: 14, fontWeight: 500, color: C.bluePrimary }}>{price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div style={{ background: C.pageBg, padding: "40px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", gap: 16, alignItems: "flex-start" }}>
          <Info size={24} color={C.bluePrimary} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, margin: "0 0 8px" }}>Important Information</h4>
            <p style={{ fontSize: 14, color: C.textSecondary, lineHeight: 1.6, margin: 0 }}>
              Tariffs are reviewed quarterly and may be adjusted based on national water resource management policies. All changes will be communicated 30 days in advance through the portal and SMS notifications.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: C.blueLight, padding: "60px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 500, color: C.blueDark, margin: "0 0 12px" }}>Have questions about tariffs?</h2>
        <p style={{ fontSize: 14, color: C.bluePrimary, margin: "0 0 24px" }}>Contact our support team for assistance.</p>
        <Btn onClick={() => onNavigate && onNavigate('contact')}>Contact Support</Btn>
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

export default Tariffs;
