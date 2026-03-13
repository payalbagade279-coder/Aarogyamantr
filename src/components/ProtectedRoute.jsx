import { Navigate, useLocation } from 'react-router-dom';
import { usePatient } from '../context/PatientContext';

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, ready } = usePatient();
  const location = useLocation();

  if (!ready) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/welcome" state={{ from: location }} replace />;
  }

  return children;
}
