import React, { createContext, useCallback, useContext, useState } from 'react';

const SAVED_VOICES_KEY = 'tilawatify:saved-voices';

interface SavedVoicesContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string, displayName?: string) => void;
  announcement: string;
}

function readSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_VOICES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeSavedIds(ids: string[]): void {
  try {
    window.localStorage.setItem(SAVED_VOICES_KEY, JSON.stringify(ids));
  } catch {
    // Graceful fallback when storage is unavailable
  }
}

const SavedVoicesContext = createContext<SavedVoicesContextValue | null>(null);

export function SavedVoicesProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(readSavedIds);
  const [announcement, setAnnouncement] = useState('');

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds],
  );

  const toggleSave = useCallback((id: string, displayName?: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      writeSavedIds(next);
      const label = displayName ?? 'Reciter';
      setAnnouncement(
        exists
          ? `${label} removed from saved voices.`
          : `${label} saved to your voices.`,
      );
      return next;
    });
  }, []);

  return (
    <SavedVoicesContext.Provider value={{ savedIds, isSaved, toggleSave, announcement }}>
      {children}
    </SavedVoicesContext.Provider>
  );
}

export function useSavedVoices(): SavedVoicesContextValue {
  const ctx = useContext(SavedVoicesContext);
  if (!ctx) {
    throw new Error('useSavedVoices must be used inside a SavedVoicesProvider');
  }
  return ctx;
}
