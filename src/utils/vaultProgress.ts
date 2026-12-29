import { useEffect, useState } from 'react';
import { VAULT_KEYS, type DifficultyMode } from '../data/storyData';

export const VAULT_STORAGE_KEY = 'ss_trials_vault_progress';
export const DIFFICULTY_STORAGE_KEY = 'ss_trials_difficulty_mode';
const PROGRESS_EVENT = 'ss-vault-progress-updated';
const DIFFICULTY_EVENT = 'ss-difficulty-updated';

export type FinaleChoiceState = 'none' | 'solo_trap_previewed' | 'escaped_together';

export interface VaultProgressState {
  unlockedKeys: number[];
  unlockedMemos: number[];
  prologueSeen: boolean;
  twistRevealed: boolean;
  finaleChoice: FinaleChoiceState;
  endingBadge: 'ESCAPED' | null;
  chapterTimestamps: Record<number, string>;
}

export const DEFAULT_VAULT_PROGRESS: VaultProgressState = {
  unlockedKeys: [],
  unlockedMemos: [],
  prologueSeen: false,
  twistRevealed: false,
  finaleChoice: 'none',
  endingBadge: null,
  chapterTimestamps: {},
};

function normalizeChapterList(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const valid = value
    .map((n) => Number(n))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 7);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

function sanitizeProgress(raw: unknown): VaultProgressState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_VAULT_PROGRESS, chapterTimestamps: {} };
  }
  const obj = raw as Partial<VaultProgressState>;
  const unlockedKeys = normalizeChapterList(obj.unlockedKeys);
  const unlockedMemos = normalizeChapterList(obj.unlockedMemos ?? unlockedKeys);
  const finaleChoice: FinaleChoiceState =
    obj.finaleChoice === 'solo_trap_previewed' || obj.finaleChoice === 'escaped_together'
      ? obj.finaleChoice
      : 'none';
  const chapterTimestamps: Record<number, string> = {};
  if (obj.chapterTimestamps && typeof obj.chapterTimestamps === 'object') {
    for (const [k, v] of Object.entries(obj.chapterTimestamps)) {
      const ch = Number(k);
      if (Number.isInteger(ch) && ch >= 1 && ch <= 7 && typeof v === 'string') {
        chapterTimestamps[ch] = v;
      }
    }
  }
  return {
    unlockedKeys,
    unlockedMemos,
    prologueSeen: Boolean(obj.prologueSeen),
    twistRevealed: Boolean(obj.twistRevealed) || unlockedKeys.includes(4),
    finaleChoice,
    endingBadge: obj.endingBadge === 'ESCAPED' || finaleChoice === 'escaped_together' ? 'ESCAPED' : null,
    chapterTimestamps,
  };
}

function safeStorageGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

function dispatchUpdate(eventName: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(eventName));
  }
}

export function getVaultProgress(): VaultProgressState {
  const raw = safeStorageGet(VAULT_STORAGE_KEY);
  if (!raw) {
    return { ...DEFAULT_VAULT_PROGRESS, chapterTimestamps: {} };
  }
  try {
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_VAULT_PROGRESS, chapterTimestamps: {} };
  }
}

export function saveVaultProgress(next: VaultProgressState): VaultProgressState {
  const clean = sanitizeProgress(next);
  safeStorageSet(VAULT_STORAGE_KEY, JSON.stringify(clean));
  dispatchUpdate(PROGRESS_EVENT);
  return clean;
}

/**
 * Primary integration contract called by future Chapters 1–7 upon completion.
 * Unlocks the chapter's Cipher Key, reveals the matching Wei Jie dossier memo,
 * and triggers the Chapter 4 mid-season twist banner flag when chapterNum === 4.
 */
export function unlockVaultKey(chapterNum: number): VaultProgressState {
  if (!Number.isInteger(chapterNum) || chapterNum < 1 || chapterNum > 7) {
    return getVaultProgress();
  }
  const current = getVaultProgress();
  const unlockedKeys = Array.from(new Set([...current.unlockedKeys, chapterNum])).sort((a, b) => a - b);
  const unlockedMemos = Array.from(new Set([...current.unlockedMemos, chapterNum])).sort((a, b) => a - b);
  const chapterTimestamps = {
    ...current.chapterTimestamps,
    [chapterNum]: current.chapterTimestamps[chapterNum] ?? new Date().toISOString(),
  };

  return saveVaultProgress({
    ...current,
    unlockedKeys,
    unlockedMemos,
    twistRevealed: current.twistRevealed || chapterNum === 4,
    chapterTimestamps,
  });
}

export function setVaultChamberUnlocked(chapterNum: number, unlocked: boolean): VaultProgressState {
  if (!Number.isInteger(chapterNum) || chapterNum < 1 || chapterNum > 7) {
    return getVaultProgress();
  }
  const current = getVaultProgress();
  const keys = unlocked
    ? Array.from(new Set([...current.unlockedKeys, chapterNum])).sort((a, b) => a - b)
    : current.unlockedKeys.filter((n) => n !== chapterNum);
  const memos = unlocked
    ? Array.from(new Set([...current.unlockedMemos, chapterNum])).sort((a, b) => a - b)
    : current.unlockedMemos.filter((n) => n !== chapterNum);
  const timestamps = { ...current.chapterTimestamps };
  if (unlocked) {
    timestamps[chapterNum] = timestamps[chapterNum] ?? new Date().toISOString();
  } else {
    delete timestamps[chapterNum];
  }

  return saveVaultProgress({
    ...current,
    unlockedKeys: keys,
    unlockedMemos: memos,
    twistRevealed: keys.includes(4),
    endingBadge: keys.includes(7) ? current.endingBadge : null,
    finaleChoice: keys.includes(7) ? current.finaleChoice : 'none',
    chapterTimestamps: timestamps,
  });
}

export function unlockAllVaultKeys(): VaultProgressState {
  const current = getVaultProgress();
  const now = new Date().toISOString();
  const all = [1, 2, 3, 4, 5, 6, 7];
  const timestamps: Record<number, string> = { ...current.chapterTimestamps };
  for (const ch of all) {
    timestamps[ch] = timestamps[ch] ?? now;
  }
  return saveVaultProgress({
    ...current,
    unlockedKeys: all,
    unlockedMemos: all,
    twistRevealed: true,
    chapterTimestamps: timestamps,
  });
}

export function markPrologueSeen(): VaultProgressState {
  const current = getVaultProgress();
  return saveVaultProgress({
    ...current,
    prologueSeen: true,
  });
}

export function recordFinaleChoice(choice: 'solo_trap_previewed' | 'escaped_together'): VaultProgressState {
  const current = getVaultProgress();
  const keys = Array.from(new Set([...current.unlockedKeys, 7])).sort((a, b) => a - b);
  const memos = Array.from(new Set([...current.unlockedMemos, 7])).sort((a, b) => a - b);
  return saveVaultProgress({
    ...current,
    unlockedKeys: keys,
    unlockedMemos: memos,
    twistRevealed: true,
    finaleChoice: choice,
    endingBadge: choice === 'escaped_together' ? 'ESCAPED' : current.endingBadge,
  });
}

export function resetVaultProgress(): VaultProgressState {
  return saveVaultProgress({
    ...DEFAULT_VAULT_PROGRESS,
    prologueSeen: true,
    chapterTimestamps: {},
  });
}

export function formatKeyLabel(chapterNum: number): string {
  const key = VAULT_KEYS.find((k) => k.chapterNum === chapterNum);
  return key ? key.exportLabel : `KEY ${chapterNum}/7 UNLOCKED`;
}

export function getDifficultyMode(): DifficultyMode {
  const raw = safeStorageGet(DIFFICULTY_STORAGE_KEY);
  return raw === 'g1' ? 'g1' : 'g2g3';
}

export function setDifficultyMode(mode: DifficultyMode): void {
  safeStorageSet(DIFFICULTY_STORAGE_KEY, mode);
  dispatchUpdate(DIFFICULTY_EVENT);
}

export function useVaultProgress() {
  const [progress, setProgress] = useState<VaultProgressState>(() => getVaultProgress());
  const [difficulty, setDifficultyState] = useState<DifficultyMode>(() => getDifficultyMode());

  useEffect(() => {
    const syncProgress = () => setProgress(getVaultProgress());
    const syncDifficulty = () => setDifficultyState(getDifficultyMode());
    const onStorage = (e: StorageEvent) => {
      if (e.key === VAULT_STORAGE_KEY || e.key === null) syncProgress();
      if (e.key === DIFFICULTY_STORAGE_KEY || e.key === null) syncDifficulty();
    };
    window.addEventListener(PROGRESS_EVENT, syncProgress);
    window.addEventListener(DIFFICULTY_EVENT, syncDifficulty);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, syncProgress);
      window.removeEventListener(DIFFICULTY_EVENT, syncDifficulty);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const updateDifficulty = (mode: DifficultyMode) => {
    setDifficultyMode(mode);
    setDifficultyState(mode);
  };

  return {
    progress,
    difficulty,
    setDifficulty: updateDifficulty,
    unlockVaultKey,
    setVaultChamberUnlocked,
    unlockAllVaultKeys,
    markPrologueSeen,
    recordFinaleChoice,
    resetVaultProgress,
  };
}
