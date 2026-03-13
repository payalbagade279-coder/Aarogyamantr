import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import { LanguageProvider } from './context/LanguageContext';
import { PatientProvider } from './context/PatientContext';
import { HealthWorkerProvider } from './context/HealthWorkerContext';
import { initSyncService } from './lib/syncService';
import App from './App.jsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

initSyncService(({ synced }) => {
  if (synced) console.log('AarogyaMantr: Data synced when online');
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <PatientProvider>
          <HealthWorkerProvider>
            <App />
          </HealthWorkerProvider>
        </PatientProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
