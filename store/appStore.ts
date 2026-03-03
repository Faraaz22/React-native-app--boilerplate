import { create } from "zustand";

type Theme = "light" | "dark" | "system";

interface AppState {
  theme: Theme;
  isAppReady: boolean;
  globalError: string | null;
}

interface AppStore extends AppState {
  setTheme: (theme: Theme) => void;
  setAppReady: (ready: boolean) => void;
  setGlobalError: (error: string | null) => void;
  clearGlobalError: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  theme: "system",
  isAppReady: false,
  globalError: null,

  setTheme: (theme) => set({ theme }),
  setAppReady: (ready) => set({ isAppReady: ready }),
  setGlobalError: (error) => set({ globalError: error }),
  clearGlobalError: () => set({ globalError: null }),
}));