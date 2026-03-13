import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const remedies = [
  { id: 'fever', titleKey: 'fever', icon: '🌡️', desc: 'Tulsi (Holy Basil) tea, Giloy juice, and plenty of fluids.', herbs: 'Tulsi, Giloy, Ginger' },
  { id: 'cold', titleKey: 'cold', icon: '🤧', desc: 'Ginger-honey tea, steam inhalation, turmeric milk.', herbs: 'Ginger, Turmeric, Tulsi' },
  { id: 'digestion', titleKey: 'digestion', icon: '🫖', desc: 'Ajwain water, fennel seeds, buttermilk with cumin.', herbs: 'Ajwain, Fennel, Cumin' },
  { id: 'immunity', titleKey: 'immunity', icon: '🛡️', desc: 'Chyawanprash, Amla, Ashwagandha.', herbs: 'Amla, Ashwagandha' },
];

export default function Ayurvedic() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('ayurvedicRemediesTitle')}</h1>
        <p className="page-desc">{t('naturalRemedies')}</p>

        <div className="ayurvedic-cards">
          {remedies.map((r) => (
            <div key={r.id} className="ayurvedic-card">
              <div className="remedy-illustration">{r.icon}</div>
              <div className="remedy-content">
                <h3>{t(r.titleKey)}</h3>
                <p>{r.desc}</p>
                <div className="herb-tags">
                  <Leaf size={16} />
                  <span>{r.herbs}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
