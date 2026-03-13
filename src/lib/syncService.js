import * as db from './db';

let online = typeof navigator !== 'undefined' ? navigator.onLine : true;

export function isOnline() {
  return online;
}

export function initSyncService(onSync) {
  if (typeof window === 'undefined') return;

  const updateOnline = () => {
    online = navigator.onLine;
    if (online) {
      syncWhenOnline(onSync);
    }
  };

  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', () => { online = false; });
  updateOnline();
}

async function syncWhenOnline(callback) {
  try {
    const patients = await db.getPatients();
    const healthWorkers = await db.getHealthWorkers();
    const lang = await db.getSetting('lang');
    const currentPatient = await db.getSetting('currentPatient');
    const currentHW = await db.getSetting('currentHealthWorker');

    await db.addToSyncQueue('full_sync', {
      patients,
      healthWorkers,
      lang,
      currentPatient,
      currentHealthWorker: currentHW,
      timestamp: Date.now(),
    });

    if (callback) callback({ synced: true });
  } catch (e) {
    console.warn('Sync preparation failed:', e);
    if (callback) callback({ synced: false, error: e });
  }
}
