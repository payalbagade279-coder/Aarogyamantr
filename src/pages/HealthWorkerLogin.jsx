import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone } from 'lucide-react';
import { useHealthWorker } from '../context/HealthWorkerContext';
import { useLanguage } from '../context/LanguageContext';

export default function HealthWorkerLogin() {
  const navigate = useNavigate();
  const { loginHealthWorker } = useHealthWorker();
  const { t } = useLanguage();
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (loginHealthWorker(mobile)) {
      navigate('/hw-dashboard');
    } else {
      setError(t('hwInvalidMobile'));
    }
  };

  return (
    <div className="page register-page">
      <div className="register-container">
        <h1 className="register-title">{t('hwLogin')}</h1>
        <p className="register-subtitle">{t('hwEnterMobile')}</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <Smartphone size={20} className="input-icon" />
            <input
              type="tel"
              placeholder={t('mobileNumber')}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              maxLength="10"
              required
            />
          </div>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn-primary btn-submit">{t('loginBtn')}</button>
        </form>

        <p className="login-register-link">
          New health worker? <button type="button" onClick={() => navigate('/hw-register')}>{t('register')}</button>
        </p>
      </div>
    </div>
  );
}
