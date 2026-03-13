import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Thermometer, Wind, Headphones, Activity, Pill } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const getSymptoms = (t) => [
  { id: 'fever', name: t('fever'), icon: Thermometer },
  { id: 'cough', name: t('cough'), icon: Wind },
  { id: 'headache', name: t('headache'), icon: Headphones },
  { id: 'body_pain', name: t('bodyPain'), icon: Activity },
  { id: 'stomach_pain', name: t('stomachPain'), icon: Pill },
];

export default function SymptomChecker() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const symptoms = getSymptoms(t);
  const [selected, setSelected] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const toggleSymptom = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleAnalyze = () => {
    if (selected.length === 0) return;
    setAnalyzing(true);
    setTimeout(() => {
      setResult({
        summary: t('analysisSummary'),
        suggestions: [t('suggestion1'), t('suggestion2'), t('suggestion3')],
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('symptomChecker')}</h1>
        <p className="page-desc">{t('selectSymptoms')}</p>

        <div className="symptom-chips">
          {symptoms.map((s) => {
            const Icon = s.icon;
            const isSelected = selected.includes(s.id);
            return (
              <button
                key={s.id}
                className={`symptom-chip ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleSymptom(s.id)}
              >
                <Icon size={20} />
                <span>{s.name}</span>
              </button>
            );
          })}
        </div>

        <button
          className="btn-primary btn-analyze"
          onClick={handleAnalyze}
          disabled={selected.length === 0 || analyzing}
        >
          {analyzing ? t('analyzing') : t('analyzeSymptoms')}
        </button>

        {result && (
          <div className="symptom-result">
            <h3>{t('analysisResult')}</h3>
            <p>{result.summary}</p>
            <ul>
              {result.suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <p className="disclaimer">{t('disclaimer')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
