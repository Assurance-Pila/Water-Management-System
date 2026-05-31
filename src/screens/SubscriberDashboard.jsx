import { useState } from 'react';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import MiniBarChart from '../components/MiniBarChart';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Camera, CreditCard, AlertTriangle, LogOut } from 'lucide-react';

function SubscriberDashboard({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings"];
  const [activeNav, setActiveNav] = useState("Dashboard");
  const chartData = [180, 210, 175, 230, 195, 240];
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];

  const handleNavChange = (nav) => {
    setActiveNav(nav);
    if (nav === "Meter Readings" && onNavigate) {
      onNavigate('meter-readings');
    } else if (nav === "Dashboard" && onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleLogoClick = () => {
    if (onNavigate) {
      onNavigate('landing');
    }
  };

  const handleLogout = () => {
    onLogout && onLogout();
  };

  const displayName = user?.fullName || 'User';
  const meterNumber = user?.meterNumber || 'MTR-XXXXX';

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav={activeNav} onNavChange={handleNavChange} onLogoClick={handleLogoClick} />

      {/* Hero band */}
      <div style={{ background: C.bluePrimary, padding: "24px 40px 36px" }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.white, marginBottom: 4 }}>Good morning, {displayName} 👋</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>Account: #ACC-{Math.random().toString(36).substr(2, 5).toUpperCase()} · Meter: {meterNumber} · Yaoundé Zone 3</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[["Current Bill", "12,450 FCFA", "Due: June 15, 2026"], ["This Month", "24 m³", "Consumption"], ["All-time", "1,240 m³", "Total usage"]].map(([lbl, val, sub]) => (
            <div key={lbl} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "12px 16px" }}>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>{lbl}</div>
              <div style={{ fontSize: 18, fontWeight: 500, color: C.white }}>{val}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "14px 40px" }}>
        {/* Row 1 — Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 14 }}>
          <StatCard label="Total Consumption" value="1,240 m³" sub="All time" />
          <StatCard label="Bills Paid" value="18" sub="On time" />
          <StatCard label="Active Complaints" value="1" sub="In review" />
          <StatCard label="Last Reading" value="4,280 m³" sub="Submitted Apr 28" accent />
        </div>

        {/* Row 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 14 }}>
          {/* Chart */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 4 }}>Monthly Consumption</div>
            <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 16 }}>Last 6 months (m³)</div>
            <MiniBarChart data={chartData} months={months} />
          </div>

          {/* Recent Bills */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Recent Bills</div>
            {[["Apr 2026", "12,450 FCFA", "Pending"], ["Mar 2026", "10,800 FCFA", "Paid"], ["Feb 2026", "11,200 FCFA", "Paid"]].map(([p, a, s]) => (
              <div key={p} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `0.5px solid ${C.borderDefault}` }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.textPrimary }}>{p}</div>
                  <div style={{ fontSize: 10, color: C.textMuted }}>{a}</div>
                </div>
                <Pill status={s} />
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Quick Actions</div>
            {[
              [Camera, "Upload Meter Image", true],
              [CreditCard, "Pay Current Bill", false],
              [AlertTriangle, "Report a Fault", false],
            ].map(([Icon, lbl, highlighted]) => (
              <div key={lbl} onClick={() => lbl === "Upload Meter Image" && onNavigate && onNavigate('meter-readings')} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", borderRadius: 8, marginBottom: 8, cursor: "pointer",
                background: highlighted ? C.blueLight : C.white,
                border: `0.5px solid ${highlighted ? C.blueLightest : C.borderDefault}`,
                color: highlighted ? C.blueDark : C.textPrimary,
              }}>
                <Icon size={18} />
                <span style={{ fontSize: 12, fontWeight: highlighted ? 500 : 400 }}>{lbl}</span>
              </div>
            ))}
            <div 
              onClick={handleLogout}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", borderRadius: 8, marginTop: 12, cursor: "pointer",
                background: C.white,
                border: `0.5px solid ${C.borderDefault}`,
                color: C.textSecondary,
              }}
            >
              <LogOut size={18} />
              <span style={{ fontSize: 12 }}>Logout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubscriberDashboard;
