// frontend/src/store/useAuthStore.ts
import axios from "axios";
import { create } from "zustand";
import { loginApi, logoutApi, profileApi, registerApi } from "../api/auth.api";
import type { User } from "../types/auth";

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean; // ✅ add this
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  fetchProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem("token"), // ✅ initialize from storage

  login: async (username, password) => {
    set({ loading: true, error: null });
    try {
      const res = await loginApi(username, password);
      const token = res.data.token;
      localStorage.setItem("token", token);
      set({ token, isAuthenticated: true, loading: false }); // ✅ set isAuthenticated
      await get().fetchProfile();
    } catch (err: unknown) {
      let errorMessage = "Login failed";
      if (axios.isAxiosError(err)) {
        errorMessage = err.response?.data?.error || errorMessage;
      }
      set({ error: errorMessage, loading: false, isAuthenticated: false }); // ✅ reset
    }
  },

  register: async (username, password) => {
    set({ loading: true, error: null });
    try {
      await registerApi(username, password);
      set({ loading: false });
    } catch (err: unknown) {
      let errorMessage = "Register failed";
      if (axios.isAxiosError(err)) {
        errorMessage = err.response?.data?.error || errorMessage;
      }
      set({ error: errorMessage, loading: false });
    }
  },

  fetchProfile: async () => {
    const token = get().token;
    if (!token) return;
    try {
      const res = await profileApi(token);
      set({ user: res.data.user, isAuthenticated: true }); // ✅ mark authenticated
    } catch {
      set({ user: null, token: null, isAuthenticated: false });
      localStorage.removeItem("token");
    }
  },

  logout: async () => {
    const token = get().token;
    if (token) {
      try {
        await logoutApi(token);
      } catch {
        // optional: ignore errors
      }
    }
    localStorage.removeItem("token");
    set({ user: null, token: null, isAuthenticated: false }); // ✅ reset
  },
}));
