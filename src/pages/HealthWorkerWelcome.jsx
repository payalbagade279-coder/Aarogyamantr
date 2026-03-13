import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function HealthWorkerWelcome() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const features = [
    { icon: '👥', text: t('hwViewPatients') },
    { icon: '💉', text: t('hwVaccinationNeeds') },
    { icon: '📍', text: t('hwAreaCoverage') },
  ];

  return (
    <div className="page welcome-page">
      <div className="welcome-container">
        <div className="welcome-illustration">
          <div className="health-icon">🩺</div>
          <div className="pulse-ring"></div>
        </div>

        <h1 className="welcome-title">{t('hwWelcomeTitle')}</h1>
        <p className="welcome-desc">{t('hwWelcomeDesc')}</p>

        <div className="welcome-features">
          {features.map((f, i) => (
            <div key={i} className="welcome-feature">
              <span className="feature-icon">{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>

        <div className="welcome-buttons">
          <button className="btn-primary" onClick={() => navigate('/hw-register')}>
            {t('newUser')} — {t('register')}
          </button>
          <button className="btn-secondary" onClick={() => navigate('/hw-login')}>
            {t('returningUser')} — {t('login')}
          </button>
        </div>
      </div>
    </div>
  );
}
