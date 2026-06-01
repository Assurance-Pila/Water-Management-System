import { useState, useEffect } from 'react';
import { setItem, getItem } from '../utils/storage';
import { C } from '../constants/colors';
import Topbar from '../components/Topbar';
import Btn from '../components/Btn';
import { Smartphone, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';

function PaymentDetails({ onNavigate, user, onLogout }) {
  const navItems = ["Dashboard", "Meter Readings", "Bills & Payment", "Complaints"];
  const [selectedPayment, setSelectedPayment] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    mtn: { phone: '', pin: '' },
    orange: { phone: '', pin: '' },
    card: { cardNumber: '', expiry: '', cvv: '', name: '' },
  });
  const [bills, setBills] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const sel = localStorage.getItem('camflow_selected_payment') || '';
    if (sel) setSelectedPayment(sel);
    const stored = localStorage.getItem('camflow_payment_info');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.details && parsed.method) {
          setPaymentDetails((p) => ({ ...p, [parsed.method]: { ...p[parsed.method], ...parsed.details } }));
        }
      } catch (e) {}
    }
    const storedBills = localStorage.getItem('camflow_bills');
    if (storedBills) setBills(JSON.parse(storedBills));
  }, []);

  const pendingBill = bills.find(b => b[4] === 'Pending');

  const handlePaymentFieldChange = (method, field, value) => {
    setPaymentDetails((prev) => ({ ...prev, [method]: { ...prev[method], [field]: value } }));
  };

  const validate = () => {
    if (!selectedPayment) return 'Select a payment method.';
    const details = paymentDetails[selectedPayment];
    if (selectedPayment === 'card') {
      if (!details.name.trim()) return 'Enter cardholder name.';
      if (!details.cardNumber.trim()) return 'Enter card number.';
    } else {
      if (!details.phone.trim()) return 'Enter phone number.';
      if (!details.pin.trim()) return 'Enter PIN.';
    }
    return '';
  };

  const handleConfirm = () => {
    const v = validate();
    if (v) { setErrorMessage(v); setTimeout(() => setErrorMessage(''), 3000); return; }

    const details = paymentDetails[selectedPayment];
    setItem('camflow_payment_info', JSON.stringify({ method: selectedPayment, details, timestamp: new Date().toISOString() }));

    if (pendingBill) {
      const updated = [...bills];
      const idx = bills.findIndex(b => b[4] === 'Pending');
      updated[idx][4] = 'Paid';
      setItem('camflow_bills', JSON.stringify(updated));
    }

    // go back to Bills & Payment with a success state saved
    setItem('camflow_last_payment', JSON.stringify({ method: selectedPayment, amount: pendingBill ? pendingBill[2] : null, timestamp: new Date().toISOString() }));
    if (onNavigate) onNavigate('bills-payment');
  };

  const handleCancel = () => {
    if (onNavigate) onNavigate('pay-bill');
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: C.pageBg, minHeight: '100vh' }}>
      <Topbar navItems={navItems} activeNav="Bills & Payment" onNavChange={(n) => { if (n === 'Bills & Payment' && onNavigate) onNavigate('bills-payment'); if (n === 'Dashboard' && onNavigate) onNavigate('dashboard'); }} />
      <div style={{ padding: 24 }}>
        <div style={{ maxWidth: 720, margin: '0 auto', background: C.white, borderRadius: 8, padding: 24, border: `0.5px solid ${C.borderDefault}` }}>
          <h2 style={{ marginTop: 0, marginBottom: 12, color: C.textPrimary }}>Payment Details</h2>
          {!selectedPayment && (
            <div style={{ marginBottom: 16, color: C.textSecondary }}>No method selected. Go back and choose a payment method.</div>
          )}
          {selectedPayment && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{selectedPayment.toUpperCase()} — Enter details</div>
              {selectedPayment !== 'card' ? (
                <>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Phone Number</div>
                    <input value={paymentDetails[selectedPayment].phone} onChange={(e) => handlePaymentFieldChange(selectedPayment, 'phone', e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>PIN</div>
                    <input type="password" value={paymentDetails[selectedPayment].pin} onChange={(e) => handlePaymentFieldChange(selectedPayment, 'pin', e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 6 }}>Cardholder Name</div>
                    <input value={paymentDetails.card.name} onChange={(e) => handlePaymentFieldChange('card', 'name', e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                    <input value={paymentDetails.card.cardNumber} onChange={(e) => handlePaymentFieldChange('card', 'cardNumber', e.target.value)} placeholder='Card number' style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                    <input value={paymentDetails.card.expiry} onChange={(e) => handlePaymentFieldChange('card', 'expiry', e.target.value)} placeholder='MM/YY' style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <input type='password' value={paymentDetails.card.cvv} onChange={(e) => handlePaymentFieldChange('card', 'cvv', e.target.value)} placeholder='CVV' style={{ width: '120px', padding: 10, borderRadius: 8, border: `1px solid ${C.borderDefault}` }} />
                  </div>
                </>
              )}

              {errorMessage && (
                <div style={{ color: C.redText, marginBottom: 12 }}>{errorMessage}</div>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <Btn onClick={handleConfirm}>Confirm Payment</Btn>
                <Btn variant='outline' onClick={handleCancel}>Cancel</Btn>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentDetails;
