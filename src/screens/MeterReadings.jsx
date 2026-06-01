import { useState, useEffect } from 'react';
import { setItem, removeItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Camera, Upload, LogOut, AlertCircle } from 'lucide-react';

function MeterReadings({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings"];
  const [readings, setReadings] = useState([]);
  const [extractedReading, setExtractedReading] = useState('');
  const [confidence, setConfidence] = useState('');
  const [uploaded, setUploaded] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [rejectionInfo, setRejectionInfo] = useState(null);

  useEffect(() => {
    const storedReadings = localStorage.getItem('camflow_readings');
    if (storedReadings) {
      setReadings(JSON.parse(storedReadings));
    } else {
      setReadings([
        ["May 1, 2026", "4,280 m³", "32 m³", "94%", "Approved"],
        ["Apr 1, 2026", "4,248 m³", "28 m³", "91%", "Approved"],
        ["Mar 1, 2026", "4,220 m³", "35 m³", "78%", "Approved"],
        ["Feb 1, 2026", "4,185 m³", "24 m³", "52%", "Pending Approval"],
        ["Jan 1, 2026", "4,161 m³", "30 m³", "88%", "Approved"],
      ]);
    }

    // Check for reading rejection
    const storedRejection = localStorage.getItem('camflow_reading_rejection');
    if (storedRejection) {
      const rejectionData = JSON.parse(storedRejection);
      if (rejectionData.needsRetake) {
        setRejectionInfo(rejectionData);
      }
    }
  }, []);

  const handleNavChange = (nav) => {
    if (nav === "Dashboard" && onNavigate) {
      onNavigate('dashboard');
    } else if (nav === "Meter Readings" && onNavigate) {
      onNavigate('meter-readings');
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
      const newReading = (Math.floor(Math.random() * 100) + 4200).toString();
      const newConfidence = (Math.floor(Math.random() * 20) + 80).toString();
      setExtractedReading(`${newReading} m³`);
      setConfidence(`${newConfidence}%`);
      setUploaded(true);
    }
  };

  const handleSubmit = () => {
    if (!extractedReading) return;

    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const lastReading = readings[0]?.[1]?.replace(' m³', '') || '4280';
    const currentReading = extractedReading.replace(' m³', '');
    const consumption = (parseInt(currentReading) - parseInt(lastReading)).toString();
    
    const newReadingEntry = [
      today,
      extractedReading,
      `${consumption} m³`,
      confidence,
      "Pending Approval"
    ];

    const updatedReadings = [newReadingEntry, ...readings];
    setReadings(updatedReadings);
    setItem('camflow_readings', JSON.stringify(updatedReadings));
    
    // Clear rejection flag if user was prompted to retake
    if (rejectionInfo) {
      removeItem('camflow_reading_rejection');
      setRejectionInfo(null);
    }
    
    setExtractedReading('');
    setConfidence('');
    setUploaded(false);
    setSelectedFile(null);
  };

  const handleLogout = () => {
    onLogout && onLogout();
  };

  const meterNumber = user?.meterNumber || 'MTR-XXXXX';

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav="Meter Readings" onNavChange={handleNavChange} onLogoClick={handleLogoClick} />
      <div style={{ padding: "20px 40px" }}>
        {/* Rejection Alert */}
        {rejectionInfo && (
          <div style={{ background: C.redBg, border: `1px solid ${C.redText}`, borderRadius: 8, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <AlertCircle size={24} color={C.redText} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.redText, marginBottom: 4 }}>Reading Rejected - Please Retake Photo</div>
              <div style={{ fontSize: 12, color: C.redText }}>
                Your meter reading from {rejectionInfo.rejectionDate} was rejected by the admin. Please upload a new clear photo of your meter.
              </div>
            </div>
          </div>
        )}
        <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, display: "flex", overflow: "hidden" }}>
          {/* Left panel */}
          <div style={{ flex: 1, padding: 16, borderRight: `0.5px solid ${C.borderDefault}` }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.textPrimary, marginBottom: 14 }}>Meter Readings</div>
            {/* Detail stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[["Meter Number", meterNumber], ["Account Number", `ACC-${Math.random().toString(36).substr(2, 5).toUpperCase()}`], ["Last Reading", readings[0]?.[1] || "4,280 m³"], ["Install Date", "Jan 12, 2021"]].map(([lbl, val]) => (
                <div key={lbl} style={{ background: C.pageBg, borderRadius: 8, padding: "10px 14px" }}>
                  <div style={{ fontSize: 9, color: C.textMuted, marginBottom: 4 }}>{lbl}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary }}>{val}</div>
                </div>
              ))}
            </div>
            {/* Table */}
            <div style={{ fontSize: 12, fontWeight: 500, color: C.textPrimary, marginBottom: 10 }}>Reading History</div>
            <div style={{ borderRadius: 8, overflow: "hidden", border: `0.5px solid ${C.borderDefault}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><TableHeader cols={["Date", "Reading (m³)", "Consumption", "AI Confidence", "Status"]} /></thead>
                <tbody>
                  {readings.map(([date, reading, cons, conf, status], i) => {
                    const confNum = parseInt(conf);
                    const confColor = confNum >= 85 ? C.greenText : confNum >= 60 ? C.amberText : C.redText;
                    const confBg = confNum >= 85 ? C.greenBg : confNum >= 60 ? C.amberBg : C.redBg;
                    return (
                      <TableRow key={i} even={i % 2 === 1} cells={[
                        date, reading, cons,
                        <span key={i} style={{ background: confBg, color: confColor, borderRadius: 20, padding: "2px 8px", fontSize: 10, fontWeight: 500 }}>{conf}</span>,
                        <Pill key={`pill-${i}`} status={status} />,
                      ]} />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right panel */}
          <div style={{ width: 260, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Submit New Reading</div>
            {/* Upload zone */}
            <input
              type="file"
              id="fileInput"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileSelect}
            />
            <div 
              onClick={handleUpload}
              style={{ border: `1.5px dashed ${C.borderEmphasis}`, borderRadius: 8, background: C.pageBg, height: 140, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14, cursor: "pointer" }}
            >
              {selectedFile ? (
                <>
                  <div style={{ fontSize: 10, color: C.greenText, fontWeight: 500 }}>✓ File Selected</div>
                  <span style={{ fontSize: 11, color: C.textPrimary, textAlign: "center", maxWidth: "80%" }}>{selectedFile.name}</span>
                </>
              ) : (
                <>
                  <Camera size={32} color={C.bluePrimary} />
                  <span style={{ fontSize: 11, color: C.textMuted, textAlign: "center" }}>Drag & drop or<br /><span style={{ color: C.bluePrimary }}>browse</span> meter photo</span>
                </>
              )}
            </div>
            {/* AI Result */}
            {uploaded && (
              <div style={{ background: C.blueLight, borderRadius: 8, padding: "12px 14px", marginBottom: 14 }}>
                <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 4 }}>AI Extracted Reading</div>
                <div style={{ fontSize: 20, fontWeight: 500, color: C.bluePrimary }}>{extractedReading}</div>
                <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>Confidence: <span style={{ color: C.greenText, fontWeight: 500 }}>{confidence}</span></div>
              </div>
            )}
            <Btn 
              onClick={handleSubmit}
              disabled={!uploaded}
              style={{ width: "100%", padding: "9px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: uploaded ? 1 : 0.5, cursor: uploaded ? "pointer" : "not-allowed" }}
            >
              <Upload size={16} />
              Confirm & Submit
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

export default MeterReadings;
