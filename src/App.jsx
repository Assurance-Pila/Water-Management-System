import { useState, useEffect } from 'react';
import LandingPage from './screens/LandingPage';
import SubscriberDashboard from './screens/SubscriberDashboard';
import MeterReadings from './screens/MeterReadings';
import Login from './screens/Login';
import Register from './screens/Register';
import About from './screens/About';
import Services from './screens/Services';
import Tariffs from './screens/Tariffs';
import News from './screens/News';
import Contact from './screens/Contact';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('camflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('camflow_user', JSON.stringify(userData));
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('camflow_user');
    setCurrentScreen('landing');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentScreen} user={user} />;
      case 'dashboard':
        return user ? <SubscriberDashboard onNavigate={setCurrentScreen} user={user} onLogout={handleLogout} /> : <Login onNavigate={setCurrentScreen} onLogin={handleLogin} />;
      case 'meter-readings':
        return user ? <MeterReadings onNavigate={setCurrentScreen} user={user} onLogout={handleLogout} /> : <Login onNavigate={setCurrentScreen} onLogin={handleLogin} />;
      case 'login':
        return <Login onNavigate={setCurrentScreen} onLogin={handleLogin} />;
      case 'register':
        return <Register onNavigate={setCurrentScreen} onLogin={handleLogin} />;
      case 'about':
        return <About onNavigate={setCurrentScreen} user={user} />;
      case 'services':
        return <Services onNavigate={setCurrentScreen} user={user} />;
      case 'tariffs':
        return <Tariffs onNavigate={setCurrentScreen} user={user} />;
      case 'news':
        return <News onNavigate={setCurrentScreen} user={user} />;
      case 'contact':
        return <Contact onNavigate={setCurrentScreen} user={user} />;
      default:
        return <LandingPage onNavigate={setCurrentScreen} user={user} />;
    }
  };

  return renderScreen();
}

export default App;
