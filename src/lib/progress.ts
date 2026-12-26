import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  mastery: Record<string, number>;
  misses: string[];
  knownPhrases: Record<string, boolean>;
  doneTalks: Record<string, boolean>;
  streak: number;
  lastDay: string;
  rounds: number;
  recordAnswer: (verbId: string, key: string, correct: boolean) => void;
  togglePhrase: (id: string) => void;
  completeTalk: (id: string) => void;
  finishRound: () => void;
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

function touch<T extends { streak: number; lastDay: string }>(state: T) {
  const today = localDay();
  if (state.lastDay === today) return {};
  return {
    lastDay: today,
    streak: state.lastDay === priorDay() ? state.streak + 1 : 1,
  };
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
      reset: () =>
        set({
          mastery: {},
          misses: [],
          knownPhrases: {},
          doneTalks: {},
          streak: 0,
          lastDay: "",
          rounds: 0,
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
