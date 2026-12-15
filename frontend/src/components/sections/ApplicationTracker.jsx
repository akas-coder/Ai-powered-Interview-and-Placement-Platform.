import { useState, useEffect } from 'react'

const PLATFORMS = [
  { id: 'LinkedIn', label: 'LinkedIn', icon: '💼', color: '#0a66c2' },
  { id: 'Company Portal', label: 'Company Portal', icon: '🌐', color: '#7c3aed' },
  { id: 'Indeed', label: 'Indeed', icon: '🔍', color: '#2164f3' },
  { id: 'Internshala', label: 'Internshala', icon: '🎓', color: '#00a5ec' },
  { id: 'Referral', label: 'Employee Referral', icon: '🤝', color: '#10b981' },
  { id: 'Wellfound', label: 'Wellfound (AngelList)', icon: '🚀', color: '#f59e0b' },
]

const STATUS_CONFIG = {
  'Applied': { label: 'Applied', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', icon: '📝' },
  'Under Review': { label: 'Under Review', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', icon: '⏳' },
  'OA / Test': { label: 'OA / Online Test', color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '🧪' },
  'Interview': { label: 'Interview Scheduled', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)', icon: '🎤' },
  'Offer': { label: 'Offer Received', color: '#10b981', bg: 'rgba(16,185,129,0.15)', icon: '🎉' },
  'Rejected': { label: 'Rejected', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', icon: '❌' },
}

export default function ApplicationTracker({ availableResumes: propResumes }) {
  // Read real uploaded resumes from localStorage
  const [availableResumes, setAvailableResumes] = useState(() => {
    try {
      const savedMeta = localStorage.getItem('ai_placement_user_resumes_meta')
      if (savedMeta) {
        const parsed = JSON.parse(savedMeta)
        if (parsed && parsed.length > 0) {
          return parsed.map(r => r.name)
        }
      }
    } catch (e) {
      console.warn(e)
    }
    return propResumes || ['My-Uploaded-Resume.pdf', 'Java-Backend-Resume.pdf', 'FullStack-Resume.pdf']
  })

  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_placement_tracker_applications')
      if (saved) return JSON.parse(saved)
    } catch {
      // fallback
    }
    return [
      {
        id: 'app-1',
        company: 'Google India',
        role: 'Software Engineer Intern',
        platform: 'LinkedIn',
        resumeVersion: availableResumes[0] || 'My-Primary-Resume.pdf',
        dateApplied: '2026-08-20',
        status: 'Interview',
        salary: '₹1,00,000 / mo',
        location: 'Bengaluru',
        notes: 'Cleared resume screening on LinkedIn. Technical interview on Trees & DP scheduled.'
      },
      {
        id: 'app-2',
        company: 'Flipkart',
        role: 'Backend Java SDE',
        platform: 'Referral',
        resumeVersion: availableResumes[0] || 'My-Primary-Resume.pdf',
        dateApplied: '2026-08-22',
        status: 'Under Review',
        salary: '₹18 – 28 LPA',
        location: 'Bengaluru',
        notes: 'Employee referral submitted via alumni network.'
      }
    ]
  })

  const [filterStatus, setFilterStatus] = useState('All')
  const [filterPlatform, setFilterPlatform] = useState('All')
  const [filterResume, setFilterResume] = useState('All')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingApp, setEditingApp] = useState(null)

  const [form, setForm] = useState({
    company: '',
    role: '',
    platform: 'LinkedIn',
    resumeVersion: availableResumes[0] || 'My-Primary-Resume.pdf',
    dateApplied: new Date().toISOString().split('T')[0],
    status: 'Applied',
    salary: '',
    location: '',
    notes: ''
  })

  // Sync available resumes whenever localStorage updates
  useEffect(() => {
    try {
      const savedMeta = localStorage.getItem('ai_placement_user_resumes_meta')
      if (savedMeta) {
        const parsed = JSON.parse(savedMeta)
        if (parsed && parsed.length > 0) {
          setAvailableResumes(parsed.map(r => r.name))
        }
      }
    } catch (e) {
      console.warn(e)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('ai_placement_tracker_applications', JSON.stringify(applications))
  }, [applications])

  const handleOpenAdd = () => {
    setEditingApp(null)
    setForm({
      company: '',
      role: '',
      platform: 'LinkedIn',
      resumeVersion: availableResumes[0] || 'My-Primary-Resume.pdf',
      dateApplied: new Date().toISOString().split('T')[0],
      status: 'Applied',
      salary: '',
      location: '',
      notes: ''
    })
    setShowModal(true)
  }

  const handleEdit = (app) => {
    setEditingApp(app)
    setForm({ ...app })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this application record?')) {
      setApplications(prev => prev.filter(a => a.id !== id))
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) {
      alert('Please provide company name and role.')
      return
    }

    if (editingApp) {
      setApplications(prev => prev.map(a => a.id === editingApp.id ? { ...form, id: editingApp.id } : a))
    } else {
      const newApp = {
        ...form,
        id: `app-${Date.now()}`
      }
      setApplications(prev => [newApp, ...prev])
    }
    setShowModal(false)
  }

  const updateStatus = (id, newStatus) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a))
  }

  // Filtered lists
  const filtered = applications.filter(a => {
    const matchSearch = a.company.toLowerCase().includes(search.toLowerCase()) ||
                        a.role.toLowerCase().includes(search.toLowerCase()) ||
                        (a.notes || '').toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || a.status === filterStatus
    const matchPlatform = filterPlatform === 'All' || a.platform === filterPlatform
    const matchResume = filterResume === 'All' || a.resumeVersion === filterResume
    return matchSearch && matchStatus && matchPlatform && matchResume
  })

  // Statistics
  const totalApplied = applications.length
  const inReview = applications.filter(a => a.status === 'Under Review' || a.status === 'Applied').length
  const testsAndInterviews = applications.filter(a => a.status === 'OA / Test' || a.status === 'Interview').length
  const offers = applications.filter(a => a.status === 'Offer').length
  const linkedInCount = applications.filter(a => a.platform === 'LinkedIn').length

  // Resume usage distribution
  const resumeUsage = applications.reduce((acc, a) => {
    acc[a.resumeVersion] = (acc[a.resumeVersion] || 0) + 1
    return acc
  }, {})

  return (
    <div className="section-wrap" style={{ marginTop: 10 }}>
      {/* Header */}
      <div className="section-hero" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div className="section-hero-icon" style={{ background: 'linear-gradient(135deg,#0a66c2 0%,#7c3aed 100%)' }}>
            📊
          </div>
          <div>
            <h2 className="section-hero-title">Application & Resume Tracker</h2>
            <p className="section-hero-sub">
              Track companies applied on LinkedIn, Career Portals & Referrals with your real uploaded resume files.
            </p>
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          style={{ width: 'auto', padding: '11px 22px' }}
          onClick={handleOpenAdd}
        >
          ➕ Log Application
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon-box stat-icon-blue">📁</div>
          <div className="stat-value">{totalApplied}</div>
          <div className="stat-label">Total Applied</div>
          <div className="stat-hint">{linkedInCount} on LinkedIn</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-icon-orange">⏳</div>
          <div className="stat-value">{inReview}</div>
          <div className="stat-label">Active / In Review</div>
          <div className="stat-hint">Waiting response</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-icon-purple">🎤</div>
          <div className="stat-value">{testsAndInterviews}</div>
          <div className="stat-label">OAs & Interviews</div>
          <div className="stat-hint">Active rounds</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-icon-green">🎉</div>
          <div className="stat-value">{offers}</div>
          <div className="stat-label">Offers Received</div>
          <div className="stat-hint">Placement success!</div>
        </div>
      </div>

      {/* Resume Version Distribution Banner */}
      <div className="glass-card" style={{ padding: '18px 22px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 22 }}>📄</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Real Resume Usage Breakdown</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Track which of your uploaded resume versions gets the highest response rate</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {Object.entries(resumeUsage).map(([resName, count]) => (
            <div key={resName} style={{ background: 'var(--bg-input)', padding: '5px 12px', borderRadius: 20, fontSize: 12, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: 'var(--purple-light)', fontWeight: 600 }}>{resName}</span>
              <span className="badge badge-purple" style={{ fontSize: 10, padding: '1px 6px' }}>{count} apps</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="jobs-filters" style={{ marginBottom: 18 }}>
        <div className="input-wrapper" style={{ flex: 1, minWidth: 220 }}>
          <span className="input-icon">🔍</span>
          <input
            className="form-input"
            placeholder="Search company, role, or interview notes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {['All', 'Applied', 'Under Review', 'OA / Test', 'Interview', 'Offer'].map(st => (
            <button
              key={st}
              className={`filter-tab${filterStatus === st ? ' active' : ''}`}
              onClick={() => setFilterStatus(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Platform & Resume Filters Row */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
        <select 
          className="form-select" 
          style={{ width: 'auto', minWidth: 180, padding: '8px 36px 8px 14px', fontSize: 13 }}
          value={filterPlatform}
          onChange={e => setFilterPlatform(e.target.value)}
        >
          <option value="All">All Platforms</option>
          {PLATFORMS.map(p => <option key={p.id} value={p.id}>{p.icon} {p.label}</option>)}
        </select>

        <select 
          className="form-select" 
          style={{ width: 'auto', minWidth: 200, padding: '8px 36px 8px 14px', fontSize: 13 }}
          value={filterResume}
          onChange={e => setFilterResume(e.target.value)}
        >
          <option value="All">All Resume Versions</option>
          {availableResumes.map(r => <option key={r} value={r}>📄 {r}</option>)}
        </select>
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <div className="glass-card empty-state" style={{ padding: '50px 20px' }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>📭</div>
          <h3 style={{ color: 'var(--text-primary)', fontSize: 17, marginBottom: 6 }}>No applications found</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Log your job applications from LinkedIn or other portals to track pipeline.</p>
          <button className="btn btn-primary" style={{ marginTop: 16, width: 'auto' }} onClick={handleOpenAdd}>
            ➕ Add Your First Application
          </button>
        </div>
      ) : (
        <div className="jobs-list">
          {filtered.map(app => {
            const stConfig = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied']
            const plat = PLATFORMS.find(p => p.id === app.platform) || { icon: '💼', color: '#7c3aed' }

            return (
              <div className="job-card glass-card" key={app.id}>
                <div className="job-card-top">
                  <div className="job-logo" style={{ background: 'rgba(255,255,255,0.06)', fontSize: 24 }}>
                    {plat.icon}
                  </div>

                  <div className="job-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span className="job-company" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
                        {app.company}
                      </span>
                      <span className="badge" style={{ background: plat.color + '22', color: plat.color, border: `1px solid ${plat.color}44`, fontSize: 11 }}>
                        {plat.icon} {app.platform}
                      </span>
                      <span className="badge" style={{ background: 'rgba(124,58,237,0.12)', color: 'var(--purple-light)', fontSize: 11 }}>
                        📄 {app.resumeVersion}
                      </span>
                    </div>

                    <div className="job-role" style={{ marginTop: 4 }}>{app.role}</div>

                    <div className="job-meta" style={{ marginTop: 6 }}>
                      {app.location && <span>📍 {app.location}</span>}
                      {app.salary && <span>💰 {app.salary}</span>}
                      <span>📅 Applied: {app.dateApplied}</span>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div style={{ textAlign: 'right' }}>
                    <select
                      className="form-select"
                      style={{
                        width: 'auto',
                        padding: '6px 30px 6px 12px',
                        fontSize: 12,
                        fontWeight: 700,
                        background: stConfig.bg,
                        color: stConfig.color,
                        borderColor: stConfig.color + '55',
                        borderRadius: 20
                      }}
                      value={app.status}
                      onChange={e => updateStatus(app.id, e.target.value)}
                    >
                      {Object.keys(STATUS_CONFIG).map(st => (
                        <option key={st} value={st}>{STATUS_CONFIG[st].icon} {STATUS_CONFIG[st].label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes & Actions */}
                {app.notes && (
                  <div style={{ background: 'rgba(0,0,0,0.25)', padding: '10px 14px', borderRadius: 'var(--r-sm)', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, borderLeft: `3px solid ${stConfig.color}` }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Notes: </span> {app.notes}
                  </div>
                )}

                <div className="job-actions" style={{ justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                  <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: 12 }} onClick={() => handleEdit(app)}>
                    ✏️ Edit
                  </button>
                  <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => handleDelete(app.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal Add / Edit */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
        }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: 560, padding: 32, animation: 'slideUp 0.3s ease', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, fontFamily: 'var(--font-heading)' }}>
                {editingApp ? '✏️ Edit Application' : '📝 Log New Job Application'}
              </h3>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">🏢 Company Name *</label>
                <input
                  className="form-input"
                  required
                  placeholder="e.g. Google India, Flipkart, Microsoft"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">💼 Position / Role *</label>
                <input
                  className="form-input"
                  required
                  placeholder="e.g. Java Backend Engineer, React Developer"
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                />
              </div>

              <div className="profile-grid" style={{ marginBottom: 14 }}>
                <div className="form-group">
                  <label className="form-label">🌐 Application Platform</label>
                  <select
                    className="form-select"
                    value={form.platform}
                    onChange={e => setForm({ ...form, platform: e.target.value })}
                  >
                    {PLATFORMS.map(p => <option key={p.id} value={p.id}>{p.icon} {p.label}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">📄 Real Resume Version Sent</label>
                  <select
                    className="form-select"
                    value={form.resumeVersion}
                    onChange={e => setForm({ ...form, resumeVersion: e.target.value })}
                  >
                    {availableResumes.map(r => <option key={r} value={r}>📄 {r}</option>)}
                  </select>
                </div>
              </div>

              <div className="profile-grid" style={{ marginBottom: 14 }}>
                <div className="form-group">
                  <label className="form-label">📅 Date Applied</label>
                  <input
                    type="date"
                    className="form-input"
                    value={form.dateApplied}
                    onChange={e => setForm({ ...form, dateApplied: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">🔄 Current Status</label>
                  <select
                    className="form-select"
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                  >
                    {Object.keys(STATUS_CONFIG).map(st => (
                      <option key={st} value={st}>{STATUS_CONFIG[st].icon} {STATUS_CONFIG[st].label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="profile-grid" style={{ marginBottom: 14 }}>
                <div className="form-group">
                  <label className="form-label">💰 Salary / Package (Optional)</label>
                  <input
                    className="form-input"
                    placeholder="e.g. ₹18 LPA, ₹80k/mo"
                    value={form.salary}
                    onChange={e => setForm({ ...form, salary: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">📍 Location (Optional)</label>
                  <input
                    className="form-input"
                    placeholder="e.g. Bengaluru, Hyderabad, Remote"
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">📝 Notes / Recruiter Contact / Round Updates</label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="e.g. Applied via LinkedIn Easy Apply. Technical interview scheduled."
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ width: 'auto', minWidth: 140 }}>
                  {editingApp ? '💾 Save Changes' : '➕ Save Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
