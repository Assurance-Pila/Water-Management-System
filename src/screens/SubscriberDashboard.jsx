import { useState, useEffect } from 'react';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import MiniBarChart from '../components/MiniBarChart';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Camera, CreditCard, AlertTriangle, LogOut, Droplets } from 'lucide-react';

function SubscriberDashboard({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [activeNav, setActiveNav] = useState("Dashboard");
  const chartData = [180, 210, 175, 230, 195, 240];
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  
  // Load bills from localStorage
  const [bills, setBills] = useState([]);
  useEffect(() => {
    const storedBills = localStorage.getItem('camflow_bills');
    if (storedBills) {
      setBills(JSON.parse(storedBills));
    }
  }, []);

  // Reload bills when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const storedBills = localStorage.getItem('camflow_bills');
      if (storedBills) {
        setBills(JSON.parse(storedBills));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('camflow-localstorage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('camflow-localstorage', handleStorageChange);
    };
  }, []);

  const handleNavChange = (nav) => {
    setActiveNav(nav);
    if (nav === "Meter Readings" && onNavigate) {
      onNavigate('meter-readings');
    } else if (nav === "Dashboard" && onNavigate) {
      onNavigate('dashboard');
    } else if (nav === "Bills & Payment" && onNavigate) {
      onNavigate('bills-payment');
    } else if (nav === "Complaints" && onNavigate) {
      onNavigate('complaints');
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
        <div style={{ fontSize: 18, fontWeight: 500, color: C.white, marginBottom: 4 }}>Welcome, {displayName} 👋</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>Account: #ACC-{Math.random().toString(36).substr(2, 5).toUpperCase()} · Meter: {meterNumber} · Yaoundé Zone 3</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {(() => {
            const pendingBill = bills.find(b => b[4] === "Pending");
            return [
              ["Current Bill", pendingBill ? pendingBill[2] : "No pending bill", pendingBill ? `Due: ${pendingBill[3]}` : "All bills paid"],
              ["This Month", "24 m³", "Consumption"],
              ["All-time", "1,240 m³", "Total usage"]
            ].map(([lbl, val, sub]) => (
              <div key={lbl} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "12px 16px" }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>{lbl}</div>
                <div style={{ fontSize: 18, fontWeight: 500, color: C.white }}>{val}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{sub}</div>
              </div>
            ));
          })()}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "14px 40px" }}>
        {/* Row 1 — Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 14 }}>
          <StatCard label="Total Consumption" value="1,240 m³" sub="All time" />
          <StatCard label="Bills Paid" value={bills.filter(b => b[4] === "Paid").length.toString()} sub="On time" />
          <StatCard label="Pending Bills" value={bills.filter(b => b[4] === "Pending").length.toString()} sub="Awaiting payment" accent />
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
            {bills.length > 0 ? bills.slice(0, 3).map(([p, a, s], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? `0.5px solid ${C.borderDefault}` : "none" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.textPrimary }}>{p}</div>
                  <div style={{ fontSize: 10, color: C.textMuted }}>{a}</div>
                </div>
                <Pill status={s} />
              </div>
            )) : (
              <div style={{ fontSize: 11, color: C.textMuted, padding: "8px 0" }}>No bills yet</div>
            )}
          </div>

          {/* Quick Actions */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Quick Actions</div>
            {[
              [Camera, "Upload Meter Image", true],
              [CreditCard, "Pay Current Bill", false],
              [AlertTriangle, "Report a Fault", false],
            ].map(([Icon, lbl, highlighted]) => (
              <div key={lbl} onClick={() => {
                if (lbl === "Upload Meter Image" && onNavigate) onNavigate('meter-readings');
                if (lbl === "Pay Current Bill" && onNavigate) onNavigate('pay-bill');
                if (lbl === "Report a Fault" && onNavigate) onNavigate('report-fault');
              }} style={{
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
