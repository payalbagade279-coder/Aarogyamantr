import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Welcome() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const features = [
    { icon: '🩺', text: t('checkSymptoms') },
    { icon: '📋', text: t('viewGuidance') },
    { icon: '🌿', text: t('ayurvedicRemedies') },
    { icon: '📄', text: t('viewReports') },
    { icon: '🏕️', text: t('healthCamps') },
  ];

  return (
    <div className="page welcome-page">
      <div className="welcome-container">
        <div className="welcome-illustration">
          <div className="health-icon">❤️</div>
          <div className="pulse-ring"></div>
        </div>

        <h1 className="welcome-title">{t('welcomeTitle')}</h1>
        <p className="welcome-desc">{t('welcomeDesc')}</p>

        <div className="welcome-features">
          {features.map((f, i) => (
            <div key={i} className="welcome-feature">
              <span className="feature-icon">{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>

        <div className="welcome-buttons">
          <button className="btn-primary btn-register" onClick={() => navigate('/register')}>
            {t('newUser')} — {t('register')}
          </button>
          <button className="btn-secondary btn-login" onClick={() => navigate('/login')}>
            {t('returningUser')} — {t('login')}
          </button>
        </div>
      </div>
    </div>
  );
}
