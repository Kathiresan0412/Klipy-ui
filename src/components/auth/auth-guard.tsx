"use client"

/**
 * Auth guard - protects routes requiring authentication
 * Redirects to login if not authenticated
 */

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"

const PUBLIC_PATHS = ["/", "/login", "/signup"]

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const token = useAuthStore((s) => s.token)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return

    const isPublic = PUBLIC_PATHS.some(
      (p) => pathname === p || pathname.startsWith(p + "/")
    )
    // Check both zustand state and localStorage (for rehydration delay)
    const hasAuth =
      isAuthenticated ||
      !!token ||
      (typeof window !== "undefined" && !!localStorage.getItem("klipy_token"))

    if (!isPublic && !hasAuth) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`)
    }
  }, [pathname, isAuthenticated, token, router, mounted])

  return <>{children}</>
}
