import { LeadInquiry } from '../types';

const STORAGE_KEY = 'pureway_inquiries_v1';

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
