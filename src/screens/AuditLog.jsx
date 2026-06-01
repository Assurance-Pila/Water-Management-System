import { useState, useEffect } from 'react';
import { C } from '../constants/colors';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, Gauge, AlertTriangle, FileText, LogOut, Menu, Download, Clipboard, Droplets } from 'lucide-react';

function AuditLog({ onNavigate, user, onLogout }) {
  const [activeSidebar, setActiveSidebar] = useState('Audit Log');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dateRange, setDateRange] = useState('30');
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    const storedLogs = localStorage.getItem('camflow_audit_logs');
    if (storedLogs) {
      setAuditLogs(JSON.parse(storedLogs));
    } else {
      setAuditLogs([
        ["Jun 1, 2026 10:23 AM", "METER_READING_APPROVED", "Admin John", "meter_readings", "Pending", "Approved", "Success"],
        ["Jun 1, 2026 09:45 AM", "FAULT_ASSIGNED", "Admin Sarah", "faults", "Unassigned", "Agent Smith", "Success"],
        ["Jun 1, 2026 08:30 AM", "PAYMENT_VERIFIED", "System", "payments", "Pending", "Paid", "Success"],
        ["May 31, 2026 16:15 PM", "COMPLAINT_SUBMITTED", "Jean Dupont", "complaints", "null", "CMP-001", "Success"],
        ["May 31, 2026 14:22 PM", "METER_READING_REJECTED", "Admin Mike", "meter_readings", "4,280 m³", "Rejected", "Success"],
        ["May 31, 2026 11:05 AM", "USER_LOGIN", "Marie Curie", "users", "null", "null", "Success"],
        ["May 30, 2026 17:45 PM", "BILL_GENERATED", "System", "bills", "null", "12,450 FCFA", "Success"],
        ["May 30, 2026 15:30 PM", "METER_READING_SUBMITTED", "Paul Martin", "meter_readings", "null", "4,295 m³", "Success"],
      ]);
    }
  }, []);

  const sidebarItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'Meter Validation', label: 'Meter Readings', icon: Gauge },
    { id: 'Task Assignment', label: 'Task Assignment', icon: Clipboard },
    { id: 'Faults', label: 'Fault Management', icon: AlertTriangle },
    { id: 'Audit Log', label: 'Audit Log', icon: FileText },
  ];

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

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Timestamp,Action,Performed By,Target Table,Old Value,New Value,Result\n"
      + auditLogs.map(row => row.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "audit_log.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Audit Log</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            Welcome, {user?.fullName || 'Admin'}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '14px 24px', background: C.pageBg, flex: 1 }}>
          {/* Page title + Export + Date filter */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary }}>Audit Log</div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                style={{
                  padding: '8px 12px', borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`, fontSize: 12,
                  background: C.white, color: C.textPrimary
                }}
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
                <option value="all">All time</option>
              </select>
              <Btn
                variant="outline"
                onClick={handleExportCSV}
                style={{ padding: '8px 16px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Download size={16} /> Export CSV
              </Btn>
            </div>
          </div>

          {/* Audit Log Table */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.pageBg }}>
                  {["Timestamp", "Action", "Performed By", "Target Table", "Old Value", "New Value", "Result"].map((col) => (
                    <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: C.textSecondary }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {auditLogs.map(([timestamp, action, performedBy, targetTable, oldValue, newValue, result], i) => (
                  <tr key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white }}>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textMuted }}>{timestamp}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary, fontWeight: 500 }}>{action}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{performedBy}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{targetTable}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{oldValue}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{newValue}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <Pill status={result} />
                    </td>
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

export default AuditLog;
