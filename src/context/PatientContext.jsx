import { createContext, useContext, useState, useEffect } from 'react';
import * as db from '../lib/db';

const PatientContext = createContext();

async function migrateFromLocalStorage() {
  try {
    const local = localStorage.getItem('aarogyamantra_patients');
    if (local) {
      const data = JSON.parse(local);
      await db.setPatients(data);
      localStorage.removeItem('aarogyamantra_patients');
    }
    const cur = localStorage.getItem('aarogyamantra_currentPatient');
    if (cur) {
      await db.setSetting('currentPatient', cur);
      localStorage.removeItem('aarogyamantra_currentPatient');
    }
  } catch (e) {
    console.warn('Migration failed:', e);
  }
}

export function PatientProvider({ children }) {
  const [patients, setPatients] = useState({});
  const [currentPatient, setCurrentPatientState] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await migrateFromLocalStorage();
        const [all, cur] = await Promise.all([db.getPatients(), db.getSetting('currentPatient')]);
        setPatients(all || {});
        setCurrentPatientState(cur || null);
      } catch (e) {
        console.warn('Load failed:', e);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    db.setPatients(patients).catch(console.warn);
  }, [patients, ready]);

  const setCurrentPatient = (mobile) => {
    setCurrentPatientState(mobile);
    db.setSetting('currentPatient', mobile).catch(console.warn);
  };

  const registerPatient = (patientData) => {
    const mobile = patientData.mobile;
    setPatients((prev) => ({ ...prev, [mobile]: patientData }));
    setCurrentPatient(mobile);
  };

  const loginPatient = (mobile) => {
    if (patients[mobile]) {
      setCurrentPatient(mobile);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentPatient(null);

  const getPatient = () => {
    const mobile = currentPatient;
    if (!mobile) return null;
    return patients[mobile] || null;
  };

  return (
    <PatientContext.Provider
      value={{
        patients,
        currentPatient,
        getPatient,
        registerPatient,
        loginPatient,
        logout,
        isLoggedIn: Boolean(currentPatient),
        setCurrentPatient,
        ready,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
}

export function usePatient() {
  const context = useContext(PatientContext);
  if (!context) throw new Error('usePatient must be used within PatientProvider');
  return context;
}
