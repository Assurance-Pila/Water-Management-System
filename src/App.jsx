import { useState, useEffect } from 'react';
import { setItem, removeItem } from './utils/storage';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import LandingPage from './screens/LandingPage';
import SubscriberDashboard from './screens/SubscriberDashboard';
import MeterReadings from './screens/MeterReadings';
import BillsPayment from './screens/BillsPayment';
import Complaints from './screens/Complaints';
import PayBill from './screens/PayBill';
import PaymentDetails from './screens/PaymentDetails';
import ReportFault from './screens/ReportFault';
import AdminDashboard from './screens/AdminDashboard';
import AdminMeterValidation from './screens/AdminMeterValidation';
import TechnicianTaskAssignment from './screens/TechnicianTaskAssignment';
import FaultManagement from './screens/FaultManagement';
import AuditLog from './screens/AuditLog';
import FieldAgentDashboard from './screens/FieldAgentDashboard';
import Login from './screens/Login';
import Register from './screens/Register';
import About from './screens/About';
import Services from './screens/Services';
import Tariffs from './screens/Tariffs';
import News from './screens/News';
import Contact from './screens/Contact';

function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('camflow_user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const screenToPath = (screen) => {
    switch (screen) {
      case 'landing': return '/';
      case 'dashboard': return '/dashboard';
      case 'admin-dashboard': return '/admin';
      case 'technician-dashboard': return '/technician';
      case 'staff-dashboard': return '/staff';
      case 'meter-readings': return '/meter-readings';
      case 'bills-payment': return '/bills';
      case 'pay-bill': return '/pay';
      case 'payment-details': return '/payment-details';
      case 'report-fault': return '/report-fault';
      case 'complaints': return '/complaints';
      case 'admin-meter-validation': return '/admin-meter-validation';
      case 'technician-task-assignment': return '/technician-task-assignment';
      case 'fault-management': return '/fault-management';
      case 'audit-log': return '/audit-log';
      case 'login': return '/login';
      case 'register': return '/register';
      case 'about': return '/about';
      case 'services': return '/services';
      case 'tariffs': return '/tariffs';
      case 'news': return '/news';
      case 'contact': return '/contact';
      default: return '/';
    }
  };

  const handleNavigate = (screen) => {
    const path = screenToPath(screen);
    navigate(path);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setItem('camflow_user', JSON.stringify(userData));
    switch (userData.role) {
      case 'admin': navigate('/admin'); break;
      case 'technician': navigate('/technician'); break;
      case 'staff': navigate('/staff'); break;
      case 'subscriber':
      default: navigate('/dashboard'); break;
    }
  };

  const handleLogout = () => {
    setUser(null);
    removeItem('camflow_user');
    navigate('/');
  };

  return (
    <Routes>
      <Route path='/' element={<LandingPage onNavigate={handleNavigate} user={user} />} />
      <Route path='/dashboard' element={user ? <SubscriberDashboard onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/admin' element={user ? <AdminDashboard onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/technician' element={user ? <FieldAgentDashboard onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/staff' element={user ? <AdminDashboard onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/meter-readings' element={user ? <MeterReadings onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/bills' element={user ? <BillsPayment onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/pay' element={user ? <PayBill onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/payment-details' element={user ? <PaymentDetails onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/report-fault' element={user ? <ReportFault onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/complaints' element={user ? <Complaints onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/admin-meter-validation' element={user ? <AdminMeterValidation onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/technician-task-assignment' element={user ? <TechnicianTaskAssignment onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/fault-management' element={user ? <FaultManagement onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/audit-log' element={user ? <AuditLog onNavigate={handleNavigate} user={user} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='/login' element={<Login onNavigate={handleNavigate} onLogin={handleLogin} />} />
      <Route path='/register' element={<Register onNavigate={handleNavigate} onLogin={handleLogin} />} />
      <Route path='/about' element={<About onNavigate={handleNavigate} user={user} />} />
      <Route path='/services' element={<Services onNavigate={handleNavigate} user={user} />} />
      <Route path='/tariffs' element={<Tariffs onNavigate={handleNavigate} user={user} />} />
      <Route path='/news' element={<News onNavigate={handleNavigate} user={user} />} />
      <Route path='/contact' element={<Contact onNavigate={handleNavigate} user={user} />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  );
}

export default App;
