import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, Smartphone, MapPin, Mic } from 'lucide-react';
import { usePatient } from '../context/PatientContext';
import { useLanguage } from '../context/LanguageContext';

export default function Register() {
  const navigate = useNavigate();
  const { registerPatient } = usePatient();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    mobile: '',
    village: '',
    childrenUnder5: '0',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerPatient(form);
    navigate('/dashboard');
  };

  return (
    <div className="page register-page">
      <div className="register-container">
        <h1 className="register-title">{t('patientRegistration')}</h1>
        <p className="register-subtitle">{t('createProfile')}</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <User size={20} className="input-icon" />
            <input type="text" name="name" placeholder={t('patientName')} value={form.name} onChange={handleChange} required />
            <button type="button" className="voice-btn" title="Voice input">
              <Mic size={18} />
            </button>
          </div>

          <div className="input-group">
            <Calendar size={20} className="input-icon" />
            <input type="number" name="age" placeholder={t('age')} value={form.age} onChange={handleChange} min="1" max="120" required />
            <button type="button" className="voice-btn" title="Voice input">
              <Mic size={18} />
            </button>
          </div>

          <div className="input-group">
            <span className="input-icon">👤</span>
            <select name="gender" value={form.gender} onChange={handleChange} required>
              <option value="">{t('gender')}</option>
              <option value="male">{t('male')}</option>
              <option value="female">{t('female')}</option>
              <option value="other">{t('other')}</option>
            </select>
          </div>

          <div className="input-group">
            <Smartphone size={20} className="input-icon" />
            <input type="tel" name="mobile" placeholder={t('mobileNumber')} value={form.mobile} onChange={handleChange} pattern="[0-9]{10}" maxLength="10" required />
            <button type="button" className="voice-btn" title="Voice input">
              <Mic size={18} />
            </button>
          </div>

          <div className="input-group">
            <MapPin size={20} className="input-icon" />
            <input type="text" name="village" placeholder={t('villageName')} value={form.village} onChange={handleChange} required />
            <button type="button" className="voice-btn" title="Voice input">
              <Mic size={18} />
            </button>
          </div>

          <div className="input-group">
            <span className="input-icon">👶</span>
            <input type="number" name="childrenUnder5" placeholder={t('childrenUnder5')} value={form.childrenUnder5} onChange={handleChange} min="0" max="10" />
          </div>

          <button type="submit" className="btn-primary btn-submit">{t('continue')}</button>
        </form>

        <p className="login-register-link">
          Already registered? <button type="button" onClick={() => navigate('/login')}>{t('login')}</button>
        </p>
      </div>
    </div>
  );
}
