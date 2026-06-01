import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { CreditCard, Smartphone, LogOut } from 'lucide-react';

function BillsPayment({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [bills, setBills] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('mtn');
  const [currentBill, setCurrentBill] = useState({ amount: "12,450 FCFA", due: "June 15, 2026" });

  useEffect(() => {
    const storedBills = localStorage.getItem('camflow_bills');
    if (storedBills) {
      setBills(JSON.parse(storedBills));
    } else {
      setBills([
        ["Jun 2026", "ACC-7X9K2", "12,450 FCFA", "June 15, 2026", "Pending"],
        ["May 2026", "ACC-7X9K2", "10,800 FCFA", "May 15, 2026", "Paid"],
        ["Apr 2026", "ACC-7X9K2", "11,200 FCFA", "Apr 15, 2026", "Paid"],
        ["Mar 2026", "ACC-7X9K2", "9,850 FCFA", "Mar 15, 2026", "Paid"],
        ["Feb 2026", "ACC-7X9K2", "13,100 FCFA", "Feb 15, 2026", "Paid"],
      ]);
    }
  }, []);

  // Reload bills when component mounts to ensure latest data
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

  const handlePayment = () => {
    // Update the first pending bill to Paid
    const pendingIndex = bills.findIndex(b => b[4] === "Pending");
    if (pendingIndex !== -1) {
      const updatedBills = [...bills];
      updatedBills[pendingIndex][4] = "Paid";
      setBills(updatedBills);
      setItem('camflow_bills', JSON.stringify(updatedBills));
      alert(`Payment of ${updatedBills[pendingIndex][2]} successfully completed via ${selectedPaymentLabel}`);
    } else {
      alert('No pending bills to pay');
    }
  };

  const handleLogout = () => {
    onLogout && onLogout();
  };

  const paymentMethods = [
    { id: 'mtn', label: 'MTN Mobile Money', icon: Smartphone },
    { id: 'orange', label: 'Orange Money', icon: Smartphone },
    { id: 'card', label: 'Bank Card', icon: CreditCard },
  ];

  const selectedPaymentLabel = paymentMethods.find((method) => method.id === selectedPayment)?.label || 'Selected payment';

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav="Bills & Payment" onNavChange={handleNavChange} onLogoClick={handleLogoClick} />
      <div style={{ padding: "20px 40px" }}>
        <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, display: "flex", overflow: "hidden" }}>
          {/* Left panel */}
          <div style={{ flex: 1, padding: 16, borderRight: `0.5px solid ${C.borderDefault}` }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.textPrimary, marginBottom: 14 }}>Bills & Payment</div>
            {/* Filter button */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.textPrimary }}>Bill History</div>
              <Btn variant="outline" style={{ padding: "6px 12px", fontSize: 11 }}>Filter</Btn>
            </div>
            {/* Table */}
            <div style={{ borderRadius: 8, overflow: "hidden", border: `0.5px solid ${C.borderDefault}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><TableHeader cols={["Period", "Account", "Amount", "Due Date", "Status"]} /></thead>
                <tbody>
                  {bills.map(([period, account, amount, due, status], i) => (
                    <TableRow key={i} even={i % 2 === 1} cells={[period, account, amount, due, <Pill key={`pill-${i}`} status={status} />]} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right panel */}
          <div style={{ width: 240, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.textPrimary, marginBottom: 12 }}>Current Bill</div>
            {/* Current bill amount */}
            <div style={{ background: C.blueLight, borderRadius: 8, padding: "16px 14px", marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 4 }}>Amount Due</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: C.bluePrimary }}>{currentBill.amount}</div>
              <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4 }}>Due: {currentBill.due}</div>
            </div>
            
            {/* Payment methods */}
            <div style={{ fontSize: 12, fontWeight: 500, color: C.textPrimary, marginBottom: 10 }}>Payment Method</div>
            {paymentMethods.map(({ id, label, icon: Icon }) => (
              <div
                key={id}
                onClick={() => setSelectedPayment(id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "12px 14px", borderRadius: 12, marginBottom: 8, cursor: "pointer",
                  background: selectedPayment === id ? C.blueLight : C.white,
                  border: selectedPayment === id ? `1.5px solid ${C.bluePrimary}` : `0.5px solid ${C.borderDefault}`,
                  boxShadow: selectedPayment === id ? `0 2px 8px rgba(35, 101, 209, 0.12)` : "none",
                }}
              >
                <Icon size={18} color={selectedPayment === id ? C.bluePrimary : C.textSecondary} />
                <span style={{ fontSize: 12, color: selectedPayment === id ? C.bluePrimary : C.textPrimary }}>{label}</span>
              </div>
            ))}
            <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6, marginBottom: 14 }}>
              Selected: <span style={{ color: C.textPrimary, fontWeight: 600 }}>{selectedPaymentLabel}</span>
            </div>
            {/* Confirm payment button */}
            <Btn 
              onClick={handlePayment}
              style={{ width: "100%", padding: "10px 0", marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
            >
              Confirm Payment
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

export default BillsPayment;
