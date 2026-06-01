import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { LayoutDashboard, Gauge, AlertTriangle, FileText, LogOut, Menu, Search, Check, X, Clipboard, Droplets } from 'lucide-react';

function AdminMeterValidation({ onNavigate, user, onLogout }) {
  const [activeSidebar, setActiveSidebar] = useState('Meter Validation');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [readings, setReadings] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const storedReadings = localStorage.getItem('camflow_admin_readings');
    if (storedReadings) {
      setReadings(JSON.parse(storedReadings));
    } else {
      setReadings([
        ["MTR-78452", "Jean Dupont", "4,248 m³", "4,280 m³", "94%", "May 1, 2026", "pending"],
        ["MTR-78453", "Marie Curie", "3,890 m³", "3,915 m³", "78%", "May 1, 2026", "pending"],
        ["MTR-78454", "Paul Martin", "5,120 m³", "5,180 m³", "52%", "Apr 30, 2026", "pending"],
        ["MTR-78455", "Sophie Amangoua", "4,560 m³", "4,595 m³", "91%", "Apr 29, 2026", "approved"],
        ["MTR-78456", "Antoine Mbarga", "6,230 m³", "6,285 m³", "88%", "Apr 28, 2026", "approved"],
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

  const handleApprove = (index) => {
    const updatedReadings = [...readings];
    updatedReadings[index][6] = 'approved';
    setReadings(updatedReadings);
    setItem('camflow_admin_readings', JSON.stringify(updatedReadings));
    
    // Generate bill for this reading
    const reading = updatedReadings[index];
    const consumption = parseInt(reading[3].replace(' m³', '')) - parseInt(reading[2].replace(' m³', ''));
    const amount = (consumption * 450).toLocaleString(); // 450 FCFA per m³
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 15);
    const formattedDueDate = dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const period = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    
    const existingBills = JSON.parse(localStorage.getItem('camflow_bills') || '[]');
    const newBill = [period, reading[1], `${amount} FCFA`, formattedDueDate, "Pending"];
    const updatedBills = [newBill, ...existingBills];
    setItem('camflow_bills', JSON.stringify(updatedBills));

    setSuccessMessage(`Meter reading approved and bill generated: ${amount} FCFA`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleReject = (index) => {
    const updatedReadings = [...readings];
    updatedReadings[index][6] = 'rejected';
    setReadings(updatedReadings);
    setItem('camflow_admin_readings', JSON.stringify(updatedReadings));
    
    // Store rejection flag to prompt user to retake photo
    const reading = updatedReadings[index];
    const rejectionData = {
      meterNumber: reading[0],
      subscriber: reading[1],
      rejectionDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      needsRetake: true
    };
    setItem('camflow_reading_rejection', JSON.stringify(rejectionData));

    setErrorMessage('Meter reading rejected. User will be prompted to retake the photo.');
    setTimeout(() => setErrorMessage(''), 3000);
  };

  const getConfidenceColor = (confidence) => {
    const confNum = parseInt(confidence);
    if (confNum >= 85) return { bg: C.greenBg, text: C.greenText };
    if (confNum >= 60) return { bg: C.amberBg, text: C.amberText };
    return { bg: C.redBg, text: C.redText };
  };

  const filteredReadings = readings.filter(([meterNo, subscriber]) => 
    meterNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subscriber.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>Meter Validation</span>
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
          {/* Page title + Search */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 500, color: C.textPrimary }}>Meter Readings</div>
            <div style={{ position: 'relative', width: 280 }}>
              <Search size={16} color={C.textMuted} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search meter or subscriber..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '8px 12px 8px 36px', borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`, fontSize: 12,
                  background: C.white, color: C.textPrimary
                }}
              />
            </div>
          </div>

          {/* Table */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.pageBg }}>
                  {["Meter No.", "Subscriber", "Previous Reading", "AI Reading", "Confidence", "Date", "Action"].map((col) => (
                    <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: C.textSecondary }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredReadings.map(([meterNo, subscriber, prevReading, aiReading, confidence, date, status], i) => {
                  const confColor = getConfidenceColor(confidence);
                  return (
                    <tr key={i} style={{ background: i % 2 === 1 ? C.pageBg : C.white }}>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.bluePrimary, fontWeight: 500, cursor: 'pointer' }}>{meterNo}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{subscriber}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{prevReading}</td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{aiReading}</td>
                      <td style={{ padding: '10px 12px' }}>
                        <span style={{ background: confColor.bg, color: confColor.text, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 500 }}>
                          {confidence}
                        </span>
                      </td>
                      <td style={{ padding: '10px 12px', fontSize: 11, color: C.textPrimary }}>{date}</td>
                      <td style={{ padding: '10px 12px' }}>
                        {status === 'pending' ? (
                          <div style={{ display: 'flex', gap: 8 }}>
                            <Btn
                              onClick={() => handleApprove(i)}
                              style={{ padding: '6px 12px', fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}
                            >
                              <Check size={14} /> Approve
                            </Btn>
                            <Btn
                              variant="outline"
                              onClick={() => handleReject(i)}
                              style={{ padding: '6px 12px', fontSize: 10, display: 'flex', alignItems: 'center', gap: 4, borderColor: C.redText, color: C.redText }}
                            >
                              <X size={14} /> Reject
                            </Btn>
                          </div>
                        ) : (
                          <Pill status={status} />
                        )}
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

export default AdminMeterValidation;
