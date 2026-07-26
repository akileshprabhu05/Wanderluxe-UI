import { create } from "zustand";
import { UserProfile } from "@/lib/api/types";

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthModalOpen: boolean;
  authModalTab: "login" | "register";
  openAuthModal: (tab?: "login" | "register") => void;
  closeAuthModal: () => void;
  login: (user: UserProfile, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthModalOpen: false,
  authModalTab: "login",
  openAuthModal: (tab = "login") =>
    set({ isAuthModalOpen: true, authModalTab: tab }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
  login: (user, token) => set({ user, token, isAuthModalOpen: false }),
  logout: () => set({ user: null, token: null }),
}));
