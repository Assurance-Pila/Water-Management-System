import { useState, useEffect } from 'react';
import { setItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import Pill from '../components/Pill';
import Btn from '../components/Btn';
import { Smartphone, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';

function PayBill({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [activeNav, setActiveNav] = useState("Bills & Payment");
  const [bills, setBills] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    mtn: { phone: '', pin: '' },
    orange: { phone: '', pin: '' },
    card: { cardNumber: '', expiry: '', cvv: '', name: '' },
  });
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const storedBills = localStorage.getItem('camflow_bills');
    if (storedBills) {
      setBills(JSON.parse(storedBills));
    }

    const storedPaymentInfo = localStorage.getItem('camflow_payment_info');
    if (storedPaymentInfo) {
      try {
        const parsed = JSON.parse(storedPaymentInfo);
        if (parsed.method) {
          setSelectedPayment(parsed.method);
        }
        if (parsed.details) {
          setPaymentDetails((prev) => ({
            ...prev,
            [parsed.method]: {
              ...prev[parsed.method],
              ...parsed.details,
            },
          }));
        }
      } catch (e) {
        console.warn('Invalid saved payment info', e);
      }
    }
  }, []);

  useEffect(() => {
    setItem('camflow_selected_payment', selectedPayment);
  }, [selectedPayment]);

  const handlePaymentFieldChange = (method, field, value) => {
    setPaymentDetails((prev) => ({
      ...prev,
      [method]: {
        ...prev[method],
        [field]: value,
      },
    }));
  };

  const validatePaymentDetails = () => {
    if (!selectedPayment) return 'Select a payment method first.';
    const details = paymentDetails[selectedPayment];
    if (selectedPayment === 'card') {
      if (!details.name.trim()) return 'Enter cardholder name.';
      if (!details.cardNumber.trim() || details.cardNumber.replace(/\s/g, '').length < 12) return 'Enter a valid card number.';
      if (!details.expiry.trim()) return 'Enter card expiry date.';
      if (!details.cvv.trim() || details.cvv.length < 3) return 'Enter a valid CVV.';
    } else {
      if (!details.phone.trim() || details.phone.replace(/\D/g, '').length < 8) return 'Enter a valid phone number.';
      if (!details.pin.trim() || details.pin.length < 4) return 'Enter your payment PIN.';
    }
    return '';
  };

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

  const handlePayment = () => {
    const validationError = validatePaymentDetails();
    if (validationError) {
      setErrorMessage(validationError);
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    const details = paymentDetails[selectedPayment];
    setItem('camflow_payment_info', JSON.stringify({
      method: selectedPayment,
      details,
      timestamp: new Date().toISOString(),
    }));

    const pendingIndex = bills.findIndex(b => b[4] === "Pending");
    if (pendingIndex !== -1) {
      const updatedBills = [...bills];
      updatedBills[pendingIndex][4] = "Paid";
      setBills(updatedBills);
      setItem('camflow_bills', JSON.stringify(updatedBills));
      setPaymentSuccess(true);
      setTimeout(() => setPaymentSuccess(false), 3000);
    } else {
      setErrorMessage('No pending bills to pay');
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  const paymentMethods = [
    { id: 'mtn', label: 'MTN Mobile Money', icon: Smartphone },
    { id: 'orange', label: 'Orange Money', icon: Smartphone },
    { id: 'card', label: 'Bank Card', icon: CreditCard },
  ];

  const selectedPaymentLabel = paymentMethods.find((method) => method.id === selectedPayment)?.label || 'Payment';
  const pendingBill = bills.find(b => b[4] === "Pending");

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: C.pageBg, minHeight: "100vh" }}>
      <Topbar navItems={navItems} activeNav={activeNav} onNavChange={handleNavChange} onLogoClick={handleLogoClick} />

      {/* Content */}
      <div style={{ padding: "20px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 500, color: C.textPrimary, margin: 0 }}>Pay Current Bill</h1>
          <Btn variant="outline" onClick={handleLogout} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            Logout
          </Btn>
        </div>

        {paymentSuccess && (
          <div style={{ background: C.greenBg, border: `1px solid ${C.greenText}`, borderRadius: 8, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <CheckCircle size={24} color={C.greenText} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.greenText }}>Payment Successful!</div>
              <div style={{ fontSize: 12, color: C.greenText }}>Your bill has been paid using {selectedPaymentLabel}.</div>
            </div>
          </div>
        )}

        {errorMessage && (
          <div style={{ background: C.redBg, border: `1px solid ${C.redText}`, borderRadius: 8, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <AlertCircle size={24} color={C.redText} />
            <div style={{ fontSize: 14, fontWeight: 500, color: C.redText }}>{errorMessage}</div>
          </div>
        )}

        {pendingBill ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {/* Bill Details */}
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 24 }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 20 }}>Bill Details</div>
              
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Billing Period</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary }}>{pendingBill[0]}</div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Account Number</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary }}>{pendingBill[1]}</div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Amount Due</div>
                <div style={{ fontSize: 28, fontWeight: 600, color: C.bluePrimary }}>{pendingBill[2]}</div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Due Date</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary }}>{pendingBill[3]}</div>
              </div>

              <div>
                <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>Status</div>
                <Pill status={pendingBill[4]} />
              </div>
            </div>

            {/* Payment Method */}
            <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 24 }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 20 }}>Payment Method</div>
              
              <div style={{ marginBottom: 12, fontSize: 13, fontWeight: 600, color: C.textPrimary }}>Choose a payment method</div>
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    setSelectedPayment(method.id);
                    setShowPaymentDetails(true);
                    try { setItem('camflow_selected_payment', method.id); } catch(e) {}
                    if (onNavigate) onNavigate('payment-details');
                  }}
                  style={{
                    width: '100%',
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 16px",
                    borderRadius: 8,
                    border: selectedPayment === method.id ? `2px solid ${C.bluePrimary}` : `0.5px solid ${C.borderDefault}`,
                    background: selectedPayment === method.id ? C.blueLight : C.white,
                    marginBottom: 12,
                    cursor: "pointer",
                    textAlign: 'left',
                    color: 'inherit',
                  }}
                >
                  <method.icon size={20} color={selectedPayment === method.id ? C.bluePrimary : C.textSecondary} />
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.textPrimary }}>{method.label}</div>
                  {selectedPayment === method.id && (
                    <CheckCircle size={18} color={C.bluePrimary} style={{ marginLeft: "auto" }} />
                  )}
                </button>
              ))}

              <div style={{ marginBottom: 16, padding: "16px", borderRadius: 8, background: C.pageBg, color: C.textSecondary, fontSize: 12 }}>
                {selectedPayment === '' && 'Select a method to enter payment details below.'}
                {selectedPayment === 'mtn' && 'Enter your MTN phone number and PIN to simulate a mobile money payment.'}
                {selectedPayment === 'orange' && 'Enter your Orange Money number and PIN to simulate a mobile money payment.'}
                {selectedPayment === 'card' && 'Enter your bank card details so payment can be recorded locally.'}
              </div>

              {showPaymentDetails && (
                <div style={{ marginBottom: 12 }}>
                  <Btn variant="outline" onClick={() => { setShowPaymentDetails(false); setSelectedPayment(''); }}>Change method</Btn>
                </div>
              )}

              {!selectedPayment ? (
                <div style={{ padding: '18px', borderRadius: 8, background: C.pageBg, color: C.textSecondary, fontSize: 13 }}>
                  Choose a payment method first to fill in the details.
                </div>
              ) : selectedPayment !== 'card' ? (
                <>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Phone Number</div>
                    <input
                      value={paymentDetails[selectedPayment].phone}
                      onChange={(e) => handlePaymentFieldChange(selectedPayment, 'phone', e.target.value)}
                      placeholder="07XX XXX XXX"
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                    />
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Payment PIN</div>
                    <input
                      type="password"
                      value={paymentDetails[selectedPayment].pin}
                      onChange={(e) => handlePaymentFieldChange(selectedPayment, 'pin', e.target.value)}
                      placeholder="••••"
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Cardholder Name</div>
                    <input
                      value={paymentDetails.card.name}
                      onChange={(e) => handlePaymentFieldChange('card', 'name', e.target.value)}
                      placeholder="John Doe"
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Card Number</div>
                      <input
                        value={paymentDetails.card.cardNumber}
                        onChange={(e) => handlePaymentFieldChange('card', 'cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                      />
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Expiry</div>
                      <input
                        value={paymentDetails.card.expiry}
                        onChange={(e) => handlePaymentFieldChange('card', 'expiry', e.target.value)}
                        placeholder="MM/YY"
                        style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>CVV</div>
                    <input
                      type="password"
                      value={paymentDetails.card.cvv}
                      onChange={(e) => handlePaymentFieldChange('card', 'cvv', e.target.value)}
                      placeholder="123"
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.borderDefault}`, fontSize: 13 }}
                    />
                  </div>
                </>
              )}

              <Btn
                onClick={handlePayment}
                style={{ width: "100%", padding: "12px", marginTop: 8 }}
              >
                Pay {pendingBill[2]}
              </Btn>

              <div style={{ fontSize: 11, color: C.textMuted, textAlign: "center", marginTop: 16 }}>
                By clicking Pay, you agree to the terms and conditions
              </div>
            </div>
          </div>
        ) : (
          <div style={{ background: C.white, borderRadius: 8, border: `0.5px solid ${C.borderDefault}`, padding: 40, textAlign: "center" }}>
            <AlertCircle size={48} color={C.textMuted} style={{ marginBottom: 16 }} />
            <div style={{ fontSize: 16, fontWeight: 500, color: C.textPrimary, marginBottom: 8 }}>No Pending Bills</div>
            <div style={{ fontSize: 13, color: C.textSecondary }}>You have no pending bills to pay. All your bills are up to date!</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PayBill;
