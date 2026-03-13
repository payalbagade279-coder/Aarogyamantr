import { Navigate, useLocation } from 'react-router-dom';
import { useHealthWorker } from '../context/HealthWorkerContext';

export default function HealthWorkerProtectedRoute({ children }) {
  const { isLoggedIn, ready } = useHealthWorker();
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
    return <Navigate to="/hw-welcome" state={{ from: location }} replace />;
  }

  return children;
}
