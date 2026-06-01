import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Upload, LogOut } from 'lucide-react';

function Complaints({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [complaints, setComplaints] = useState([]);
  const [complaintType, setComplaintType] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const storedComplaints = localStorage.getItem('camflow_complaints');
    if (storedComplaints) {
      setComplaints(JSON.parse(storedComplaints));
    } else {
      setComplaints([
        ["CMP-001", "Billing Error", "Incorrect amount charged for March", "Jean Dupont", "ACC-7X9K2", "May 15, 2026", "In Review"],
        ["CMP-002", "Leak Report", "Water leak near meter connection", "Marie Curie", "ACC-8Y3L5", "Apr 28, 2026", "Resolved"],
        ["CMP-003", "Meter Issue", "Meter not displaying correctly", "Paul Martin", "ACC-9M4N6", "Mar 10, 2026", "Resolved"],
      ]);
    }
  }, []);

  const handleNavChange = (nav) => {
    if (nav === "Dashboard" && onNavigate) {
      onNavigate('dashboard');
    } else if (nav === "Meter Readings" && onNavigate) {
      onNavigate('meter-readings');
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

  const handleUpload = () => {
    document.getElementById('fileInput').click();
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = () => {
    if (!complaintType || !description) {
      alert('Please fill in all required fields');
      return;
    }

    const newRef = `CMP-${String(complaints.length + 1).padStart(3, '0')}`;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const subscriberName = user?.fullName || 'Unknown';
    const accountNumber = user?.accountNumber || `ACC-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    
    const newComplaint = [newRef, complaintType, description, subscriberName, accountNumber, today, "Submitted"];
    const updatedComplaints = [newComplaint, ...complaints];
    setComplaints(updatedComplaints);
    setItem('camflow_complaints', JSON.stringify(updatedComplaints));
    
    // Also add to admin fault management if it's a fault-related complaint
    if (complaintType === 'Leak Report' || complaintType === 'Meter Issue' || complaintType === 'Service Disruption') {
      const existingFaults = JSON.parse(localStorage.getItem('camflow_faults') || '[]');
      const faultRef = `FLT-${String(existingFaults.length + 1).padStart(3, '0')}`;
      const newFault = [faultRef, complaintType, subscriberName, "Unassigned", "Normal", "OPEN", today, description];
      const updatedFaults = [newFault, ...existingFaults];
      setItem('camflow_faults', JSON.stringify(updatedFaults));
    }
    
    setComplaintType('');
    setDescription('');
    setSelectedFile(null);
    alert('Complaint submitted successfully');
  };

  const handleLogout = () => {
    onLogout && onLogout();
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav="Complaints" onNavChange={handleNavChange} onLogoClick={handleLogoClick} />
      <div style={{ padding: "20px 40px" }}>
        <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, display: "flex", overflow: "hidden" }}>
          {/* Left panel */}
          <div style={{ flex: 1, padding: 16, borderRight: `0.5px solid ${C.borderDefault}` }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.textPrimary, marginBottom: 14 }}>Complaints</div>
            {/* Table */}
            <div style={{ borderRadius: 8, overflow: "hidden", border: `0.5px solid ${C.borderDefault}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><TableHeader cols={["Ref", "Type", "Description", "Submitted", "Status"]} /></thead>
                <tbody>
                  {complaints.map(([ref, type, desc, subscriber, account, submitted, status], i) => (
                    <TableRow key={i} even={i % 2 === 1} cells={[
                      <span key={i} style={{ color: C.bluePrimary, fontWeight: 500 }}>{ref}</span>,
                      type,
                      desc,
                      submitted,
                      <Pill key={`pill-${i}`} status={status} />,
                    ]} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right panel */}
          <div style={{ width: 260, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Submit New Complaint</div>
            
            {/* Form */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, color: C.textPrimary, fontWeight: 500, marginBottom: 6, display: "block" }}>Complaint Type</label>
              <select
                value={complaintType}
                onChange={(e) => setComplaintType(e.target.value)}
                style={{
                  width: "100%", padding: "8px 12px", borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`, fontSize: 12,
                  background: C.white, color: C.textPrimary
                }}
              >
                <option value="">Select type...</option>
                <option value="Billing Error">Billing Error</option>
                <option value="Leak Report">Leak Report</option>
                <option value="Meter Issue">Meter Issue</option>
                <option value="Service Disruption">Service Disruption</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, color: C.textPrimary, fontWeight: 500, marginBottom: 6, display: "block" }}>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your complaint..."
                style={{
                  width: "100%", minHeight: 52, padding: "8px 12px", borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`, fontSize: 12,
                  background: C.white, color: C.textPrimary, resize: "vertical"
                }}
              />
            </div>
            
            {/* Photo upload */}
            <input
              type="file"
              id="fileInput"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileSelect}
            />
            <div 
              onClick={handleUpload}
              style={{ border: `1.5px dashed ${C.borderEmphasis}`, borderRadius: 8, background: C.pageBg, height: 72, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 12, cursor: "pointer" }}
            >
              {selectedFile ? (
                <>
                  <div style={{ fontSize: 10, color: C.greenText, fontWeight: 500 }}>✓ Photo Selected</div>
                  <span style={{ fontSize: 10, color: C.textPrimary, textAlign: "center", maxWidth: "80%" }}>{selectedFile.name}</span>
                </>
              ) : (
                <>
                  <Upload size={24} color={C.bluePrimary} />
                  <span style={{ fontSize: 10, color: C.textMuted, textAlign: "center" }}>Upload photo (optional)</span>
                </>
              )}
            </div>
            
            <Btn 
              onClick={handleSubmit}
              style={{ width: "100%", padding: "10px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
            >
              Submit Complaint
            </Btn>
            
            <div 
              onClick={handleLogout}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "10px 12px", borderRadius: 8, marginTop: 12, cursor: "pointer",
                background: C.white,
                border: `0.5px solid ${C.borderDefault}`,
                color: C.textSecondary,
                fontSize: 12,
              }}
            >
              <LogOut size={16} />
              Logout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Complaints;
