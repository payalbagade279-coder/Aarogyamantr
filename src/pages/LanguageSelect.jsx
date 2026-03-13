import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const languages = [
  { id: 'en', name: 'English', flag: '🇬🇧' },
  { id: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { id: 'mr', name: 'मराठी', flag: '🇮🇳' },
];

export default function LanguageSelect() {
  const navigate = useNavigate();
  const { setLang, t } = useLanguage();

  const handleSelect = (langId) => {
    setLang(langId);
    navigate('/user-type');
  };

  return (
    <div className="page language-page">
      <div className="lang-container">
        <div className="logo-section">
          <div className="logo-icon">🩺</div>
          <h1 className="app-logo">{t('appName')}</h1>
          <p className="tagline">{t('tagline')}</p>
        </div>

        <h2 className="lang-title">{t('chooseLanguage')}</h2>
        <p className="lang-subtitle">{t('chooseLanguageSub')}</p>

        <div className="lang-cards">
          {languages.map((lang) => (
            <button
              key={lang.id}
              className="lang-card"
              onClick={() => handleSelect(lang.id)}
            >
              <span className="lang-flag">{lang.flag}</span>
              <span className="lang-name">{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
