import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const POPULAR_COLLEGES = [
  'Indian Institute of Technology, Bombay (IITB)',
  'Indian Institute of Technology, Delhi (IITD)',
  'National Institute of Technology, Trichy (NITT)',
  'Delhi Technological University (DTU)',
  'Vellore Institute of Technology (VIT)',
  'Birla Institute of Technology and Science (BITS Pilani)',
  'Anna University, Chennai',
  'Other / Custom College'
]

const BRANCHES = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Data Science & AI',
  'Chemical Engineering'
]

export default function AdminLogin() {
  const [form, setForm] = useState({
    adminName: 'Prof. Rajesh Sharma',
    collegeName: 'Indian Institute of Technology, Bombay (IITB)',
    customCollege: '',
    branch: 'Computer Science',
    designation: 'Department Placement Coordinator',
    email: 'tpo.cs@iitb.ac.in',
    password: 'password123'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const effectiveCollege = form.collegeName === 'Other / Custom College' && form.customCollege 
      ? form.customCollege 
      : form.collegeName

    const adminSession = {
      adminName: form.adminName,
      collegeName: effectiveCollege,
      branch: form.branch,
      designation: form.designation,
      email: form.email,
      role: 'ADMIN',
      loggedInAt: new Date().toISOString()
    }

    // Save admin session to localStorage
    localStorage.setItem('ai_placement_admin_session', JSON.stringify(adminSession))

    setTimeout(() => {
      setLoading(false)
      navigate('/admin/dashboard')
    }, 600)
  }

  return (
    <div className="auth-layout" style={{ background: '#f1f5f9' }}>
      <div className="auth-card" style={{ maxWidth: 520, padding: '36px 32px' }}>
        
        {/* Logo */}
        <div className="auth-logo" style={{ marginBottom: 20 }}>
          <div className="auth-logo-icon" style={{ background: '#0a66c2' }}>🏫</div>
          <div>
            <div className="auth-logo-text" style={{ color: '#0a66c2', fontSize: 19 }}>
              TPO & Admin Portal
            </div>
            <div className="auth-logo-sub">College & Branch Faculty Login</div>
          </div>
        </div>

        <h1 className="auth-title" style={{ fontSize: 22 }}>Department Coordinator Login</h1>
        <p className="auth-subtitle" style={{ fontSize: 13, marginBottom: 20 }}>
          Enter your College and Department credentials to monitor student placement readiness and resumes.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Admin Name */}
          <div className="form-group">
            <label className="form-label">👤 Faculty / Admin Name *</label>
            <input
              className="form-input"
              required
              placeholder="e.g. Prof. Rajesh Sharma"
              value={form.adminName}
              onChange={e => setForm({ ...form, adminName: e.target.value })}
            />
          </div>

          {/* College Selection */}
          <div className="form-group">
            <label className="form-label">🏛️ College / Institution Name *</label>
            <select
              className="form-select"
              value={form.collegeName}
              onChange={e => setForm({ ...form, collegeName: e.target.value })}
            >
              {POPULAR_COLLEGES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {form.collegeName === 'Other / Custom College' && (
            <div className="form-group">
              <label className="form-label">Type Your College Name:</label>
              <input
                className="form-input"
                required
                placeholder="e.g. State Engineering College, Pune"
                value={form.customCollege}
                onChange={e => setForm({ ...form, customCollege: e.target.value })}
              />
            </div>
          )}

          {/* Branch / Department Selection */}
          <div className="form-group">
            <label className="form-label">🎓 Branch / Department You Manage *</label>
            <select
              className="form-select"
              value={form.branch}
              onChange={e => setForm({ ...form, branch: e.target.value })}
            >
              {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <span style={{ fontSize: 11.5, color: '#64748b', marginTop: 4, display: 'block' }}>
              ℹ️ Your admin dashboard will automatically filter and load all students of this branch.
            </span>
          </div>

          {/* Email & Password */}
          <div className="profile-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label className="form-label">📧 Official Email *</label>
              <input
                type="email"
                className="form-input"
                required
                placeholder="tpo@college.ac.in"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">🔒 Password *</label>
              <input
                type="password"
                className="form-input"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '11px 0', fontSize: 14, marginTop: 10 }}
            disabled={loading}
          >
            {loading ? '⏳ Verifying Credentials...' : '🚀 Access Department Dashboard'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, paddingTop: 16, borderTop: '1px solid #e2e8f0', fontSize: 13 }}>
          <span style={{ color: '#64748b' }}>Are you a Student looking for placements? </span>
          <Link to="/login" style={{ color: '#0a66c2', fontWeight: 700, textDecoration: 'none' }}>
            Go to Student Login →
          </Link>
        </div>
      </div>
    </div>
  )
}
