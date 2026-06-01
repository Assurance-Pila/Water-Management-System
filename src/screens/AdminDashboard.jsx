import { useState } from 'react';
import { C } from '../constants/colors';
import StatCard from '../components/StatCard';
import MiniBarChart from '../components/MiniBarChart';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, Gauge, AlertTriangle, FileText, LogOut, Menu, Clipboard, Droplets } from 'lucide-react';

function AdminDashboard({ onNavigate, user, onLogout }) {
  const [activeSidebar, setActiveSidebar] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sidebarItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'Meter Validation', label: 'Meter Readings', icon: Gauge },
    { id: 'Task Assignment', label: 'Task Assignment', icon: Clipboard },
    { id: 'Faults', label: 'Fault Management', icon: AlertTriangle },
    { id: 'Audit Log', label: 'Audit Log', icon: FileText },
  ];

  const chartData = [4500, 5200, 4800, 6100, 5400, 6800, 5900, 7200, 6500, 7800, 7100, 8200];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const handleNavChange = (item) => {
    setActiveSidebar(item);
    if (item === 'Dashboard' && onNavigate) {
      onNavigate('admin-dashboard');
    } else if (item === 'Meter Validation' && onNavigate) {
      onNavigate('admin-meter-validation');
    } else if (item === 'Task Assignment' && onNavigate) {
      onNavigate('technician-task-assignment');
    } else if (item === 'Faults' && onNavigate) {
      onNavigate('fault-management');
    } else if (item === 'Audit Log' && onNavigate) {
      onNavigate('audit-log');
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

  const recentActivity = [
    { action: 'Meter reading approved', user: 'Admin John', time: '2 min ago' },
    { action: 'New fault assigned', user: 'Admin Sarah', time: '15 min ago' },
    { action: 'Payment verified', user: 'System', time: '1 hour ago' },
    { action: 'Complaint resolved', user: 'Admin Mike', time: '2 hours ago' },
    { action: 'New subscriber registered', user: 'System', time: '3 hours ago' },
  ];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 180 : 60,
        background: C.white,
        borderRight: `0.5px solid ${C.borderDefault}`,
        position: 'sticky',
        top: 0,
        height: '100vh',
        transition: 'width 0.2s',
      }}>
        {/* Logo */}
        <div
          onClick={handleLogoClick}
          style={{ padding: '20px 16px', cursor: 'pointer', borderBottom: `0.5px solid ${C.borderDefault}` }}
        >
          <div style={{ fontSize: 18, fontWeight: 600, color: C.bluePrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Droplets size={28} color={C.bluePrimary} />
            {sidebarOpen && <span>CAMFLOW</span>}
          </div>
        </div>

        {/* Sidebar items */}
        <div style={{ padding: '12px 8px' }}>
          {sidebarItems.map(({ id, label, icon: Icon }) => (
            <div
              key={id}
              onClick={() => handleNavChange(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 8, marginBottom: 4, cursor: 'pointer',
                background: activeSidebar === id ? C.blueLight : 'transparent',
                color: activeSidebar === id ? C.bluePrimary : C.textSecondary,
              }}
            >
              <Icon size={18} />
              {sidebarOpen && <span style={{ fontSize: 12, fontWeight: activeSidebar === id ? 500 : 400 }}>{label}</span>}
            </div>
          ))}
        </div>

        {/* Logout */}
        <div style={{ position: 'absolute', bottom: 16, left: 8, right: 8 }}>
          <div
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
              color: C.textSecondary,
            }}
          >
            <LogOut size={18} />
            {sidebarOpen && <span style={{ fontSize: 12 }}>Logout</span>}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Topbar */}
        <div style={{ height: 60, background: C.bluePrimary, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Menu size={20} color={C.white} style={{ cursor: 'pointer' }} onClick={() => setSidebarOpen(!sidebarOpen)} />
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Admin Dashboard</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            Welcome, {user?.fullName || 'Admin'}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '14px 24px', background: C.pageBg, flex: 1 }}>
          {/* Page title */}
          <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary, marginBottom: 14 }}>Overview</div>

          {/* Row 1 - KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 14 }}>
            <StatCard label="Total Subscribers" value="12,450" sub="Active accounts" />
            <StatCard label="Pending Readings" value="234" sub="Awaiting approval" accent />
            <StatCard label="Open Faults" value="45" sub="Requires attention" accent />
            <StatCard label="Revenue (MTD)" value="45.2M FCFA" sub="This month" />
          </div>

          {/* Row 2 */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
            {/* Chart */}
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 4 }}>Monthly Consumption</div>
              <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 16 }}>Last 12 months (m³)</div>
              <MiniBarChart data={chartData} months={months} />
            </div>

            {/* Recent Activity */}
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Recent Activity</div>
              {recentActivity.map(({ action, user, time }, i) => (
                <div key={i} style={{ padding: '8px 0', borderBottom: i < recentActivity.length - 1 ? `0.5px solid ${C.borderDefault}` : 'none' }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: C.textPrimary }}>{action}</div>
                  <div style={{ fontSize: 10, color: C.textMuted, marginTop: 2 }}>{user} · {time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 - Maintenance Table */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>Scheduled Maintenance</div>
              <Btn variant="outline" style={{ padding: '6px 12px', fontSize: 11 }}>Assign Task</Btn>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.pageBg }}>
                  {["Task ID", "Type", "Location", "Scheduled", "Status"].map((col) => (
                    <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: C.textSecondary }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["MNT-001", "Pipe Replacement", "Zone 3 - Sector A", "Jun 5, 2026", "Scheduled"],
                  ["MNT-002", "Meter Calibration", "Zone 5 - Sector B", "Jun 8, 2026", "In Progress"],
                  ["MNT-003", "Valve Inspection", "Zone 2 - Sector C", "Jun 12, 2026", "Scheduled"],
                ].map(([id, type, loc, date, status], i) => (
                  <tr key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white }}>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.bluePrimary, fontWeight: 500 }}>{id}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{type}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{loc}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{date}</td>
                    <td style={{ padding: '10px 12px' }}><Pill status={status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
