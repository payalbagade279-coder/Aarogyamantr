import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Activity, Heart, Droplet, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const indicators = [
  { labelKey: 'Blood Pressure', value: '120/80', status: 'Normal', icon: Heart, color: '#22c55e' },
  { labelKey: 'Blood Sugar', value: '95 mg/dL', status: 'Normal', icon: Droplet, color: '#3b82f6' },
  { labelKey: 'Steps (Avg)', value: '4,200', status: 'Good', icon: Activity, color: '#8b5cf6' },
];

export default function MonthlyReport() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const reminders = [
    { text: 'Next BP check due in 7 days', date: 'Mar 20' },
    { text: 'Annual health checkup', date: 'Apr 15' },
  ];

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('monthlyReport')}</h1>
        <p className="page-desc">{t('healthAtGlance')}</p>

        <div className="health-summary">
          <div className="summary-header">
            <Calendar size={24} />
            <span>March 2025 Summary</span>
          </div>
        </div>

        <div className="health-indicators">
          {indicators.map((ind) => {
            const Icon = ind.icon;
            return (
              <div key={ind.labelKey} className="indicator-card" style={{ '--ind-color': ind.color }}>
                <div className="indicator-icon">
                  <Icon size={28} />
                </div>
                <div className="indicator-content">
                  <span className="indicator-label">{ind.labelKey}</span>
                  <span className="indicator-value">{ind.value}</span>
                  <span className="indicator-status">{ind.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="chart-placeholder">
          <div className="chart-bars">
            {[65, 80, 45, 90, 70, 85].map((h, i) => (
              <div key={i} className="chart-bar" style={{ height: `${h}%` }}></div>
            ))}
          </div>
          <p>Weekly health score trend</p>
        </div>

        <div className="reminders-section">
          <h3>Checkup Reminders</h3>
          {reminders.map((r, i) => (
            <div key={i} className="reminder-card">
              <Calendar size={20} />
              <div>
                <p>{r.text}</p>
                <span>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
