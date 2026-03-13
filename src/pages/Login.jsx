import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatient } from '../context/PatientContext';
import { useLanguage } from '../context/LanguageContext';
import { Smartphone } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { loginPatient } = usePatient();
  const { t } = useLanguage();
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (loginPatient(mobile)) {
      navigate('/dashboard');
    } else {
      setError(t('invalidMobile'));
    }
  };

  return (
    <div className="page register-page">
      <div className="register-container">
        <h1 className="register-title">{t('loginTitle')}</h1>
        <p className="register-subtitle">{t('enterMobile')}</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <Smartphone size={20} className="input-icon" />
            <input
              type="tel"
              name="mobile"
              placeholder={t('mobileNumber')}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn-primary btn-submit">
            {t('loginBtn')}
          </button>
        </form>

        <p className="login-register-link">
          New user? <button type="button" onClick={() => navigate('/register')}>{t('register')}</button>
        </p>
      </div>
    </div>
  );
}
