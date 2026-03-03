import { create } from "zustand";
import { User, AuthState } from "@/types/auth.types";

interface AuthStore extends AuthState{
setUser: (user: User | null)=>void;
setLoading: (isLoading: boolean)=>void;
setError: (error: string | null)=>void;
clearError:()=>void;
reset:()=>void
}

const initialState: AuthState = {
user:null,
isLoading:true,
isAuthenticated:false,
error:null
}

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
      isLoading: false,
      error: null,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error, isLoading: false }),

  clearError: () => set({ error: null }),

  reset: () => set(initialState),
}));
