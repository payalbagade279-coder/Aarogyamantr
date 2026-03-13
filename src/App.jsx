import { Routes, Route, Navigate } from 'react-router-dom';
import LanguageSelect from './pages/LanguageSelect';
import UserTypeSelect from './pages/UserTypeSelect';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import HealthWorkerWelcome from './pages/HealthWorkerWelcome';
import HealthWorkerRegister from './pages/HealthWorkerRegister';
import HealthWorkerLogin from './pages/HealthWorkerLogin';
import HealthWorkerDashboard from './pages/HealthWorkerDashboard';
import HealthWorkerProtectedRoute from './components/HealthWorkerProtectedRoute';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import OfflineBanner from './components/OfflineBanner';
import SymptomChecker from './pages/SymptomChecker';
import MapPage from './pages/MapPage';
import ReportAnalyzer from './pages/ReportAnalyzer';
import HealthCamps from './pages/HealthCamps';
import MonthlyReport from './pages/MonthlyReport';
import Ayurvedic from './pages/Ayurvedic';
import Guidance from './pages/Guidance';
import Reports from './pages/Reports';
import './App.css';

function App() {
  return (
    <>
      <OfflineBanner />
      <Routes>
      <Route path="/" element={<Navigate to="/language" replace />} />
      <Route path="/language" element={<LanguageSelect />} />
      <Route path="/user-type" element={<UserTypeSelect />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/hw-welcome" element={<HealthWorkerWelcome />} />
      <Route path="/hw-register" element={<HealthWorkerRegister />} />
      <Route path="/hw-login" element={<HealthWorkerLogin />} />
      <Route path="/hw-dashboard" element={<HealthWorkerProtectedRoute><HealthWorkerDashboard /></HealthWorkerProtectedRoute>} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/symptom-checker" element={<ProtectedRoute><SymptomChecker /></ProtectedRoute>} />
      <Route path="/guidance" element={<ProtectedRoute><Guidance /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/report-analyzer" element={<ProtectedRoute><ReportAnalyzer /></ProtectedRoute>} />
      <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
      <Route path="/health-camps" element={<ProtectedRoute><HealthCamps /></ProtectedRoute>} />
      <Route path="/monthly-report" element={<ProtectedRoute><MonthlyReport /></ProtectedRoute>} />
      <Route path="/ayurvedic" element={<ProtectedRoute><Ayurvedic /></ProtectedRoute>} />
    </Routes>
    </>
  );
}

export default App;
