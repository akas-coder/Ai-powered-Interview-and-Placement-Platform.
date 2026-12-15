import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Login Page
 * - Animated gradient orb background
 * - Glassmorphism login card
 * - Email + Password fields
 * - JWT stored in localStorage on success
 */
export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const { login }  = useAuth()
  const navigate   = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Invalid email or password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-layout">
      {/* Animated gradient background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-grid" />

      {/* Login Card */}
      <div className="auth-card glass-card">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">🎯</div>
          <div className="auth-logo-text">
            AI Placement Hub
            <span className="auth-logo-sub">College Placement Platform</span>
          </div>
        </div>

        <h1 className="auth-title">Welcome back 👋</h1>
        <p className="auth-subtitle">Sign in to your account to continue your placement journey</p>

        {/* Error alert */}
        {error && (
          <div className="alert alert-error" id="login-error-msg">
            ⚠️&nbsp; {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email field */}
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">✉️</span>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                required
                autoComplete="email"
                autoFocus
              />
            </div>
          </div>

          {/* Password field */}
          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                id="login-password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            id="login-submit-btn"
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ marginTop: '10px' }}
          >
            {loading
              ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Signing in...</>
              : '🚀  Sign In'
            }
          </button>
        </form>

        {/* Footer link */}
        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link" id="go-to-register">
            Create account →
          </Link>
        </div>

        {/* Dedicated Admin Portal Banner */}
        <div style={{ marginTop: 20, padding: '12px 14px', background: '#eff6ff', borderRadius: 'var(--r-md)', border: '1px solid #bfdbfe', textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0a66c2', marginBottom: 4 }}>
            🏫 Are you a Faculty, HOD, or TPO?
          </div>
          <Link
            to="/admin/login"
            className="btn btn-primary"
            style={{ width: '100%', padding: '8px 0', fontSize: 13, marginTop: 4 }}
          >
            Access Department Admin Portal →
          </Link>
        </div>
      </div>
    </div>
  )
}
