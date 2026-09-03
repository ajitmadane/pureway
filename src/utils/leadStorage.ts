import { LeadInquiry } from '../types';

const STORAGE_KEY = 'pureway_inquiries_v1';
const ADMIN_AUTH_KEY = 'pureway_admin_session_v1';
const ADMIN_PIN_KEY = 'pureway_admin_pin_v1';
const DEFAULT_ADMIN_PIN = 'pureway2026';

export function getStoredInquiries(): LeadInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load stored inquiries', e);
    return [];
  }
}

export function saveInquiry(inquiry: Omit<LeadInquiry, 'id' | 'timestamp' | 'status'>): LeadInquiry {
  const newInquiry: LeadInquiry = {
    ...inquiry,
    id: 'pw-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 6),
    timestamp: new Date().toISOString(),
    status: 'new'
  };

  try {
    const current = getStoredInquiries();
    const updated = [newInquiry, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save inquiry to storage', e);
  }

  return newInquiry;
}

export function updateInquiryStatus(id: string, status: LeadInquiry['status']): void {
  try {
    const current = getStoredInquiries();
    const updated = current.map(item => item.id === id ? { ...item, status } : item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to update inquiry status', e);
  }
}

export function deleteInquiry(id: string): void {
  try {
    const current = getStoredInquiries();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to delete inquiry', e);
  }
}

export function clearAllInquiries(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear inquiries', e);
  }
}

// --- Admin Authentication Utilities ---

export function getAdminPin(): string {
  try {
    return localStorage.getItem(ADMIN_PIN_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export function setAdminPin(newPin: string): boolean {
  if (!newPin || newPin.trim().length < 4) return false;
  try {
    localStorage.setItem(ADMIN_PIN_KEY, newPin.trim());
    return true;
  } catch {
    return false;
  }
}

export function verifyAdminPin(enteredPin: string): boolean {
  const currentPin = getAdminPin();
  return enteredPin.trim() === currentPin;
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(auth: boolean): void {
  try {
    if (auth) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'authenticated');
    } else {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    }
  } catch (e) {
    console.error('Failed to set admin auth session', e);
  }
}

export function logoutAdmin(): void {
  setAdminAuthenticated(false);
}
