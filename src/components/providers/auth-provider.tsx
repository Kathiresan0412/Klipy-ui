"use client"

/**
 * Auth provider - hydrates auth state from persisted storage
 * and provides auth context to the app
 */

import { useEffect } from "react"
import { useAuthStore } from "@/store/auth-store"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token)

  useEffect(() => {
    // Sync zustand with localStorage on mount (for SSR hydration)
    if (typeof window !== "undefined" && token) {
      useAuthStore.setState({ isAuthenticated: true })
    }
  }, [token])

  return <>{children}</>
}
