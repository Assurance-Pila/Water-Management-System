import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, Gauge, AlertTriangle, FileText, LogOut, Menu, User, MapPin, Clipboard, Plus, Droplets } from 'lucide-react';

function TechnicianTaskAssignment({ onNavigate, user, onLogout }) {
  const [activeSidebar, setActiveSidebar] = useState('Task Assignment');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    technicianName: '',
    userId: '',
    location: '',
    description: ''
  });

  useEffect(() => {
    const storedTasks = localStorage.getItem('camflow_technician_tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks([
        ["TSK-001", "Jean Pierre", "ACC-12345", "Zone 3 - Sector A", "Pipe leak repair", "In Progress", "Jun 1, 2026"],
        ["TSK-002", "Marie Claire", "ACC-67890", "Zone 5 - Sector B", "Meter replacement", "Pending", "Jun 2, 2026"],
        ["TSK-003", "Paul Biya", "ACC-54321", "Zone 2 - Sector C", "Valve inspection", "Completed", "May 30, 2026"],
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

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitTask = () => {
    if (!formData.technicianName || !formData.userId || !formData.location || !formData.description) {
      setErrorMessage('Please fill in all fields');
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    const taskRef = `TSK-${String(tasks.length + 1).padStart(3, '0')}`;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newTask = [taskRef, formData.technicianName, formData.userId, formData.location, formData.description, "Pending", today];
    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    setItem('camflow_technician_tasks', JSON.stringify(updatedTasks));

    setFormData({ technicianName: '', userId: '', location: '', description: '' });
    setShowForm(false);
    setSuccessMessage('Task assigned successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleStatusChange = (index, newStatus) => {
    const updatedTasks = [...tasks];
    updatedTasks[index][5] = newStatus;
    setTasks(updatedTasks);
    setItem('camflow_technician_tasks', JSON.stringify(updatedTasks));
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
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Technician Task Assignment</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            Welcome, {user?.fullName || 'Admin'}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '14px 24px', background: C.pageBg, flex: 1 }}>
          {/* Success Message */}
          {successMessage && (
            <div style={{ background: C.greenBg, border: `1px solid ${C.greenText}`, borderRadius: 8, padding: 16, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Check size={24} color={C.greenText} />
              <div style={{ fontSize: 14, fontWeight: 500, color: C.greenText }}>{successMessage}</div>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div style={{ background: C.redBg, border: `1px solid ${C.redText}`, borderRadius: 8, padding: 16, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              <X size={24} color={C.redText} />
              <div style={{ fontSize: 14, fontWeight: 500, color: C.redText }}>{errorMessage}</div>
            </div>
          )}
          {/* Page title + Add button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary }}>Assigned Tasks</div>
            <Btn onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Plus size={16} /> {showForm ? 'Cancel' : 'Assign New Task'}
            </Btn>
          </div>

          {/* Task Form */}
          {showForm && (
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 24, marginBottom: 14 }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 20 }}>Assign New Task</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: 'block' }}>Technician Name *</label>
                  <input
                    type="text"
                    name="technicianName"
                    value={formData.technicianName}
                    onChange={handleFormChange}
                    placeholder="Enter technician name"
                    style={{
                      width: '100%',
                      height: 40,
                      borderRadius: 6,
                      border: `0.5px solid ${C.borderDefault}`,
                      background: C.white,
                      padding: '0 12px',
                      fontSize: 13,
                      color: C.textPrimary,
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: 'block' }}>User ID *</label>
                  <input
                    type="text"
                    name="userId"
                    value={formData.userId}
                    onChange={handleFormChange}
                    placeholder="Enter user ID (e.g., ACC-12345)"
                    style={{
                      width: '100%',
                      height: 40,
                      borderRadius: 6,
                      border: `0.5px solid ${C.borderDefault}`,
                      background: C.white,
                      padding: '0 12px',
                      fontSize: 13,
                      color: C.textPrimary,
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: 'block' }}>Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleFormChange}
                    placeholder="Enter location (e.g., Zone 3 - Sector A)"
                    style={{
                      width: '100%',
                      height: 40,
                      borderRadius: 6,
                      border: `0.5px solid ${C.borderDefault}`,
                      background: C.white,
                      padding: '0 12px',
                      fontSize: 13,
                      color: C.textPrimary,
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: 'block' }}>Description *</label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Enter task description"
                    style={{
                      width: '100%',
                      height: 40,
                      borderRadius: 6,
                      border: `0.5px solid ${C.borderDefault}`,
                      background: C.white,
                      padding: '0 12px',
                      fontSize: 13,
                      color: C.textPrimary,
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
              </div>
              <Btn onClick={handleSubmitTask} style={{ marginTop: 16 }}>
                Assign Task
              </Btn>
            </div>
          )}

          {/* Tasks Table */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.pageBg }}>
                  {["Task ID", "Technician", "User ID", "Location", "Description", "Status", "Assigned Date"].map((col) => (
                    <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: C.textSecondary }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tasks.map(([taskId, technician, userId, location, description, status, date], i) => (
                  <tr key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white }}>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.bluePrimary, fontWeight: 500 }}>{taskId}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{technician}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{userId}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{location}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{description}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <select
                        value={status}
                        onChange={(e) => handleStatusChange(i, e.target.value)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: 4,
                          border: `0.5px solid ${C.borderDefault}`,
                          fontSize: 10,
                          background: C.white,
                          color: C.textPrimary,
                          fontFamily: 'inherit'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{date}</td>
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

export default TechnicianTaskAssignment;
