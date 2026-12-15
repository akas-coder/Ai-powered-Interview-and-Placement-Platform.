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

export default function Register() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: 'Indian Institute of Technology, Bombay (IITB)',
    customCollege: '',
    branch: 'Computer Science',
    role: 'STUDENT',
  })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const { register } = useAuth()
  const navigate      = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Client-side validation
    if (!form.fullName.trim()) { setError('Please enter your full name.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match!'); return }

    const effectiveCollege = form.college === 'Other / Custom College' && form.customCollege
      ? form.customCollege
      : form.college

    setLoading(true)
    try {
      await register(form.fullName, form.email, form.password, form.role)
      
      // Save new student into real registry
      const newStudentEntry = {
        id: `st-${Date.now()}`,
        fullName: form.fullName,
        email: form.email,
        college: effectiveCollege,
        branch: form.branch,
        year: '4th Year (2026 Batch)',
        phone: '+91 99999 00000',
        cgpa: 8.5,
        readinessScore: 78,
        atsScore: 82,
        skills: ['Data Structures', 'Algorithms', 'Java', 'SQL', 'Git'],
        linkedin: '',
        github: '',
        activeResume: 'My-Resume.pdf',
        testsTaken: 1,
        testAvg: '75%',
        mockInterviewScore: '7.2/10',
        appliedCompanies: [],
        placementStatus: 'Active Candidate',
        facultyFeedback: '',
        registeredAt: new Date().toISOString()
      }

      // Persist in shared registered students list
      try {
        const existing = localStorage.getItem('ai_placement_real_registered_students')
        const list = existing ? JSON.parse(existing) : []
        const filtered = list.filter(s => s.email !== form.email)
        localStorage.setItem('ai_placement_real_registered_students', JSON.stringify([newStudentEntry, ...filtered]))
        
        // Also update local cache for student's profile section
        localStorage.setItem('ai_placement_user_profile_cache', JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          college: effectiveCollege,
          branch: form.branch,
          year: '4th Year',
          phone: '',
          linkedin: '',
          github: ''
        }))
      } catch (err) {
        console.warn(err)
      }

      navigate('/dashboard')
    } catch (err) {
      setError(
        err.message ||
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-layout" style={{ background: '#f1f5f9' }}>
      <div className="auth-card" style={{ maxWidth: 520, padding: '36px 32px' }}>
        
        {/* Logo */}
        <div className="auth-logo" style={{ marginBottom: 20 }}>
          <div className="auth-logo-icon">🎯</div>
          <div>
            <div className="auth-logo-text">AI Placement Hub</div>
            <div className="auth-logo-sub">Student Placement Registration</div>
          </div>
        </div>

        <h1 className="auth-title">Create Student Account ✨</h1>
        <p className="auth-subtitle">Register with your College & Branch to join your department placement drive.</p>

        {error && (
          <div className="alert alert-error" id="register-error-msg">
            ⚠️&nbsp; {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-fullname">Full Name *</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                id="reg-fullname"
                name="fullName"
                type="text"
                className="form-input"
                placeholder="e.g. Akash Sharma"
                value={form.fullName}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">College / Personal Email Address *</label>
            <div className="input-wrapper">
              <span className="input-icon">✉️</span>
              <input
                id="reg-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="student@college.edu"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* College Selection */}
          <div className="form-group">
            <label className="form-label">🏛️ Your College / University *</label>
            <select
              className="form-select"
              name="college"
              value={form.college}
              onChange={handleChange}
            >
              {POPULAR_COLLEGES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {form.college === 'Other / Custom College' && (
            <div className="form-group">
              <label className="form-label">Enter College Name:</label>
              <input
                className="form-input"
                name="customCollege"
                placeholder="e.g. State Engineering College"
                value={form.customCollege}
                onChange={handleChange}
              />
            </div>
          )}

          {/* Branch Selection */}
          <div className="form-group">
            <label className="form-label">🎓 Branch / Department *</label>
            <select
              className="form-select"
              name="branch"
              value={form.branch}
              onChange={handleChange}
            >
              {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <span style={{ fontSize: 11.5, color: '#64748b', marginTop: 4, display: 'block' }}>
              ℹ️ Your profile will automatically show up under your Department Coordinator's Admin Panel.
            </span>
          </div>

          {/* Password & Confirm */}
          <div className="profile-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">Password *</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  className="form-input"
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-confirm">Confirm Password *</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  id="reg-confirm"
                  name="confirmPassword"
                  type="password"
                  className="form-input"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '11px 0', marginTop: 6 }}
          >
            {loading ? '⏳ Creating Student Account...' : '🚀 Register for Placement Drive'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: '#64748b' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#0a66c2', fontWeight: 700, textDecoration: 'none' }}>
            Sign in here →
          </Link>
        </div>
      </div>
    </div>
  )
}
