import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { setAuthToken } from '../services/api'

const AuthContext = createContext(null)

const STORAGE_KEY = 'cem_auth'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (parsed?.token) {
        setToken(parsed.token)
        setAuthToken(parsed.token)
      }
      if (parsed?.user) setUser(parsed.user)
    } catch {
      // ignore
    }
  }, [])

  const value = useMemo(() => {
    function login({ token: newToken, user: newUser }) {
      setToken(newToken)
      setUser(newUser)
      setAuthToken(newToken)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: newToken, user: newUser }))
    }

    function logout() {
      setToken(null)
      setUser(null)
      setAuthToken(null)
      localStorage.removeItem(STORAGE_KEY)
    }

    return {
      token,
      user,
      isAuthed: Boolean(token && user),
      role: user?.role || null,
      login,
      logout,
    }
  }, [token, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

