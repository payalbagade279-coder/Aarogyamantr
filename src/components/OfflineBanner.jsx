import { useState, useEffect } from 'react';

export default function OfflineBanner() {
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handler = () => setOnline(navigator.onLine);
    window.addEventListener('online', handler);
    window.addEventListener('offline', handler);
    return () => {
      window.removeEventListener('online', handler);
      window.removeEventListener('offline', handler);
    };
  }, []);

  if (online) return null;

  return (
    <div className="offline-banner" role="status">
      <span className="offline-dot" />
      You are offline. Data is saved locally and will sync when connection is restored.
    </div>
  );
}
