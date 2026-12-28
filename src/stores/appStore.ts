import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FUNNY_BEE_NAMES } from '../data/words';

export interface WordProgress {
  learned: boolean;
  stars: number; // 0..3 best stars earned
  bestTimeSec: number | null;
  attempts: number;
  lastPracticedAt: number;
}

export type AppScreen = 'login' | 'home' | 'word';
export type WordMode = 'learn' | 'practice' | 'quiz';

interface AppState {
  gateUnlocked: boolean;
  playerName: string | null;
  totalXP: number;
  streak: number;
  lastPlayedDate: string | null;
  soundEnabled: boolean;
  speechRate: number; // 0.65 (slow) | 0.9 (normal)
  wordsProgress: Record<string, WordProgress>;

  // Actions
  unlockGate: () => void;
  lockGate: () => void;
  playAsGuest: (customName?: string) => void;
  logout: () => void;
  toggleSound: () => void;
  setSpeechRate: (rate: number) => void;
  markLearned: (wordId: string) => void;
  completeWordChallenge: (wordId: string, stars: number, timeSec: number) => { xpEarned: number; leveledUp: boolean };
  resetWordProgress: (wordId: string) => void;
  resetAllProgress: () => void;
}

const XP_PER_LEVEL = 100;

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getNextStreak(lastPlayedDate: string | null, currentStreak: number): number {
  const today = todayKey();
  if (lastPlayedDate === today) return Math.max(1, currentStreak);
  if (!lastPlayedDate) return 1;
  const prev = new Date(`${lastPlayedDate}T00:00:00`);
  const now = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((now.getTime() - prev.getTime()) / (24 * 60 * 60 * 1000));
  if (diffDays === 1) return currentStreak + 1;
  return 1;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      gateUnlocked: false,
      playerName: null,
      totalXP: 0,
      streak: 0,
      lastPlayedDate: null,
      soundEnabled: true,
      speechRate: 0.88,
      wordsProgress: {},

      unlockGate: () => set({ gateUnlocked: true }),

      lockGate: () => set({ gateUnlocked: false, playerName: null }),

      playAsGuest: (customName) => {
        const trimmed = customName?.trim();
        const name = trimmed || FUNNY_BEE_NAMES[Math.floor(Math.random() * FUNNY_BEE_NAMES.length)];
        set({
          playerName: name,
          streak: getNextStreak(get().lastPlayedDate, get().streak),
          lastPlayedDate: todayKey(),
        });
      },

      logout: () => {
        set({ gateUnlocked: false, playerName: null });
      },

      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      setSpeechRate: (rate) => set({ speechRate: rate }),

      markLearned: (wordId) => {
        const state = get();
        const existing = state.wordsProgress[wordId] ?? {
          learned: false,
          stars: 0,
          bestTimeSec: null,
          attempts: 0,
          lastPracticedAt: 0,
        };
        if (existing.learned) return;
        set({
          totalXP: state.totalXP + 5,
          streak: getNextStreak(state.lastPlayedDate, state.streak),
          lastPlayedDate: todayKey(),
          wordsProgress: {
            ...state.wordsProgress,
            [wordId]: {
              ...existing,
              learned: true,
              lastPracticedAt: Date.now(),
            },
          },
        });
      },

      completeWordChallenge: (wordId, stars, timeSec) => {
        const state = get();
        const existing = state.wordsProgress[wordId] ?? {
          learned: true,
          stars: 0,
          bestTimeSec: null,
          attempts: 0,
          lastPracticedAt: 0,
        };
        const oldLevel = Math.floor(state.totalXP / XP_PER_LEVEL) + 1;
        const baseXP = 15;
        const bonusXP = Math.max(0, Math.min(3, stars)) * 5;
        const xpEarned = baseXP + bonusXP;
        const newXP = state.totalXP + xpEarned;
        const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
        set({
          totalXP: newXP,
          streak: getNextStreak(state.lastPlayedDate, state.streak),
          lastPlayedDate: todayKey(),
          wordsProgress: {
            ...state.wordsProgress,
            [wordId]: {
              learned: true,
              stars: Math.max(existing.stars, stars),
              bestTimeSec: existing.bestTimeSec === null ? timeSec : Math.min(existing.bestTimeSec, timeSec),
              attempts: existing.attempts + 1,
              lastPracticedAt: Date.now(),
            },
          },
        });
        return { xpEarned, leveledUp: newLevel > oldLevel };
      },

      resetWordProgress: (wordId) => {
        const next = { ...get().wordsProgress };
        delete next[wordId];
        set({ wordsProgress: next });
      },

      resetAllProgress: () => {
        set({
          totalXP: 0,
          streak: 0,
          lastPlayedDate: null,
          wordsProgress: {},
        });
      },
    }),
    {
      name: 'spell-bee-kids-page15-v1',
    },
  ),
);

export function getLevelInfo(totalXP: number) {
  const level = Math.floor(totalXP / XP_PER_LEVEL) + 1;
  const xpInLevel = totalXP % XP_PER_LEVEL;
  return { level, xpInLevel, xpPerLevel: XP_PER_LEVEL };
}
