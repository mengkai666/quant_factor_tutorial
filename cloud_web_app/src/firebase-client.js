import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Firebase Auth 仅预授权 localhost，不授权 127.0.0.1
export function ensureLocalhostOrigin() {
  const url = new URL(window.location.href);
  if (url.hostname === '127.0.0.1') {
    url.hostname = 'localhost';
    window.location.replace(url.toString());
    return true;
  }
  return false;
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

export function handleFirestoreError(error, operationType, path) {
  const u = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId || null,
      providerInfo:
        u?.providerData?.map((p) => ({ providerId: p.providerId, email: p.email })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export async function signOutUser() {
  return signOut(auth);
}

export function subscribeAuth(cb) {
  return onAuthStateChanged(auth, cb);
}

export async function getAuthHeader() {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

export function isEmbeddedIframe() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isPopupFallbackError(err) {
  const code = err?.code || '';
  return [
    'auth/popup-blocked',
    'auth/popup-closed-by-user',
    'auth/cancelled-popup-request',
    'auth/unauthorized-domain',
  ].includes(code);
}

export function subscribeUserWatchlist(uid, onData, onError) {
  const q = query(collection(db, 'watchlist'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'watchlist');
      } catch (wrapped) {
        onError?.(wrapped);
      }
    }
  );
}

export function subscribeUserNotes(uid, onData, onError) {
  const q = query(collection(db, 'notes'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.tradeDate || '').localeCompare(String(a.tradeDate || '')) || String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'notes');
      } catch (wrapped) {
        onError?.(wrapped);
      }
    }
  );
}

export async function addWatchlistItem(payload) {
  const user = auth.currentUser;
  if (!user) throw new Error('AUTH_REQUIRED');
  const now = new Date().toISOString();
  const data = {
    ownerId: user.uid,
    code: String(payload.code || '').trim().slice(0, 20),
    name: String(payload.name || '').trim().slice(0, 60),
    sector: String(payload.sector || '').trim().slice(0, 60),
    entryPlan: String(payload.entryPlan || '').trim().slice(0, 300),
    stopLoss: String(payload.stopLoss || '').trim().slice(0, 200),
    positionPlan: String(payload.positionPlan || '').trim().slice(0, 80),
    status: ['watching', 'holding', 'exited', 'skipped'].includes(payload.status)
      ? payload.status
      : 'watching',
    note: String(payload.note || '').trim().slice(0, 600),
    createdAt: now,
    updatedAt: now,
  };
  try {
    return await addDoc(collection(db, 'watchlist'), data);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'watchlist');
  }
}

export async function updateWatchlistItem(id, patch) {
  const now = new Date().toISOString();
  const safePatch = {
    ...(patch.sector !== undefined ? { sector: String(patch.sector).trim().slice(0, 60) } : {}),
    ...(patch.entryPlan !== undefined ? { entryPlan: String(patch.entryPlan).trim().slice(0, 300) } : {}),
    ...(patch.stopLoss !== undefined ? { stopLoss: String(patch.stopLoss).trim().slice(0, 200) } : {}),
    ...(patch.positionPlan !== undefined ? { positionPlan: String(patch.positionPlan).trim().slice(0, 80) } : {}),
    ...(patch.status !== undefined && ['watching', 'holding', 'exited', 'skipped'].includes(patch.status)
      ? { status: patch.status }
      : {}),
    ...(patch.note !== undefined ? { note: String(patch.note).trim().slice(0, 600) } : {}),
    updatedAt: now,
  };
  try {
    return await updateDoc(doc(db, 'watchlist', id), safePatch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `watchlist/${id}`);
  }
}

export async function deleteWatchlistItem(id) {
  try {
    return await deleteDoc(doc(db, 'watchlist', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `watchlist/${id}`);
  }
}

export async function addDailyNote(payload) {
  const user = auth.currentUser;
  if (!user) throw new Error('AUTH_REQUIRED');
  const now = new Date().toISOString();
  const moodNum = Math.min(100, Math.max(0, Math.round(Number(payload.moodScore) || 50)));
  const data = {
    ownerId: user.uid,
    tradeDate: String(payload.tradeDate || '').trim().slice(0, 10),
    title: String(payload.title || '').trim().slice(0, 120),
    content: String(payload.content || '').trim().slice(0, 3000),
    discipline: ['followed', 'partial', 'violated'].includes(payload.discipline)
      ? payload.discipline
      : 'followed',
    moodScore: moodNum,
    createdAt: now,
    updatedAt: now,
  };
  try {
    return await addDoc(collection(db, 'notes'), data);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'notes');
  }
}

export async function deleteDailyNote(id) {
  try {
    return await deleteDoc(doc(db, 'notes', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `notes/${id}`);
  }
}
