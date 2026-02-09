/**
 * Auth state management with Zustand
 * Persists user and token for session continuity
 */

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { User } from "@/lib/api"

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  setAuth: (user: User, token: string) => void
  clearAuth: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("klipy_token", token)
          localStorage.setItem("klipy_user", JSON.stringify(user))
        }
        set({ user, token, isAuthenticated: true })
      },

      clearAuth: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("klipy_token")
          localStorage.removeItem("klipy_user")
        }
        set({ user: null, token: null, isAuthenticated: false })
      },

      setUser: (user) => set({ user }),
    }),
    {
      name: "klipy-auth",
      // Only persist user and token - isAuthenticated is derived
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
)
