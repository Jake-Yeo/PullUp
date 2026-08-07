import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

type AuthUser = {
  sub?: string
  email?: string
  exp?: number
  [key: string]: unknown
}

type AuthContextValue = {
  isAuthenticated: boolean
  isLoading: boolean
  user?: AuthUser
  loginWithRedirect: (options?: { authorizationParams?: { screen_hint?: string, prompt?: string } }) => void
  logout: (options?: unknown) => void
  getIdTokenClaims: () => Promise<AuthUser | undefined>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/auth/status`, { credentials: 'include' })
      .then(async (response) => {
        if (!response.ok) return undefined
        const session = await response.json()
        return session.authenticated ? session.user as AuthUser : undefined
      })
      .then(setUser)
      .catch(() => setUser(undefined))
      .finally(() => setIsLoading(false))
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    isAuthenticated: Boolean(user),
    isLoading,
    user,
    loginWithRedirect: (options) => {
      const isSignup = options?.authorizationParams?.screen_hint === 'signup'
      window.location.assign(`${API_URL}/auth/${isSignup ? 'signup' : 'login'}`)
    },
    logout: () => window.location.assign(`${API_URL}/auth/logout`),
    getIdTokenClaims: async () => user,
  }), [isLoading, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
