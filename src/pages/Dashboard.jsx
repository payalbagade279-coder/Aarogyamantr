import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  Stethoscope,
  BookOpen,
  FileText,
  MapPin,
  Bell,
  BarChart3,
  Leaf,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const getFeatures = (t) => [
  { id: 'symptom', title: t('symptomChecker'), icon: Stethoscope, path: '/symptom-checker', color: '#0d9488' },
  { id: 'guidance', title: t('healthcareGuidance'), icon: BookOpen, path: '/guidance', color: '#2563eb' },
  { id: 'reports', title: t('patientReports'), icon: FileText, path: '/reports', color: '#dc2626' },
  { id: 'map', title: t('nearbyHospitals'), icon: MapPin, path: '/map', color: '#ea580c' },
  { id: 'camps', title: t('healthCampNotifications'), icon: Bell, path: '/health-camps', color: '#16a34a' },
  { id: 'monthly', title: t('monthlyHealthReports'), icon: BarChart3, path: '/monthly-report', color: '#0891b2' },
  { id: 'ayurvedic', title: t('ayurvedicRemediesTitle'), icon: Leaf, path: '/ayurvedic', color: '#65a30d' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const features = getFeatures(t);

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>{t('yourDashboard')}</h1>
          <p>{t('chooseService')}</p>
        </div>

        <div className="dashboard-grid">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className="dashboard-card"
                onClick={() => navigate(item.path)}
                style={{ '--card-color': item.color }}
              >
                <div className="card-icon">
                  <Icon size={32} />
                </div>
                <span className="card-title">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
