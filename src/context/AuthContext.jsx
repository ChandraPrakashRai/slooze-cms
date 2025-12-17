import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { clearSession, getSession, loginApi, setSession } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSess] = useState(getSession())

  useEffect(() => {
    if (session) setSession(session)
  }, [session])

  const login = async (email, password) => {
    const res = await loginApi({ email, password })
    setSess(res)
  }
  const logout = () => {
    clearSession()
    setSess(null)
  }

  const value = useMemo(
    () => ({
      isAuthenticated: !!session?.token,
      token: session?.token || null,
      role: session?.role || null,
      user: session ? { email: session.email } : null,
      login,
      logout
    }),
    [session]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
