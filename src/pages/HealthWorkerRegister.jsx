import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Smartphone, MapPin, Briefcase } from 'lucide-react';
import { useHealthWorker } from '../context/HealthWorkerContext';
import { useLanguage } from '../context/LanguageContext';

export default function HealthWorkerRegister() {
  const navigate = useNavigate();
  const { registerHealthWorker } = useHealthWorker();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    designation: '',
    area: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerHealthWorker(form);
    navigate('/hw-dashboard');
  };

  return (
    <div className="page register-page">
      <div className="register-container">
        <h1 className="register-title">{t('hwRegistration')}</h1>
        <p className="register-subtitle">{t('hwCreateProfile')}</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <User size={20} className="input-icon" />
            <input type="text" name="name" placeholder={t('hwName')} value={form.name} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <Smartphone size={20} className="input-icon" />
            <input type="tel" name="mobile" placeholder={t('mobileNumber')} value={form.mobile} onChange={handleChange} pattern="[0-9]{10}" maxLength="10" required />
          </div>

          <div className="input-group">
            <Briefcase size={20} className="input-icon" />
            <input type="text" name="designation" placeholder={t('hwDesignation')} value={form.designation} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <MapPin size={20} className="input-icon" />
            <input type="text" name="area" placeholder={t('hwArea')} value={form.area} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn-primary btn-submit">{t('continue')}</button>
        </form>

        <p className="login-register-link">
          Already registered? <button type="button" onClick={() => navigate('/hw-login')}>{t('login')}</button>
        </p>
      </div>
    </div>
  );
}
