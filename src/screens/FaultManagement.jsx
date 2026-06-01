import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import StatCard from '../components/StatCard';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, Gauge, AlertTriangle, FileText, LogOut, Menu, Plus, Clipboard, Droplets } from 'lucide-react';

function FaultManagement({ onNavigate, user, onLogout }) {
  const [activeSidebar, setActiveSidebar] = useState('Faults');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [faults, setFaults] = useState([]);

  useEffect(() => {
    const storedFaults = localStorage.getItem('camflow_faults');
    if (storedFaults) {
      setFaults(JSON.parse(storedFaults));
    } else {
      setFaults([
        ["FLT-001", "Leak Report", "Jean Dupont", "Zone 3 - Sector A", "Agent Smith", "Critical", "OPEN", "May 15, 2026", "Water leak near meter connection"],
        ["FLT-002", "Meter Issue", "Marie Curie", "Zone 5 - Sector B", "Unassigned", "High", "OPEN", "May 14, 2026", "Meter not displaying correctly"],
        ["FLT-003", "Pipe Burst", "Paul Martin", "Zone 2 - Sector C", "Agent Jones", "Critical", "IN_PROGRESS", "May 13, 2026", "Main pipe burst in street"],
        ["FLT-004", "Low Pressure", "Sophie Amangoua", "Zone 4 - Sector D", "Agent Smith", "Normal", "RESOLVED", "May 10, 2026", "Low water pressure in area"],
        ["FLT-005", "Billing Error", "Antoine Mbarga", "Zone 1 - Sector E", "Unassigned", "Low", "OPEN", "May 8, 2026", "Incorrect bill amount"],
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

  const handleAssignTask = () => {
    const agentName = prompt('Enter agent name to assign:');
    if (!agentName) return;
    
    const pendingAdminFaults = faults.filter(f => f[6] === 'PENDING_ADMIN');
    if (pendingAdminFaults.length === 0) {
      alert('No pending faults to approve');
      return;
    }
    
    const faultIndex = faults.indexOf(pendingAdminFaults[0]);
    const updatedFaults = [...faults];
    updatedFaults[faultIndex][4] = agentName;
    updatedFaults[faultIndex][5] = 'High';
    updatedFaults[faultIndex][6] = 'OPEN';
    setFaults(updatedFaults);
    setItem('camflow_faults', JSON.stringify(updatedFaults));
    alert(`Fault ${pendingAdminFaults[0][0]} approved and assigned to ${agentName}`);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return { bg: C.redBg, text: C.redText };
      case 'High': return { bg: C.amberBg, text: C.amberText };
      case 'Normal': return { bg: C.blueLight, text: C.bluePrimary };
      case 'Low': return { bg: C.pageBg, text: C.textSecondary };
      default: return { bg: C.pageBg, text: C.textSecondary };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return { bg: C.redBg, text: C.redText };
      case 'IN_PROGRESS': return { bg: C.amberBg, text: C.amberText };
      case 'RESOLVED': return { bg: C.greenBg, text: C.greenText };
      default: return { bg: C.pageBg, text: C.textSecondary };
    }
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
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Fault Management</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            Welcome, {user?.fullName || 'Admin'}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '14px 24px', background: C.pageBg, flex: 1 }}>
          {/* Page title + Assign button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary }}>Faults</div>
            <Btn
              onClick={handleAssignTask}
              style={{ padding: '8px 16px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Plus size={16} /> Assign New Task
            </Btn>
          </div>

          {/* Row 1 - KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 14 }}>
            <StatCard label="Total Faults" value="156" sub="All time" />
            <StatCard label="Open Faults" value="23" sub="Requires attention" accent />
            <StatCard label="In Progress" value="12" sub="Being resolved" accent />
            <StatCard label="Resolved" value="121" sub="Completed" />
          </div>

          {/* Row 2 - Fault Table */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.pageBg }}>
                  {["Ref", "Complaint Type", "Subscriber", "Location", "Assigned Agent", "Priority", "Status"].map((col) => (
                    <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: C.textSecondary }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {faults.map(([ref, type, subscriber, location, agent, priority, status, date, description], i) => {
                  const priorityColor = getPriorityColor(priority);
                  const statusColor = getStatusColor(status);
                  return (
                    <tr key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white }}>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.bluePrimary, fontWeight: 500 }}>{ref}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{type}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{subscriber}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{location}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{agent}</td>
                      <td style={{ padding: '10px 12px' }}>
                        <span style={{ background: priorityColor.bg, color: priorityColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {priority}
                        </span>
                      </td>
                      <td style={{ padding: '10px 12px' }}>
                        <span style={{ background: statusColor.bg, color: statusColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {status === 'PENDING_ADMIN' ? 'Pending Admin' : status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FaultManagement;
