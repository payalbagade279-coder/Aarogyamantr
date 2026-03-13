import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { User, Stethoscope } from 'lucide-react';

export default function UserTypeSelect() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page welcome-page">
      <div className="welcome-container">
        <h1 className="welcome-title">{t('whoAreYou')}</h1>
        <p className="welcome-desc">{t('selectUserType')}</p>

        <div className="user-type-cards">
          <button className="user-type-card" onClick={() => navigate('/welcome')}>
            <div className="user-type-icon">
              <User size={48} />
            </div>
            <h3>{t('iAmPatient')}</h3>
            <p>{t('patientDesc')}</p>
          </button>

          <button className="user-type-card" onClick={() => navigate('/hw-welcome')}>
            <div className="user-type-icon hw-icon">
              <Stethoscope size={48} />
            </div>
            <h3>{t('iAmHealthWorker')}</h3>
            <p>{t('healthWorkerDesc')}</p>
          </button>
        </div>
      </div>
    </div>
  );
}
