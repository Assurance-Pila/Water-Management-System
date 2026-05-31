import { C } from '../constants/colors';
import { Droplets, Bell, User } from 'lucide-react';

function Topbar({ navItems, activeNav, onNavChange, isAdmin, onLogoClick }) {
  return (
    <div style={{
      height: 60, background: C.bluePrimary,
      display: "flex", alignItems: "center",
      padding: "0 40px", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <div 
        onClick={onLogoClick}
        style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
      >
        <Droplets size={28} color={C.white} />
        <span style={{ fontSize: 16, fontWeight: 600, color: C.white, letterSpacing: "0.02em" }}>
          {isAdmin ? "CAMFLOW Admin" : "CAMFLOW"}
        </span>
      </div>

      {/* Nav */}
      {!isAdmin && navItems && (
        <div style={{ display: "flex", gap: 4 }}>
          {navItems.map(n => (
            <button key={n} onClick={() => onNavChange && onNavChange(n)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 12, fontFamily: "inherit",
              color: activeNav === n ? C.white : "rgba(255,255,255,0.8)",
              fontWeight: activeNav === n ? 500 : 400,
              padding: "0 12px", height: 60,
              borderBottom: activeNav === n ? `2px solid ${C.white}` : "2px solid transparent",
            }}>{n}</button>
          ))}
        </div>
      )}

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {isAdmin && <span style={{ fontSize: 10, color: "rgba(255,255,255,0.8)" }}>Admin User</span>}
        {!isAdmin && <Bell size={18} color={C.white} style={{ cursor: "pointer" }} />}
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: "rgba(255,255,255,0.25)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <User size={16} color={C.white} />
        </div>
      </div>
    </div>
  );
}

export default Topbar;
