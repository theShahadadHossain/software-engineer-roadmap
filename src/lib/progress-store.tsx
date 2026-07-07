import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type State = {
  completed: Record<string, boolean>;
  notes: Record<string, string>; // by task id or project id or topic id
  favorites: Record<string, boolean>;
  streak: number;
  lastActiveDay: string | null;
  activity: { id: string; label: string; ts: number }[];
  theme: "dark" | "light";
  startDate: string; // ISO
  weeklyGoal: number; // tasks per week
};

const STORAGE_KEY = "backend-dashboard-v1";

const defaultState: State = {
  completed: {},
  notes: {},
  favorites: {},
  streak: 0,
  lastActiveDay: null,
  activity: [],
  theme: "dark",
  startDate: new Date().toISOString(),
  weeklyGoal: 10,
};

type Ctx = State & {
  toggle: (id: string, label?: string) => void;
  setNote: (id: string, note: string) => void;
  toggleFav: (id: string) => void;
  setTheme: (t: "dark" | "light") => void;
  setWeeklyGoal: (n: number) => void;
  reset: () => void;
};

const ProgressCtx = createContext<Ctx | null>(null);

function isoDay(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function loadState(): State {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    if (state.theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [state, hydrated]);

  const toggle = useCallback((id: string, label?: string) => {
    setState((s) => {
      const next = !s.completed[id];
      const completed = { ...s.completed, [id]: next };
      if (!next) delete completed[id];
      const today = isoDay();
      let streak = s.streak;
      let lastActiveDay = s.lastActiveDay;
      if (next) {
        if (lastActiveDay !== today) {
          const yesterday = isoDay(new Date(Date.now() - 86400000));
          streak = lastActiveDay === yesterday ? streak + 1 : 1;
          lastActiveDay = today;
        }
      }
      const activity = next
        ? [{ id, label: label ?? id, ts: Date.now() }, ...s.activity].slice(0, 30)
        : s.activity;
      return { ...s, completed, streak, lastActiveDay, activity };
    });
  }, []);

  const setNote = useCallback((id: string, note: string) => {
    setState((s) => ({ ...s, notes: { ...s.notes, [id]: note } }));
  }, []);

  const toggleFav = useCallback((id: string) => {
    setState((s) => {
      const favorites = { ...s.favorites, [id]: !s.favorites[id] };
      if (!favorites[id]) delete favorites[id];
      return { ...s, favorites };
    });
  }, []);

  const setTheme = useCallback((theme: "dark" | "light") => setState((s) => ({ ...s, theme })), []);
  const setWeeklyGoal = useCallback((n: number) => setState((s) => ({ ...s, weeklyGoal: n })), []);
  const reset = useCallback(() => setState(defaultState), []);

  const value = useMemo<Ctx>(
    () => ({ ...state, toggle, setNote, toggleFav, setTheme, setWeeklyGoal, reset }),
    [state, toggle, setNote, toggleFav, setTheme, setWeeklyGoal, reset]
  );

  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error("useProgress outside provider");
  return ctx;
}

export function useCompletion(taskIds: string[]) {
  const { completed } = useProgress();
  const done = taskIds.filter((id) => completed[id]).length;
  const total = taskIds.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { done, total, pct };
}