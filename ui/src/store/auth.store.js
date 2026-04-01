import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create()(
  persist((set) => ({
    user: null,
    token: null,
    recenyTran: null,
    setToken: (token) => set({ token }),
    removeToken: () => set({ token: null, user: null }),
    setUser: (user) => set({ user }),
    setRecentTran: (recenyTran) => set({ recenyTran }),
  })),
);
  