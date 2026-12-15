import axios from 'axios'

/**
 * Pre-configured Axios instance.
 * Base URL: /api (proxied to http://localhost:8080/api by Vite)
 *
 * Two interceptors:
 * 1. REQUEST: Automatically add JWT token to every request
 * 2. RESPONSE: On 401 Unauthorized → clear storage and redirect to login
 */
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── REQUEST INTERCEPTOR ──────────────────────────────────────
// Runs before every API call. Attaches the JWT token from localStorage.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── RESPONSE INTERCEPTOR ─────────────────────────────────────
// Runs after every API response.
// If server returns 401 (Unauthorized/token expired) → logout and redirect.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired → clear local storage and go to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
