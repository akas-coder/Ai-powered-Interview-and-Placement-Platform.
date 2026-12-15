import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

export default function AdminDashboard() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  // Retrieve Admin's specific College & Branch credentials from session
  const [adminData, setAdminData] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_placement_admin_session')
      if (saved) return JSON.parse(saved)
    } catch (e) {
      console.warn(e)
    }
    return {
      adminName: 'Prof. Rajesh Sharma',
      designation: 'Department Placement Coordinator',
      collegeName: 'Indian Institute of Technology, Bombay (IITB)',
      branch: 'Computer Science',
      email: 'tpo.cs@iitb.ac.in'
    }
  })

  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackSaved, setFeedbackSaved] = useState(false)

  // Fetch real registered students from Backend DB and sync with Real Registry
  const fetchRealBranchStudents = async () => {
    setLoading(true)
    let combinedList = []

    // 1. Try fetching real students from Backend API
    try {
      const res = await api.get('/admin/students', {
        params: {
          college: adminData.collegeName,
          branch: adminData.branch
        }
      })
      if (res.data && Array.isArray(res.data)) {
        combinedList = res.data.map(p => ({
          id: `st-${p.id}`,
          fullName: p.fullName || 'Registered Student',
          email: p.email || '',
          phone: p.phone || '',
          college: p.college || adminData.collegeName,
          branch: p.branch || adminData.branch,
          year: p.year || '4th Year (2026 Batch)',
          cgpa: p.cgpa || 8.5,
          readinessScore: Math.round(p.readinessScore || 78),
          atsScore: 85,
          skills: p.skills ? p.skills.split(',').map(s => s.trim()) : ['Java', 'SQL', 'Data Structures', 'Git'],
          linkedin: p.linkedin || '',
          github: p.github || '',
          activeResume: p.resumePath || 'Student-Resume.pdf',
          testsTaken: 2,
          testAvg: '80%',
          mockInterviewScore: '7.6/10',
          appliedCompanies: [],
          placementStatus: 'Active Candidate',
          facultyFeedback: ''
        }))
      }
    } catch (e) {
      console.warn('Backend query error, checking local student registry:', e)
    }

    // 2. Read from real student registry saved during actual registration
    try {
      const savedRealStudents = localStorage.getItem('ai_placement_real_registered_students')
      if (savedRealStudents) {
        const localList = JSON.parse(savedRealStudents)
        localList.forEach(loc => {
          if (!combinedList.some(c => c.email === loc.email)) {
            combinedList.push(loc)
          }
        })
      }
    } catch (e) {
      console.warn('Could not read real students registry:', e)
    }

    // Filter strictly for the logged in Admin's College and Branch
    const branchScoped = combinedList.filter(s => {
      const col = (s.college || '').toLowerCase().split('(')[0].trim()
      const targetCol = (adminData.collegeName || '').toLowerCase().split('(')[0].trim()
      const matchCollege = !targetCol || col.includes(targetCol) || targetCol.includes(col)
      const matchBranch = (s.branch || '').toLowerCase() === (adminData.branch || '').toLowerCase()
      return matchCollege && matchBranch
    })

    setStudents(branchScoped)
    setLoading(false)
  }

  useEffect(() => {
    fetchRealBranchStudents()
  }, [adminData])

  // Save student updates (feedback, notes)
  const handleSaveFeedback = () => {
    if (!selectedStudent) return
    const updated = students.map(st => 
      st.id === selectedStudent.id ? { ...st, facultyFeedback: feedbackText } : st
    )
    setStudents(updated)
    setSelectedStudent(prev => ({ ...prev, facultyFeedback: feedbackText }))
    
    try {
      const existing = localStorage.getItem('ai_placement_real_registered_students')
      if (existing) {
        const fullList = JSON.parse(existing)
        const updatedFull = fullList.map(s => s.email === selectedStudent.email ? { ...s, facultyFeedback: feedbackText } : s)
        localStorage.setItem('ai_placement_real_registered_students', JSON.stringify(updatedFull))
      }
    } catch (e) {
      console.warn(e)
    }

    setFeedbackSaved(true)
    setTimeout(() => setFeedbackSaved(false), 3000)
  }

  // Branch statistics calculations based strictly on real registered students
  const totalInBranch = students.length
  const avgReadiness = totalInBranch > 0 
    ? Math.round(students.reduce((acc, s) => acc + (s.readinessScore || 75), 0) / totalInBranch)
    : 0
  const placedCount = students.filter(s => (s.placementStatus || '').toLowerCase().includes('placed')).length
  const activeInterviewsCount = students.filter(s => (s.placementStatus || '').toLowerCase().includes('interview') || (s.placementStatus || '').toLowerCase().includes('shortlisted')).length
  const atRiskCount = students.filter(s => (s.readinessScore || 0) < 65).length

  // Filter student list
  const filteredStudents = students.filter(s => {
    const q = search.toLowerCase()
    const matchSearch = (s.fullName || '').toLowerCase().includes(q) ||
                        (s.rollNo || '').toLowerCase().includes(q) ||
                        (s.email || '').toLowerCase().includes(q) ||
                        (Array.isArray(s.skills) ? s.skills.some(skill => skill.toLowerCase().includes(q)) : (s.skills || '').toLowerCase().includes(q))
    const statusStr = (s.placementStatus || '').toLowerCase()
    const matchStatus = statusFilter === 'All' ||
      (statusFilter === 'Placed' && statusStr.includes('placed')) ||
      (statusFilter === 'Interviewing' && (statusStr.includes('interview') || statusStr.includes('shortlisted'))) ||
      (statusFilter === 'Needs Help' && (s.readinessScore || 0) < 65) ||
      (statusFilter === 'Active' && statusStr.includes('active'))
    return matchSearch && matchStatus
  })

  const getStatusBadge = (status = '') => {
    const s = status.toLowerCase()
    if (s.includes('placed')) return 'badge-green'
    if (s.includes('interview') || s.includes('shortlisted')) return 'badge-purple'
    if (s.includes('needs')) return 'badge-orange'
    return 'badge-blue'
  }

  const handleAdminLogout = () => {
    localStorage.removeItem('ai_placement_admin_session')
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="dashboard-layout" style={{ background: '#f8fafc' }}>
      
      {/* ── ADMIN SIDEBAR ────────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon" style={{ background: '#0a66c2' }}>🏫</div>
          <div>
            <div className="sidebar-logo-text">TPO Admin Portal</div>
            <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>DEPARTMENT ACCESS</div>
          </div>
        </div>

        <div style={{ background: '#eff6ff', padding: '12px 14px', borderRadius: 'var(--r-md)', border: '1px solid #bfdbfe', marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#1d4ed8', textTransform: 'uppercase', marginBottom: 2 }}>
            Logged In Institution:
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }}>
            {adminData.collegeName}
          </div>
          <div style={{ fontSize: 12, color: '#0a66c2', fontWeight: 700, marginTop: 4 }}>
            🎓 Department of {adminData.branch}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-label">Department Actions</div>
          <button className="sidebar-link active" style={{ background: '#eff6ff', color: '#0a66c2', fontWeight: 700 }}>
            <span className="sidebar-link-icon">👥</span>
            <span className="sidebar-link-label">{adminData.branch} Students</span>
          </button>
          <button className="sidebar-link" onClick={() => fetchRealBranchStudents()}>
            <span className="sidebar-link-icon">🔄</span>
            <span className="sidebar-link-label">Refresh Student Roster</span>
          </button>
          <button className="sidebar-link" onClick={() => navigate('/dashboard')}>
            <span className="sidebar-link-icon">👤</span>
            <span className="sidebar-link-label">Student Placement View</span>
          </button>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar" style={{ background: '#0a66c2' }}>
              {(adminData.adminName || 'A').charAt(0)}
            </div>
            <div>
              <div className="sidebar-user-name">{adminData.adminName}</div>
              <div className="sidebar-user-role">{adminData.designation}</div>
            </div>
          </div>
          <button className="sidebar-link btn-danger" onClick={handleAdminLogout} style={{ color: '#dc2626' }}>
            <span className="sidebar-link-icon">🚪</span>
            <span className="sidebar-link-label">Admin Logout</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN ADMIN WORKSPACE ─────────────────────────────── */}
      <main className="main-content">
        
        {/* Top Header Card */}
        <div className="glass-card" style={{ padding: '22px 28px', marginBottom: 24, borderLeft: '5px solid #0a66c2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-purple" style={{ fontSize: 12 }}>Department Placement Dashboard</span>
                <span className="badge badge-green">Real-time Student Registry</span>
              </div>
              <h1 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: '6px 0 2px' }}>
                {adminData.collegeName}
              </h1>
              <p style={{ fontSize: 14, color: '#475569', margin: 0 }}>
                Monitoring all enrolled students in the <b>Department of {adminData.branch}</b>.
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, color: '#64748b' }}>Admin In-Charge:</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>{adminData.adminName}</div>
              <div style={{ fontSize: 12, color: '#0a66c2' }}>{adminData.email}</div>
            </div>
          </div>
        </div>

        {/* ── BRANCH PLACEMENT ANALYTICS ─────────────────────── */}
        <div className="section-header">
          <h2 className="section-title">📊 {adminData.branch} Placement Readiness & Metrics</h2>
        </div>

        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon-box stat-icon-blue">👥</div>
            <div className="stat-value">{totalInBranch}</div>
            <div className="stat-label">Registered Students</div>
            <div className="stat-hint">{adminData.branch} Department</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box stat-icon-green">🎯</div>
            <div className="stat-value" style={{ color: '#16a34a' }}>{avgReadiness}%</div>
            <div className="stat-label">Branch Avg Readiness</div>
            <div className="stat-hint">Across tests, mock & resume</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box stat-icon-green">🎉</div>
            <div className="stat-value" style={{ color: '#16a34a' }}>{placedCount}</div>
            <div className="stat-label">Students Placed</div>
            <div className="stat-hint">{totalInBranch > 0 ? Math.round((placedCount/totalInBranch)*100) : 0}% Placement Rate</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box stat-icon-purple">🎤</div>
            <div className="stat-value" style={{ color: '#0a66c2' }}>{activeInterviewsCount}</div>
            <div className="stat-label">In Active Rounds</div>
            <div className="stat-hint">OAs & Technical Interviews</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-box stat-icon-orange">⚠️</div>
            <div className="stat-value" style={{ color: '#d97706' }}>{atRiskCount}</div>
            <div className="stat-label">Needs Advisory</div>
            <div className="stat-hint">Readiness Score &lt; 65%</div>
          </div>
        </div>

        {/* ── SEARCH & FILTER CONTROLS ────────────────────────── */}
        <div className="jobs-filters" style={{ marginBottom: 16 }}>
          <div className="input-wrapper" style={{ flex: 1, minWidth: 260 }}>
            <span className="input-icon">🔍</span>
            <input
              className="form-input"
              placeholder={`Search ${adminData.branch} students by name, email, or skills (e.g. Java, Python, React)...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {['All', 'Placed', 'Interviewing', 'Active', 'Needs Help'].map(tab => (
              <button
                key={tab}
                className={`filter-tab${statusFilter === tab ? ' active' : ''}`}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="jobs-stats-row">
          <span>Showing <b>{filteredStudents.length}</b> registered students in <b>{adminData.branch}</b></span>
          {statusFilter !== 'All' && <span>Filter: <b>{statusFilter}</b></span>}
        </div>

        {/* ── BRANCH STUDENT ROSTER TABLE (REAL STUDENTS ONLY) ── */}
        {loading ? (
          <div className="glass-card" style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto 12px' }} />
            <p style={{ color: '#64748b', fontSize: 14 }}>Loading registered students from department database…</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="glass-card" style={{ padding: '54px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🎓</div>
            <h3 style={{ color: '#0f172a', fontSize: 18, marginBottom: 6 }}>
              No students registered yet for Department of {adminData.branch}
            </h3>
            <p style={{ color: '#64748b', fontSize: 14, maxWidth: 540, margin: '0 auto 16px' }}>
              As students sign up for <b>{adminData.collegeName}</b> under the <b>{adminData.branch}</b> department, their profiles, resumes, and test scores will automatically appear here in real time.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/register')}
              >
                ➕ Register a Test Student Account
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => fetchRealBranchStudents()}
              >
                🔄 Refresh Roster
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-card results-table-card" style={{ marginBottom: 28 }}>
            <table className="results-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Contact Email & Phone</th>
                  <th>Academic Year</th>
                  <th>CGPA</th>
                  <th>Readiness %</th>
                  <th>ATS Resume</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr
                    key={student.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setSelectedStudent(student)
                      setFeedbackText(student.facultyFeedback || '')
                    }}
                  >
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: '50%',
                          background: '#eff6ff', color: '#0a66c2',
                          fontWeight: 800, fontSize: 13,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          border: '1px solid #bfdbfe'
                        }}>
                          {(student.fullName || 'S').charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: '#0f172a' }}>{student.fullName}</div>
                          <div style={{ fontSize: 11.5, color: '#64748b' }}>{student.activeResume || 'Uploaded PDF'}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{student.email}</div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>{student.phone || 'Phone not set'}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{student.year || '4th Year'}</div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>{student.cgpa || 8.5}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 800, color: (student.readinessScore || 78) >= 80 ? '#16a34a' : '#d97706', fontSize: 14 }}>
                        {student.readinessScore || 78}%
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-blue" style={{ fontSize: 11 }}>
                        {student.atsScore || 85}% ATS
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadge(student.placementStatus || 'Active Candidate')}`}>
                        {student.placementStatus || 'Active Candidate'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '6px 12px', fontSize: 12 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedStudent(student)
                          setFeedbackText(student.facultyFeedback || '')
                        }}
                      >
                        👁️ Monitor Dossier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ── DETAILED STUDENT MONITORING MODAL ────────────────── */}
        {selectedStudent && (
          <div
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
            }}
          >
            <div
              className="glass-card"
              style={{
                width: '100%', maxWidth: 820, maxHeight: '92vh', overflowY: 'auto',
                padding: 28, background: '#ffffff', borderRadius: 'var(--r-xl)',
                animation: 'slideUp 0.25s ease'
              }}
            >
              {/* Modal Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #e2e8f0', paddingBottom: 16, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: '#0a66c2', color: '#fff', fontSize: 22, fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {(selectedStudent.fullName || 'S').charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {selectedStudent.fullName}
                    </h3>
                    <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
                      🎓 <b>Department of {adminData.branch}</b> ({selectedStudent.year || '4th Year'}) • {adminData.collegeName}
                    </div>
                  </div>
                </div>

                <button className="btn btn-ghost" style={{ fontSize: 20, padding: '4px 10px' }} onClick={() => setSelectedStudent(null)}>
                  ✕
                </button>
              </div>

              {/* Metric Cards */}
              <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
                <div className="stat-card" style={{ padding: 12 }}>
                  <div className="stat-value" style={{ fontSize: 22, color: '#16a34a' }}>{selectedStudent.readinessScore || 78}%</div>
                  <div className="stat-label" style={{ fontSize: 11 }}>Readiness Score</div>
                </div>

                <div className="stat-card" style={{ padding: 12 }}>
                  <div className="stat-value" style={{ fontSize: 22, color: '#0a66c2' }}>{selectedStudent.atsScore || 85}%</div>
                  <div className="stat-label" style={{ fontSize: 11 }}>ATS Resume Score</div>
                </div>

                <div className="stat-card" style={{ padding: 12 }}>
                  <div className="stat-value" style={{ fontSize: 22 }}>{selectedStudent.cgpa || 8.5}</div>
                  <div className="stat-label" style={{ fontSize: 11 }}>CGPA</div>
                </div>

                <div className="stat-card" style={{ padding: 12 }}>
                  <div className="stat-value" style={{ fontSize: 22, color: '#d97706' }}>{selectedStudent.appliedCompanies?.length || 0}</div>
                  <div className="stat-label" style={{ fontSize: 11 }}>Companies Applied</div>
                </div>
              </div>

              {/* Contact Information & Links */}
              <div style={{ background: '#f8fafc', padding: 16, borderRadius: 'var(--r-md)', border: '1px solid #e2e8f0', marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                  Candidate Contacts & Profiles:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13.5 }}>
                  <div>📧 <b>Email:</b> <a href={`mailto:${selectedStudent.email}`}>{selectedStudent.email}</a></div>
                  <div>📱 <b>Phone:</b> {selectedStudent.phone || 'Not provided'}</div>
                  <div>💼 <b>LinkedIn:</b> {selectedStudent.linkedin ? <a href={selectedStudent.linkedin} target="_blank" rel="noreferrer">{selectedStudent.linkedin}</a> : <span style={{ color: '#94a3b8' }}>Not linked</span>}</div>
                  <div>💻 <b>GitHub:</b> {selectedStudent.github ? <a href={selectedStudent.github} target="_blank" rel="noreferrer">{selectedStudent.github}</a> : <span style={{ color: '#94a3b8' }}>Not linked</span>}</div>
                </div>
              </div>

              {/* Technical Skills */}
              <div style={{ marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                  Candidate Technical Skills:
                </h4>
                <div className="skills-tags">
                  {(Array.isArray(selectedStudent.skills) ? selectedStudent.skills : (selectedStudent.skills || 'Java, SQL, Data Structures, Git').split(',')).map((s, idx) => (
                    <span key={idx} className="skill-tag" style={{ background: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }}>
                      {typeof s === 'string' ? s.trim() : s}
                    </span>
                  ))}
                </div>
              </div>

              {/* TPO / Faculty Advisory Feedback Box */}
              <div style={{ background: '#fffbeb', padding: 18, borderRadius: 'var(--r-md)', border: '1px solid #fde68a', marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#b45309', marginBottom: 8 }}>
                  ✍️ Faculty Placement Advisory & Recommendations:
                </h4>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Enter placement advisory remarks, recommended coding practice, or interview feedback for this student..."
                  value={feedbackText}
                  onChange={e => setFeedbackText(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                  <span style={{ fontSize: 12, color: feedbackSaved ? '#16a34a' : '#64748b', fontWeight: 600 }}>
                    {feedbackSaved ? '✅ Feedback saved to student dossier!' : 'Feedback is visible to placement committee.'}
                  </span>
                  <button className="btn btn-primary" style={{ padding: '6px 16px', fontSize: 12 }} onClick={handleSaveFeedback}>
                    💾 Save Advisory Remark
                  </button>
                </div>
              </div>

              {/* Modal Footer */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 12, borderTop: '1px solid #e2e8f0' }}>
                <button className="btn btn-secondary" onClick={() => setSelectedStudent(null)}>
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
