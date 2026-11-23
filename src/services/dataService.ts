import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
  onSnapshot,
  Unsubscribe,
  deleteDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface ConsultationRecord {
  id: string;
  userId?: string | null;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  monthlyBudget?: string;
  businessGoal?: string;
  notes?: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'completed';
  createdAt: string;
}

export interface SavedAuditRecord {
  id: string;
  userId: string;
  title: string;
  targetLeads: number;
  estimatedSpend: number;
  estimatedRevenue: number;
  recommendedChannels: string;
  createdAt: string;
}

export async function createConsultation(
  data: Omit<ConsultationRecord, 'id' | 'status' | 'createdAt'>,
  userId?: string | null
): Promise<string> {
  const consultationId = `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const path = `consultations/${consultationId}`;

  const payload: ConsultationRecord = {
    ...data,
    id: consultationId,
    userId: userId || null,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  try {
    const docRef = doc(db, 'consultations', consultationId);
    await setDoc(docRef, payload);
    return consultationId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeUserConsultations(
  userId: string,
  onData: (consultations: ConsultationRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const collectionPath = 'consultations';
  const q = query(collection(db, collectionPath), where('userId', '==', userId));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: ConsultationRecord[] = [];
      snapshot.forEach((docSnap) => {
        records.push(docSnap.data() as ConsultationRecord);
      });
      // Sort by creation date descending
      records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      onData(records);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, collectionPath);
    }
  );
}

export async function saveUserAudit(
  userId: string,
  audit: Omit<SavedAuditRecord, 'id' | 'userId' | 'createdAt'>
): Promise<string> {
  const auditId = `aud_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  const path = `users/${userId}/audits/${auditId}`;

  const payload: SavedAuditRecord = {
    ...audit,
    id: auditId,
    userId,
    createdAt: new Date().toISOString(),
  };

  try {
    const docRef = doc(db, 'users', userId, 'audits', auditId);
    await setDoc(docRef, payload);
    return auditId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeUserAudits(
  userId: string,
  onData: (audits: SavedAuditRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = `users/${userId}/audits`;
  const colRef = collection(db, 'users', userId, 'audits');

  return onSnapshot(
    colRef,
    (snapshot) => {
      const audits: SavedAuditRecord[] = [];
      snapshot.forEach((docSnap) => {
        audits.push(docSnap.data() as SavedAuditRecord);
      });
      audits.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      onData(audits);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function deleteUserAudit(userId: string, auditId: string): Promise<void> {
  const path = `users/${userId}/audits/${auditId}`;
  try {
    const docRef = doc(db, 'users', userId, 'audits', auditId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllConsultations(): Promise<ConsultationRecord[]> {
  const collectionPath = 'consultations';
  try {
    const snapshot = await getDocs(collection(db, collectionPath));
    const records: ConsultationRecord[] = [];
    snapshot.forEach((docSnap) => {
      records.push(docSnap.data() as ConsultationRecord);
    });
    records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
}

export function subscribeAllConsultations(
  onData: (consultations: ConsultationRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const collectionPath = 'consultations';
  const colRef = collection(db, collectionPath);

  return onSnapshot(
    colRef,
    (snapshot) => {
      const records: ConsultationRecord[] = [];
      snapshot.forEach((docSnap) => {
        records.push(docSnap.data() as ConsultationRecord);
      });
      records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      onData(records);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, collectionPath);
      }
    }
  );
}

export async function updateConsultationStatus(
  consultationId: string,
  status: ConsultationRecord['status']
): Promise<void> {
  const path = `consultations/${consultationId}`;
  try {
    const docRef = doc(db, 'consultations', consultationId);
    await setDoc(docRef, { status }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteConsultation(consultationId: string): Promise<void> {
  const path = `consultations/${consultationId}`;
  try {
    const docRef = doc(db, 'consultations', consultationId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

