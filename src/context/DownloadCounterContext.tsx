import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  ABACUS_BASE_URL,
  ABACUS_KEY,
  ABACUS_NAMESPACE,
  DOWNLOAD_COUNT_EVENT,
  LOCAL_DOWNLOAD_COUNT_KEY,
} from '@/src/constants/download';

interface DownloadCounterContextValue {
  count: number;
  isSyncing: boolean;
  announcement: string;
  recordDownload: () => void;
}

function readLocalCount(): number {
  try {
    const raw = window.localStorage.getItem(LOCAL_DOWNLOAD_COUNT_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeLocalCount(val: number): void {
  try {
    window.localStorage.setItem(LOCAL_DOWNLOAD_COUNT_KEY, String(val));
  } catch {
    // Storage unavailable
  }
}

const DownloadCounterContext = createContext<DownloadCounterContextValue | null>(null);

export function DownloadCounterProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState<number>(readLocalCount);
  const [isSyncing, setIsSyncing] = useState<boolean>(true);
  const [announcement, setAnnouncement] = useState<string>('');
  const countRef = useRef<number>(count);

  const commitCount = useCallback((candidate: number, announce = false) => {
    const safeNext = Math.max(countRef.current, readLocalCount(), candidate);
    countRef.current = safeNext;
    writeLocalCount(safeNext);
    setCount(safeNext);
    if (announce) {
      setAnnouncement(`${safeNext.toLocaleString()} people have downloaded Tilawatify.`);
    }
    window.dispatchEvent(
      new CustomEvent(DOWNLOAD_COUNT_EVENT, { detail: { count: safeNext } }),
    );
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    async function fetchRemoteCount() {
      try {
        const res = await fetch(
          `${ABACUS_BASE_URL}/get/${ABACUS_NAMESPACE}/${ABACUS_KEY}`,
          { signal: controller.signal },
        );
        if (!res.ok) {
          // 404 on a fresh key or server error falls back gracefully to local count
          return;
        }
        const data = (await res.json()) as { value?: unknown };
        if (!cancelled && typeof data.value === 'number' && Number.isFinite(data.value)) {
          const merged = Math.max(readLocalCount(), countRef.current, Math.floor(data.value));
          countRef.current = merged;
          writeLocalCount(merged);
          setCount(merged);
        }
      } catch {
        // Network blocked or offline: retain local count gracefully
      } finally {
        window.clearTimeout(timeoutId);
        if (!cancelled) {
          setIsSyncing(false);
        }
      }
    }

    fetchRemoteCount();

    const handleCustomEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ count?: number }>).detail;
      if (detail && typeof detail.count === 'number') {
        const merged = Math.max(countRef.current, detail.count);
        if (merged !== countRef.current) {
          countRef.current = merged;
          setCount(merged);
        }
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_DOWNLOAD_COUNT_KEY && e.newValue) {
        const parsed = Number.parseInt(e.newValue, 10);
        if (Number.isFinite(parsed) && parsed > countRef.current) {
          countRef.current = parsed;
          setCount(parsed);
        }
      }
    };

    window.addEventListener(DOWNLOAD_COUNT_EVENT, handleCustomEvent);
    window.addEventListener('storage', handleStorage);

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeoutId);
      window.removeEventListener(DOWNLOAD_COUNT_EVENT, handleCustomEvent);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const recordDownload = useCallback(() => {
    const optimistic = Math.max(countRef.current, readLocalCount()) + 1;
    commitCount(optimistic, true);

    fetch(`${ABACUS_BASE_URL}/hit/${ABACUS_NAMESPACE}/${ABACUS_KEY}`, {
      method: 'GET',
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { value?: unknown } | null) => {
        if (data && typeof data.value === 'number' && Number.isFinite(data.value)) {
          const remoteVal = Math.floor(data.value);
          if (remoteVal > countRef.current) {
            commitCount(remoteVal, false);
          }
        }
      })
      .catch(() => {
        // Graceful local fallback; optimistic count remains intact
      });
  }, [commitCount]);

  return (
    <DownloadCounterContext.Provider
      value={{
        count,
        isSyncing,
        announcement,
        recordDownload,
      }}
    >
      {children}
    </DownloadCounterContext.Provider>
  );
}

export function useDownloadCounter(): DownloadCounterContextValue {
  const ctx = useContext(DownloadCounterContext);
  if (!ctx) {
    throw new Error('useDownloadCounter must be used inside a DownloadCounterProvider');
  }
  return ctx;
}
