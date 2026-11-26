import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

export interface ProState {
  pro: boolean;
  discount: number;
  unlockedAt: string | null;
}

export interface ApplyCodeResult {
  ok: boolean;
  kind: 'pro' | 'discount' | 'invalid' | 'empty';
  message: string;
}

interface ProContextValue {
  pro: boolean;
  discount: number;
  unlockedAt: string | null;
  monthlyPrice: number;
  applyCode: (rawCode: string) => ApplyCodeResult;
  upgradeModalOpen: boolean;
  openUpgradeModal: (triggerEl?: HTMLElement | null) => void;
  closeUpgradeModal: () => void;
}

const STORAGE_KEY = 'tilawatify:pro';
const BASE_MONTHLY_PRICE = 500;
const DISCOUNT_CODE = 'tilawatify10';
const MASTER_TOKEN_ENCODED = 'dGlsYXdhdGlmeXBybzA=';

function readStoredProState(): ProState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { pro: false, discount: 0, unlockedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<ProState>;
    return {
      pro: Boolean(parsed.pro),
      discount: typeof parsed.discount === 'number' && parsed.discount > 0 ? parsed.discount : 0,
      unlockedAt: typeof parsed.unlockedAt === 'string' ? parsed.unlockedAt : null,
    };
  } catch {
    return { pro: false, discount: 0, unlockedAt: null };
  }
}

function writeStoredProState(next: ProState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Graceful fallback when storage is unavailable
  }
}

const ProContext = createContext<ProContextValue | null>(null);

export function ProProvider({ children }: { children: React.ReactNode }) {
  const [proState, setProState] = useState<ProState>(readStoredProState);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const applyCode = useCallback((rawCode: string): ApplyCodeResult => {
    const normalized = rawCode.trim().toLowerCase();
    if (!normalized) {
      return {
        ok: false,
        kind: 'empty',
        message: 'Please enter a code before applying.',
      };
    }

    if (normalized === DISCOUNT_CODE) {
      setProState((prev) => {
        const next: ProState = {
          ...prev,
          discount: 10,
        };
        writeStoredProState(next);
        return next;
      });
      return {
        ok: true,
        kind: 'discount',
        message: '10% off applied — 450 per month.',
      };
    }

    let masterMatch = false;
    try {
      masterMatch = normalized === window.atob(MASTER_TOKEN_ENCODED);
    } catch {
      masterMatch = false;
    }

    if (masterMatch) {
      setProState((prev) => {
        const next: ProState = {
          ...prev,
          pro: true,
          unlockedAt: prev.unlockedAt ?? new Date().toISOString(),
        };
        writeStoredProState(next);
        return next;
      });
      return {
        ok: true,
        kind: 'pro',
        message: 'Welcome to Tilawatify Pro. Unlocked on this device.',
      };
    }

    return {
      ok: false,
      kind: 'invalid',
      message: 'That code could not be verified. Please check your spelling and try again.',
    };
  }, []);

  const openUpgradeModal = useCallback((triggerEl?: HTMLElement | null) => {
    if (triggerEl) {
      triggerRef.current = triggerEl;
    } else if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    setUpgradeModalOpen(true);
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setUpgradeModalOpen(false);
    const el = triggerRef.current;
    triggerRef.current = null;
    if (el && typeof el.focus === 'function') {
      requestAnimationFrame(() => el.focus());
    }
  }, []);

  const monthlyPrice =
    proState.discount > 0
      ? Math.round(BASE_MONTHLY_PRICE * (1 - proState.discount / 100))
      : BASE_MONTHLY_PRICE;

  return (
    <ProContext.Provider
      value={{
        pro: proState.pro,
        discount: proState.discount,
        unlockedAt: proState.unlockedAt,
        monthlyPrice,
        applyCode,
        upgradeModalOpen,
        openUpgradeModal,
        closeUpgradeModal,
      }}
    >
      {children}
    </ProContext.Provider>
  );
}

export function usePro(): ProContextValue {
  const ctx = useContext(ProContext);
  if (!ctx) {
    throw new Error('usePro must be used inside a ProProvider');
  }
  return ctx;
}
