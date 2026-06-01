import { useState } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Camera, MapPin, AlertTriangle, Upload, CheckCircle } from 'lucide-react';

function ReportFault({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [faultType, setFaultType] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const faultTypes = [
    "Leak Report",
    "Meter Issue",
    "Pipe Burst",
    "Low Pressure",
    "Service Disruption",
    "Billing Error",
    "Other"
  ];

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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!faultType || !location || !description) {
      setErrorMessage('Please fill in all required fields');
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    const subscriberName = user?.fullName || 'Unknown';
    const accountNumber = user?.accountNumber || `ACC-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // Create fault entry
    const existingFaults = JSON.parse(localStorage.getItem('camflow_faults') || '[]');
    const faultRef = `FLT-${String(existingFaults.length + 1).padStart(3, '0')}`;
    const newFault = [faultRef, faultType, subscriberName, location, "Unassigned", "Normal", "PENDING_ADMIN", today, description];
    const updatedFaults = [newFault, ...existingFaults];
    setItem('camflow_faults', JSON.stringify(updatedFaults));

    // Also add to complaints
    const existingComplaints = JSON.parse(localStorage.getItem('camflow_complaints') || '[]');
    const complaintRef = `CMP-${String(existingComplaints.length + 1).padStart(3, '0')}`;
    const newComplaint = [complaintRef, faultType, description, subscriberName, accountNumber, today, "Submitted"];
    const updatedComplaints = [newComplaint, ...existingComplaints];
    setItem('camflow_complaints', JSON.stringify(updatedComplaints));

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);

    setFaultType('');
    setLocation('');
    setDescription('');
    setSelectedFile(null);
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav={activeNav} onNavChange={handleNavChange} onLogoClick={handleLogoClick} />

      {/* Content */}
      <div style={{ padding: "20px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: 0 }}>Report a Fault</h1>
          <Btn variant="outline" onClick={handleLogout} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            Logout
          </Btn>
        </div>

        {submitted && (
          <div style={{ background: C.greenBg, border: `1px solid ${C.greenText}`, borderRadius: 8, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <CheckCircle size={24} color={C.greenText} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.greenText }}>Fault Reported Successfully!</div>
              <div style={{ fontSize: 12, color: C.greenText }}>Your fault has been submitted and will be reviewed by an admin.</div>
            </div>
          </div>
        )}

        {errorMessage && (
          <div style={{ background: C.redBg, border: `1px solid ${C.redText}`, borderRadius: 8, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <AlertTriangle size={24} color={C.redText} />
            <div style={{ fontSize: 14, fontWeight: 500, color: C.redText }}>{errorMessage}</div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Fault Form */}
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 20 }}>Fault Details</div>
            
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: "block" }}>Fault Type *</label>
              <select
                value={faultType}
                onChange={(e) => setFaultType(e.target.value)}
                style={{
                  width: "100%",
                  height: 40,
                  borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`,
                  background: C.white,
                  padding: "0 12px",
                  fontSize: 13,
                  color: C.textPrimary,
                  fontFamily: "inherit"
                }}
              >
                <option value="">Select fault type</option>
                {faultTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: "block" }}>Location *</label>
              <div style={{ position: "relative" }}>
                <MapPin size={16} color={C.textMuted} style={{ position: "absolute", left: 12, top: 12 }} />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location (e.g., Zone 3 - Sector A)"
                  style={{
                    width: "100%",
                    height: 40,
                    borderRadius: 6,
                    border: `0.5px solid ${C.borderDefault}`,
                    background: C.white,
                    padding: "0 12px 0 36px",
                    fontSize: 13,
                    color: C.textPrimary,
                    fontFamily: "inherit"
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: "block" }}>Description *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the fault in detail..."
                rows={4}
                style={{
                  width: "100%",
                  borderRadius: 6,
                  border: `0.5px solid ${C.borderDefault}`,
                  background: C.white,
                  padding: "12px",
                  fontSize: 13,
                  color: C.textPrimary,
                  fontFamily: "inherit",
                  resize: "vertical"
                }}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 11, color: C.textMuted, marginBottom: 6, display: "block" }}>Photo Evidence (Optional)</label>
              <div
                onClick={() => document.getElementById('fault-photo').click()}
                style={{
                  border: `0.5px dashed ${C.borderDefault}`,
                  borderRadius: 6,
                  padding: "20px",
                  textAlign: "center",
                  cursor: "pointer",
                  background: C.pageBg
                }}
              >
                <input
                  id="fault-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
                {selectedFile ? (
                  <div>
                    <CheckCircle size={32} color={C.greenText} style={{ marginBottom: 8 }} />
                    <div style={{ fontSize: 12, color: C.textPrimary }}>{selectedFile.name}</div>
                  </div>
                ) : (
                  <div>
                    <Camera size={32} color={C.textMuted} style={{ marginBottom: 8 }} />
                    <div style={{ fontSize: 12, color: C.textSecondary }}>Click to upload photo</div>
                  </div>
                )}
              </div>
            </div>

            <Btn onClick={handleSubmit} style={{ width: "100%", padding: "12px" }}>
              Submit Fault Report
            </Btn>
          </div>

          {/* Info Panel */}
          <div>
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <AlertTriangle size={20} color={C.bluePrimary} />
                Fault Reporting Process
              </div>
              
              <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.8 }}>
                <div style={{ marginBottom: 12 }}>
                  <strong style={{ color: C.textPrimary }}>1. Submit Report</strong><br />
                  Fill in the fault details and submit. Your report will be sent to the admin for review.
                </div>
                <div style={{ marginBottom: 12 }}>
                  <strong style={{ color: C.textPrimary }}>2. Admin Review</strong><br />
                  An admin will review your fault report and approve it for action.
                </div>
                <div style={{ marginBottom: 12 }}>
                  <strong style={{ color: C.textPrimary }}>3. Technician Assignment</strong><br />
                  Once approved, a technician will be assigned to address the fault.
                </div>
                <div>
                  <strong style={{ color: C.textPrimary }}>4. Resolution</strong><br />
                  The technician will resolve the issue and mark it as complete.
                </div>
              </div>
            </div>

            <div style={{ background: C.blueLight, borderRadius: 8, border: `0.5px solid ${C.blueLightest}`, padding: 24 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.bluePrimary, marginBottom: 8 }}>Tips for Better Reporting</div>
              <ul style={{ fontSize: 12, color: C.bluePrimary, paddingLeft: 20, margin: 0, lineHeight: 1.8 }}>
                <li>Provide accurate location details</li>
                <li>Include photos if possible</li>
                <li>Describe the issue in detail</li>
                <li>Report urgent faults immediately</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportFault;
