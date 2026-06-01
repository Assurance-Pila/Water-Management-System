import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import StatCard from '../components/StatCard';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, AlertTriangle, CheckCircle, Clock, LogOut, Menu, MapPin, Droplets } from 'lucide-react';

function FieldAgentDashboard({ onNavigate, user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Load faults from localStorage that are assigned to this agent
    const allFaults = JSON.parse(localStorage.getItem('camflow_faults') || '[]');
    const agentName = user?.fullName || 'Agent Smith';
    const agentTasks = allFaults.filter(f => f[4] === agentName);
    
    if (agentTasks.length > 0) {
      setTasks(agentTasks.map(f => [f[0], f[1], f[3], f[5], f[6], f[7], f[8]]));
    } else {
      const storedTasks = localStorage.getItem('camflow_agent_tasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks([
          ["FLT-001", "Leak Report", "Zone 3 - Sector A", "Critical", "IN_PROGRESS", "Jun 1, 2026", "Water leak near meter connection"],
          ["FLT-003", "Pipe Burst", "Zone 2 - Sector C", "Critical", "IN_PROGRESS", "May 31, 2026", "Main pipe burst in street"],
          ["FLT-006", "Meter Replacement", "Zone 4 - Sector D", "High", "OPEN", "Jun 2, 2026", "Meter needs replacement"],
          ["FLT-008", "Valve Repair", "Zone 1 - Sector E", "Normal", "OPEN", "Jun 3, 2026", "Valve not closing properly"],
          ["FLT-004", "Low Pressure", "Zone 4 - Sector D", "Normal", "RESOLVED", "May 28, 2026", "Low water pressure in area"],
        ]);
      }
    }
  }, [user]);

  const handleLogoClick = () => {
    if (onNavigate) {
      onNavigate('landing');
    }
  };

  const handleLogout = () => {
    onLogout && onLogout();
  };

  const handleCompleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index][4] = 'RESOLVED';
    setTasks(updatedTasks);
    setItem('camflow_agent_tasks', JSON.stringify(updatedTasks));
    
    // Also update the fault in the global faults list
    const allFaults = JSON.parse(localStorage.getItem('camflow_faults') || '[]');
    const faultIndex = allFaults.findIndex(f => f[0] === updatedTasks[index][0]);
    if (faultIndex !== -1) {
      allFaults[faultIndex][6] = 'RESOLVED';
      setItem('camflow_faults', JSON.stringify(allFaults));
    }
  };

  const handleViewDetails = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  const handleStartTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index][4] = 'IN_PROGRESS';
    setTasks(updatedTasks);
    setItem('camflow_agent_tasks', JSON.stringify(updatedTasks));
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

  const activeTasks = tasks.filter(t => t[4] !== 'RESOLVED');
  const completedTasks = tasks.filter(t => t[4] === 'RESOLVED');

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
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8, marginBottom: 4,
              background: C.blueLight,
              color: C.bluePrimary,
            }}
          >
            <LayoutDashboard size={18} />
            {sidebarOpen && <span style={{ fontSize: 12, fontWeight: 500 }}>My Tasks</span>}
          </div>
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
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Field Agent Dashboard</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            Agent: {user?.fullName || 'Agent Smith'}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '14px 24px', background: C.pageBg, flex: 1 }}>
          {/* Page title */}
          <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary, marginBottom: 14 }}>My Tasks</div>

          {/* Row 1 - KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 14 }}>
            <StatCard label="Total Tasks" value={tasks.length.toString()} sub="Assigned to me" />
            <StatCard label="In Progress" value={tasks.filter(t => t[4] === 'IN_PROGRESS').length.toString()} sub="Currently working" accent />
            <StatCard label="Pending" value={tasks.filter(t => t[4] === 'OPEN').length.toString()} sub="Awaiting action" accent />
            <StatCard label="Completed" value={completedTasks.length.toString()} sub="This month" />
          </div>

          {/* Active Tasks */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16, marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={16} color={C.bluePrimary} />
              Active Tasks
            </div>
            {activeTasks.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: C.textMuted, fontSize: 12 }}>No active tasks</div>
            ) : (
              activeTasks.map(([ref, type, location, priority, status, date, description], i) => {
                const priorityColor = getPriorityColor(priority);
                const statusColor = getStatusColor(status);
                return (
                  <div key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white, padding: '12px 14px', borderRadius: 8, marginBottom: 8, border: `0.5px solid ${C.borderDefault}`, cursor: 'pointer' }} onClick={() => handleViewDetails(activeTasks[i])}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: C.bluePrimary, marginBottom: 4 }}>{ref}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{type}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <span style={{ background: priorityColor.bg, color: priorityColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {priority}
                        </span>
                        <span style={{ background: statusColor.bg, color: statusColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {status}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.textMuted, marginBottom: 8 }}>
                      <MapPin size={14} />
                      {location}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }} onClick={(e) => e.stopPropagation()}>
                      {status === 'OPEN' ? (
                        <Btn
                          onClick={() => handleStartTask(tasks.indexOf(activeTasks[i]))}
                          style={{ padding: '6px 12px', fontSize: 11 }}
                        >
                          Start Task
                        </Btn>
                      ) : (
                        <Btn
                          onClick={() => handleCompleteTask(tasks.indexOf(activeTasks[i]))}
                          style={{ padding: '6px 12px', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}
                        >
                          <CheckCircle size={14} /> Mark Complete
                        </Btn>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Completed Tasks */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle size={16} color={C.greenText} />
              Completed Tasks
            </div>
            {completedTasks.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: C.textMuted, fontSize: 12 }}>No completed tasks yet</div>
            ) : (
              completedTasks.map(([ref, type, location, priority, status, date, description], i) => {
                const priorityColor = getPriorityColor(priority);
                return (
                  <div key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white, padding: '12px 14px', borderRadius: 8, marginBottom: 8, border: `0.5px solid ${C.borderDefault}`, opacity: 0.7, cursor: 'pointer' }} onClick={() => handleViewDetails(completedTasks[i])}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: C.textPrimary, marginBottom: 4 }}>{ref}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{type}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.textMuted, marginTop: 4 }}>
                          <MapPin size={14} />
                          {location}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ background: priorityColor.bg, color: priorityColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {priority}
                        </span>
                        <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>{date}</div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Fault Details Modal */}
        {showModal && selectedTask && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ background: C.white, borderRadius: 12, padding: 24, maxWidth: 500, width: '90%', maxHeight: '80vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary, margin: 0 }}>Fault Details</h3>
                <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: C.textSecondary }}>×</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Fault Reference</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[0]}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Fault Type</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[1]}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Location</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[2]}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Priority</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[3]}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Status</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[4]}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Date Reported</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{selectedTask[5]}</div>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Description</div>
                <div style={{ fontSize: 13, color: C.textPrimary, lineHeight: 1.6 }}>{selectedTask[6] || 'No description provided'}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Pipeline ID</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>PL-{selectedTask[0]?.split('-')[1] || 'N/A'}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>User ID</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary }}>{user?.fullName || 'Agent Smith'}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FieldAgentDashboard;
