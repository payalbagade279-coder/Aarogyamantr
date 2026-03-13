import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Reports() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>
        <h1 className="page-title">{t('patientReports')}</h1>
        <p className="page-desc">{t('uploadReport')}</p>
        <div className="reports-placeholder">
          <FileText size={64} />
          <p>Your reports will appear here</p>
          <button className="btn-primary" onClick={() => navigate('/report-analyzer')}>
            {t('uploadReport')}
          </button>
        </div>
      </div>
    </div>
  );
}
