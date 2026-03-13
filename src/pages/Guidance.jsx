import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Thermometer, Wind, Headphones, Activity, Pill } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { symptomGuidance } from '../data/symptomGuidance';

const symptoms = [
  { id: 'fever', icon: Thermometer },
  { id: 'cough', icon: Wind },
  { id: 'headache', icon: Headphones },
  { id: 'body_pain', icon: Activity },
  { id: 'stomach_pain', icon: Pill },
];

const symptomLabels = {
  fever: 'fever',
  cough: 'cough',
  headache: 'headache',
  body_pain: 'bodyPain',
  stomach_pain: 'stomachPain',
};

export default function Guidance() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selected, setSelected] = useState([]);
  const [advice, setAdvice] = useState(null);

  const toggleSymptom = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
    setAdvice(null);
  };

  const getAdvice = () => {
    if (selected.length === 0) return;
    setAdvice(
      selected.map((id) => symptomGuidance[id]).filter(Boolean)
    );
  };

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>
        <h1 className="page-title">{t('healthcareGuidance')}</h1>
        <p className="page-desc">{t('selectSymptoms')}</p>

        <div className="symptom-chips">
          {symptoms.map((s) => {
            const Icon = s.icon;
            const isSelected = selected.includes(s.id);
            const label = symptomLabels[s.id] ? t(symptomLabels[s.id]) : s.id;
            return (
              <button
                key={s.id}
                className={`symptom-chip ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleSymptom(s.id)}
              >
                <Icon size={20} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <button
          className="btn-primary btn-analyze"
          onClick={getAdvice}
          disabled={selected.length === 0}
        >
          {t('getHealthAdvice')}
        </button>

        {advice && advice.length > 0 && (
          <div className="guidance-results">
            {advice.map((item) => (
              <div key={item.title} className="guidance-advice-card">
                <h3>{item.title}</h3>
                <ul>
                  {item.advice.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="disclaimer">{t('disclaimer')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
