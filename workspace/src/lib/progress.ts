import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type LeitnerCard = {
  id: string;
  fr: string;
  en: string;
  example?: string;
  box: number; // 1..5
  nextReview: string; // local day YYYY-M-D
  created: string;
};

type ProgressState = {
  mastery: Record<string, number>;
  misses: string[];
  knownPhrases: Record<string, boolean>;
  doneTalks: Record<string, boolean>;
  streak: number;
  lastDay: string;
  rounds: number;
  leitnerCards: LeitnerCard[];
  recordAnswer: (verbId: string, key: string, correct: boolean) => void;
  togglePhrase: (id: string) => void;
  completeTalk: (id: string) => void;
  finishRound: () => void;
  addLeitnerCard: (card: Omit<LeitnerCard, "id" | "box" | "nextReview" | "created">) => void;
  updateLeitnerCard: (id: string, patch: Partial<Pick<LeitnerCard, "fr" | "en" | "example">>) => void;
  removeLeitnerCard: (id: string) => void;
  reviewLeitnerCard: (id: string, known: boolean) => void;
  reset: () => void;
};

function localDay(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function priorDay() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return localDay(date);
}

function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + n);
  return localDay(date);
}

/** Classic Leitner intervals (days until next review when promoted). */
const BOX_INTERVALS = [0, 1, 3, 7, 14, 30]; // index = box

function touch<T extends { streak: number; lastDay: string }>(state: T) {
  const today = localDay();
  if (state.lastDay === today) return {};
  return {
    lastDay: today,
    streak: state.lastDay === priorDay() ? state.streak + 1 : 1,
  };
}

function newId() {
  return `l-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      mastery: {},
      misses: [],
      knownPhrases: {},
      doneTalks: {},
      streak: 0,
      lastDay: "",
      rounds: 0,
      leitnerCards: [],
      recordAnswer: (verbId, key, correct) =>
        set((state) => {
          const mastery = { ...state.mastery };
          const current = mastery[verbId] ?? 0;
          mastery[verbId] = correct ? Math.min(3, current + 1) : Math.max(0, current - 1);
          const misses = new Set(state.misses);
          if (correct) misses.delete(key);
          else misses.add(key);
          return { mastery, misses: [...misses], ...touch(state) };
        }),
      togglePhrase: (id) =>
        set((state) => {
          const known = !state.knownPhrases[id];
          return {
            knownPhrases: { ...state.knownPhrases, [id]: known },
            ...(known ? touch(state) : {}),
          };
        }),
      completeTalk: (id) =>
        set((state) => ({
          doneTalks: { ...state.doneTalks, [id]: true },
          ...touch(state),
        })),
      finishRound: () => set((state) => ({ rounds: state.rounds + 1, ...touch(state) })),
      addLeitnerCard: (card) =>
        set((state) => {
          const today = localDay();
          const entry: LeitnerCard = {
            id: newId(),
            fr: card.fr.trim(),
            en: card.en.trim(),
            example: card.example?.trim() || undefined,
            box: 1,
            nextReview: today,
            created: today,
          };
          return {
            leitnerCards: [...state.leitnerCards, entry],
            ...touch(state),
          };
        }),
      updateLeitnerCard: (id, patch) =>
        set((state) => ({
          leitnerCards: state.leitnerCards.map((c) =>
            c.id === id
              ? {
                  ...c,
                  fr: patch.fr !== undefined ? patch.fr.trim() : c.fr,
                  en: patch.en !== undefined ? patch.en.trim() : c.en,
                  example:
                    patch.example !== undefined
                      ? patch.example.trim() || undefined
                      : c.example,
                }
              : c,
          ),
        })),
      removeLeitnerCard: (id) =>
        set((state) => ({
          leitnerCards: state.leitnerCards.filter((c) => c.id !== id),
        })),
      reviewLeitnerCard: (id, known) =>
        set((state) => {
          const today = localDay();
          return {
            leitnerCards: state.leitnerCards.map((c) => {
              if (c.id !== id) return c;
              if (known) {
                const nextBox = Math.min(5, c.box + 1);
                return {
                  ...c,
                  box: nextBox,
                  nextReview: addDays(today, BOX_INTERVALS[nextBox] ?? 30),
                };
              }
              return {
                ...c,
                box: 1,
                nextReview: today,
              };
            }),
            ...touch(state),
          };
        }),
      reset: () =>
        set({
          mastery: {},
          misses: [],
          knownPhrases: {},
          doneTalks: {},
          streak: 0,
          lastDay: "",
          rounds: 0,
          leitnerCards: [],
        }),
    }),
    { name: "premiers-pas-progress", skipHydration: true },
  ),
);

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    void useProgress.persist.rehydrate();
    setHydrated(true);
  }, []);
  return hydrated;
}
