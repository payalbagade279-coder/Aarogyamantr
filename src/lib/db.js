import { openDB } from 'idb';

const DB_NAME = 'aarogyamantra-db';
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('patients')) {
        db.createObjectStore('patients', { keyPath: 'mobile' });
      }
      if (!db.objectStoreNames.contains('healthWorkers')) {
        db.createObjectStore('healthWorkers', { keyPath: 'mobile' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('syncQueue')) {
        db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
}

export async function getPatients() {
  const db = await initDB();
  const tx = db.transaction('patients', 'readonly');
  const store = tx.objectStore('patients');
  const all = await store.getAll();
  const map = {};
  all.forEach((p) => { map[p.mobile] = p; });
  return map;
}

export async function setPatients(patients) {
  const db = await initDB();
  const tx = db.transaction('patients', 'readwrite');
  const store = tx.objectStore('patients');
  await store.clear();
  for (const p of Object.values(patients)) {
    await store.put(p);
  }
}

export async function addPatient(patient) {
  const db = await initDB();
  await db.put('patients', { ...patient, mobile: patient.mobile });
}

export async function getHealthWorkers() {
  const db = await initDB();
  const all = await db.getAll('healthWorkers');
  const map = {};
  all.forEach((h) => { map[h.mobile] = h; });
  return map;
}

export async function setHealthWorkers(hw) {
  const db = await initDB();
  const tx = db.transaction('healthWorkers', 'readwrite');
  await tx.objectStore('healthWorkers').clear();
  for (const h of Object.values(hw)) {
    await tx.objectStore('healthWorkers').put(h);
  }
}

export async function addHealthWorker(hw) {
  const db = await initDB();
  await db.put('healthWorkers', { ...hw, mobile: hw.mobile });
}

export async function getSetting(key) {
  const db = await initDB();
  const row = await db.get('settings', key);
  return row?.value;
}

export async function setSetting(key, value) {
  const db = await initDB();
  await db.put('settings', { key, value });
}

export async function addToSyncQueue(action, data) {
  const db = await initDB();
  await db.add('syncQueue', { action, data, timestamp: Date.now(), synced: false });
}

export async function getSyncQueue() {
  const db = await initDB();
  return db.getAll('syncQueue');
}

export async function clearSyncedItems() {
  const db = await initDB();
  const tx = db.transaction('syncQueue', 'readwrite');
  const store = tx.objectStore('syncQueue');
  const all = await store.getAll();
  for (const item of all) {
    if (item.synced) await store.delete(item.id);
  }
}
