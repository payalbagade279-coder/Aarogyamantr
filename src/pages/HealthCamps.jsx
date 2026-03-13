import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const camps = [
  { id: 1, name: 'Free Eye Check-up Camp', date: 'Mar 20, 2025', location: 'Village Panchayat Hall', time: '9 AM - 2 PM' },
  { id: 2, name: 'Diabetes Screening Camp', date: 'Mar 25, 2025', location: 'Primary Health Centre', time: '8 AM - 12 PM' },
  { id: 3, name: 'General Health Camp', date: 'Mar 28, 2025', location: 'Community Hall', time: '10 AM - 4 PM' },
  { id: 4, name: 'Maternal Health Awareness', date: 'Apr 2, 2025', location: 'Rural Hospital', time: '9 AM - 1 PM' },
];

export default function HealthCamps() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('healthCampNotifications')}</h1>
        <p className="page-desc">{t('upcomingCamps')}</p>

        <div className="camp-cards">
          {camps.map((camp) => (
            <div key={camp.id} className="camp-card">
              <div className="camp-icon">🏕️</div>
              <div className="camp-info">
                <h3>{camp.name}</h3>
                <div className="camp-meta">
                  <span><Calendar size={16} /> {camp.date}</span>
                  <span><MapPin size={16} /> {camp.location}</span>
                </div>
                <p className="camp-time">{camp.time}</p>
              </div>
              <button className="btn-register">{t('registerBtn')}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
