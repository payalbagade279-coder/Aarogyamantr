import { createContext, useContext, useState, useEffect } from 'react';
import * as db from '../lib/db';

const HealthWorkerContext = createContext();

async function migrateFromLocalStorage() {
  try {
    const local = localStorage.getItem('aarogyamantra_healthWorkers');
    if (local) {
      const data = JSON.parse(local);
      await db.setHealthWorkers(data);
      localStorage.removeItem('aarogyamantra_healthWorkers');
    }
    const cur = localStorage.getItem('aarogyamantra_currentHealthWorker');
    if (cur) {
      await db.setSetting('currentHealthWorker', cur);
      localStorage.removeItem('aarogyamantra_currentHealthWorker');
    }
  } catch (e) {
    console.warn('Migration failed:', e);
  }
}

function getVaccinationNeedsFromPatients(patients) {
  const needs = [];
  Object.entries(patients).forEach(([mobile, p]) => {
    const age = parseInt(p.age, 10) || 0;
    const childrenUnder5 = parseInt(p.childrenUnder5, 10) || 0;
    if (age <= 5 || childrenUnder5 > 0) {
      needs.push({
        ...p,
        mobile,
        reason: age <= 5 ? 'Child needs immunization' : `${childrenUnder5} child(ren) under 5 need vaccination`,
      });
    }
  });
  return needs.sort((a, b) => (a.village || '').localeCompare(b.village || ''));
}

export function HealthWorkerProvider({ children }) {
  const [healthWorkers, setHealthWorkers] = useState({});
  const [currentHW, setCurrentHWState] = useState(null);
  const [patients, setPatients] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await migrateFromLocalStorage();
        const [hw, cur, p] = await Promise.all([
          db.getHealthWorkers(),
          db.getSetting('currentHealthWorker'),
          db.getPatients(),
        ]);
        setHealthWorkers(hw || {});
        setCurrentHWState(cur || null);
        setPatients(p || {});
      } catch (e) {
        console.warn('Load failed:', e);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    db.setHealthWorkers(healthWorkers).catch(console.warn);
  }, [healthWorkers, ready]);

  const setCurrentHW = (mobile) => {
    setCurrentHWState(mobile);
    db.setSetting('currentHealthWorker', mobile).catch(console.warn);
  };

  const registerHealthWorker = (data) => {
    const mobile = data.mobile;
    setHealthWorkers((prev) => ({ ...prev, [mobile]: data }));
    setCurrentHW(mobile);
  };

  const loginHealthWorker = (mobile) => {
    if (healthWorkers[mobile]) {
      setCurrentHW(mobile);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentHW(null);

  const getHealthWorker = () => {
    if (!currentHW) return null;
    return healthWorkers[currentHW] || null;
  };

  const refreshPatients = async () => {
    const p = await db.getPatients();
    setPatients(p || {});
    return p || {};
  };

  const getAllPatients = () => patients;
  const getVaccinationNeeds = () => getVaccinationNeedsFromPatients(patients);

  return (
    <HealthWorkerContext.Provider
      value={{
        healthWorkers,
        currentHW,
        getHealthWorker,
        registerHealthWorker,
        loginHealthWorker,
        logout,
        isLoggedIn: Boolean(currentHW),
        getAllPatients,
        getVaccinationNeeds,
        refreshPatients,
        ready,
      }}
    >
      {children}
    </HealthWorkerContext.Provider>
  );
}

export function useHealthWorker() {
  const context = useContext(HealthWorkerContext);
  if (!context) throw new Error('useHealthWorker must be used within HealthWorkerProvider');
  return context;
}
