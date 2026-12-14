import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api } from '../services/api'

type User = { id: number; name: string; email: string }
type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}
const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('zwg_token')
    if (!token) { setLoading(false); return }
    api.get('/api/auth/me').then(({ data }) => setUser(data)).catch(() => {
      localStorage.removeItem('zwg_token')
    }).finally(() => setLoading(false))
  }, [])

  const saveSession = (data: any) => {
    localStorage.setItem('zwg_token', data.access_token)
    setUser(data.user)
  }
  const login = async (email: string, password: string) => {
    const { data } = await api.post('/api/auth/login', { email, password })
    saveSession(data)
  }
  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post('/api/auth/register', { name, email, password })
    saveSession(data)
  }
  const logout = () => { localStorage.removeItem('zwg_token'); setUser(null) }
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
