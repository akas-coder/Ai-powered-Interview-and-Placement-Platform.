import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

/**
 * Auth Context - Global authentication state manager.
 *
 * Provides to the entire app:
 * - user: current logged-in user info { email, role }
 * - login(email, password): calls API, stores JWT, updates state
 * - register(fullName, email, password, role): calls API, stores JWT
 * - logout(): clears storage, resets state
 * - loading: true while checking for stored JWT on app load
 */
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)  // checking localStorage on app start

  // On app load: restore user from localStorage if token exists
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (storedUser && token) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  /**
   * Login function.
   * Calls POST /api/auth/login → gets JWT → stores in localStorage.
   */
  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    const { token, email: userEmail, role } = response.data

    const userData = { email: userEmail, role }
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)

    return response.data
  }

  /**
   * Register function.
   * Calls POST /api/auth/register → gets JWT → stores in localStorage.
   */
  const register = async (fullName, email, password, role = 'STUDENT') => {
    const response = await api.post('/auth/register', { fullName, email, password, role })

    if (!response.data.success) {
      throw new Error(response.data.message)
    }

    const { token, email: userEmail, role: userRole } = response.data
    const userData = { email: userEmail, role: userRole }
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)

    return response.data
  }

  /**
   * Logout function.
   * Clears JWT and user info from localStorage.
   */
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

/** Hook to use auth context in any component */
export const useAuth = () => useContext(AuthContext)
