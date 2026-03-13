import { useNavigate } from 'react-router-dom';
import { Globe, LogOut } from 'lucide-react';
import { usePatient } from '../context/PatientContext';
import { useHealthWorker } from '../context/HealthWorkerContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ variant = 'patient' }) {
  const navigate = useNavigate();
  const { isLoggedIn: patientLoggedIn, logout: patientLogout } = usePatient();
  const { isLoggedIn: hwLoggedIn, logout: hwLogout } = useHealthWorker();
  const { t } = useLanguage();

  const isLoggedIn = variant === 'healthworker' ? hwLoggedIn : patientLoggedIn;

  const handleLogout = () => {
    if (variant === 'healthworker') {
      hwLogout();
      navigate('/language');
    } else {
      patientLogout();
      navigate('/language');
    }
  };

  const dashboardPath = variant === 'healthworker' ? '/hw-dashboard' : '/dashboard';

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => navigate(dashboardPath)}>
        <span className="nav-logo-icon">🩺</span>
        <span>{t('appName')}</span>
      </div>
      <div className="nav-actions">
        <button className="nav-btn" onClick={() => navigate('/language')} title={t('changeLanguage')}>
          <Globe size={22} />
        </button>
        {isLoggedIn && (
          <button className="nav-btn logout-btn" onClick={handleLogout} title={t('logout')}>
            <LogOut size={22} />
          </button>
        )}
      </div>
    </nav>
  );
}
