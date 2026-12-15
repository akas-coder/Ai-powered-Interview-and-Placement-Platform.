import { useState, useEffect } from 'react'
import api from '../../api/axios'

const SAMPLE_COLLEGES = [
  {
    name: 'Indian Institute of Technology, Bombay (IITB)',
    totalStudents: 142,
    branches: ['Computer Science', 'Electrical', 'Mechanical', 'Chemical']
  },
  {
    name: 'National Institute of Technology, Trichy (NITT)',
    totalStudents: 118,
    branches: ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Mechanical']
  },
  {
    name: 'Delhi Technological University (DTU)',
    totalStudents: 96,
    branches: ['Computer Science', 'Information Technology', 'Software Engineering', 'Electronics']
  },
  {
    name: 'Vellore Institute of Technology (VIT)',
    totalStudents: 230,
    branches: ['Computer Science', 'Information Technology', 'Electronics & Communication']
  }
]

const SAMPLE_STUDENTS = [
  {
    id: 1,
    fullName: 'Akash Rauniyar',
    email: 'akash.rauniyar144@gmail.com',
    phone: '+91 98765 43210',
    college: 'Indian Institute of Technology, Bombay (IITB)',
    branch: 'Computer Science',
    year: '4th Year',
    cgpa: 8.8,
    readinessScore: 86,
    atsScore: 88,
    skills: 'Java, Spring Boot, React, SQL, Kafka, Docker',
    linkedin: 'https://linkedin.com/in/akash-rauniyar',
    github: 'https://github.com/akashrauniyar',
    resumeName: 'Akash-Java-FullStack-2026.pdf',
    appliedCount: 4,
    testsTaken: 3,
    interviewScore: '7.8/10',
    placementStatus: 'Shortlisted'
  },
  {
    id: 2,
    fullName: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43211',
    college: 'Indian Institute of Technology, Bombay (IITB)',
    branch: 'Computer Science',
    year: '4th Year',
    cgpa: 9.2,
    readinessScore: 92,
    atsScore: 94,
    skills: 'Python, PyTorch, C++, Machine Learning, FastApi',
    linkedin: 'https://linkedin.com/in/priya-sharma',
    github: 'https://github.com/priyasharma',
    resumeName: 'Priya-AI-ML-Resume.pdf',
    appliedCount: 5,
    testsTaken: 4,
    interviewScore: '8.5/10',
    placementStatus: 'Placed (Google India)'
  },
  {
    id: 3,
    fullName: 'Rohan Gupta',
    email: 'rohan.gupta@example.com',
    phone: '+91 98765 43212',
    college: 'Indian Institute of Technology, Bombay (IITB)',
    branch: 'Computer Science',
    year: '4th Year',
    cgpa: 7.9,
    readinessScore: 74,
    atsScore: 78,
    skills: 'React, TypeScript, Next.js, Node.js, CSS-in-JS',
    linkedin: 'https://linkedin.com/in/rohan-gupta',
    github: 'https://github.com/rohangupta',
    resumeName: 'Rohan-Frontend-React.pdf',
    appliedCount: 3,
    testsTaken: 2,
    interviewScore: '6.5/10',
    placementStatus: 'Active Candidate'
  },
  {
    id: 4,
    fullName: 'Sneha Patel',
    email: 'sneha.patel@example.com',
    phone: '+91 98765 43213',
    college: 'Indian Institute of Technology, Bombay (IITB)',
    branch: 'Electrical',
    year: '4th Year',
    cgpa: 8.4,
    readinessScore: 80,
    atsScore: 82,
    skills: 'C++, Embedded Systems, IoT, Python, Verilog',
    linkedin: 'https://linkedin.com/in/sneha-patel',
    github: 'https://github.com/snehapatel',
    resumeName: 'Sneha-Embedded-Systems.pdf',
    appliedCount: 2,
    testsTaken: 2,
    interviewScore: '7.0/10',
    placementStatus: 'Active Candidate'
  },
  {
    id: 5,
    fullName: 'Aditya Verma',
    email: 'aditya.verma@example.com',
    phone: '+91 98765 43214',
    college: 'National Institute of Technology, Trichy (NITT)',
    branch: 'Computer Science',
    year: '4th Year',
    cgpa: 8.6,
    readinessScore: 84,
    atsScore: 85,
    skills: 'Java, Spring Boot, Kubernetes, AWS, PostgreSQL',
    linkedin: 'https://linkedin.com/in/aditya-verma',
    github: 'https://github.com/adityaverma',
    resumeName: 'Aditya-Cloud-Backend.pdf',
    appliedCount: 4,
    testsTaken: 3,
    interviewScore: '7.4/10',
    placementStatus: 'Interview Round 2'
  }
]

export default function AdminStudentDirectory() {
  const [colleges, setColleges] = useState(SAMPLE_COLLEGES)
  const [selectedCollege, setSelectedCollege] = useState('Indian Institute of Technology, Bombay (IITB)')
  const [selectedBranch, setSelectedBranch] = useState('Computer Science')
  const [selectedYear, setSelectedYear] = useState('All Years')
  const [search, setSearch] = useState('')
  const [selectedStudentDossier, setSelectedStudentDossier] = useState(null)
  const [loading, setLoading] = useState(false)

  // Fetch real colleges from backend if available
  useEffect(() => {
    api.get('/admin/colleges')
      .then(res => {
        if (res.data && res.data.length > 0) {
          setColleges(res.data)
          if (!selectedCollege) {
            setSelectedCollege(res.data[0].name)
          }
        }
      })
      .catch(() => {
        // Fallback to sample colleges
      })
  }, [])

  const currentCollegeObj = colleges.find(c => c.name === selectedCollege) || colleges[0]
  const availableBranches = currentCollegeObj?.branches || ['Computer Science', 'Information Technology', 'Electrical', 'Mechanical']

  // Filter students based on 3-tier hierarchy: College -> Branch -> Year -> Search
  const filteredStudents = SAMPLE_STUDENTS.filter(st => {
    const matchCollege = !selectedCollege || st.college.toLowerCase().includes(selectedCollege.toLowerCase().split('(')[0].trim().toLowerCase())
    const matchBranch = selectedBranch === 'All Branches' || st.branch === selectedBranch
    const matchYear = selectedYear === 'All Years' || st.year === selectedYear
    const q = search.toLowerCase()
    const matchSearch = !q || st.fullName.toLowerCase().includes(q) || st.email.toLowerCase().includes(q) || st.skills.toLowerCase().includes(q)
    return matchCollege && matchBranch && matchYear && matchSearch
  })

  const getStatusBadge = (status) => {
    if (status.includes('Placed')) return 'badge-green'
    if (status.includes('Shortlisted') || status.includes('Interview')) return 'badge-purple'
    return 'badge-blue'
  }

  return (
    <div className="section-wrap">
      {/* Header */}
      <div className="section-hero" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="section-hero-icon" style={{ background: '#eff6ff', color: '#0a66c2' }}>
            🏫
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h2 className="section-hero-title">TPO & Admin Student Directory</h2>
              <span className="badge badge-purple">College & Branch Hierarchy</span>
            </div>
            <p className="section-hero-sub">
              Access student credentials, ATS scores, resumes, and placement applications by College and Department.
            </p>
          </div>
        </div>
      </div>

      {/* ── STEP 1: SELECT COLLEGE ─────────────────────────── */}
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.04em' }}>
            🏛️ Step 1: Select College / Institution ({colleges.length}):
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
          {colleges.map((col) => {
            const isSelected = selectedCollege === col.name
            return (
              <div
                key={col.name}
                style={{
                  padding: '14px 18px',
                  background: isSelected ? '#eff6ff' : '#ffffff',
                  border: isSelected ? '2px solid #0a66c2' : '1px solid #e2e8f0',
                  borderRadius: 'var(--r-md)',
                  cursor: 'pointer',
                  transition: 'var(--ease)'
                }}
                onClick={() => {
                  setSelectedCollege(col.name)
                  setSelectedBranch(col.branches?.[0] || 'Computer Science')
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: isSelected ? '#0a66c2' : '#0f172a', marginBottom: 4 }}>
                  {col.name}
                </div>
                <div style={{ display: 'flex', gap: 10, fontSize: 12, color: '#64748b' }}>
                  <span>👥 {col.totalStudents || 100}+ Registered Students</span>
                  <span>📚 {col.branches?.length || 4} Branches</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── STEP 2: SELECT BRANCH & BATCH ──────────────────── */}
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: 18, borderLeft: '4px solid #0a66c2' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 6 }}>
              🎓 Step 2: Select Branch / Department:
            </div>
            <div className="filter-tabs">
              <button
                className={`filter-tab${selectedBranch === 'All Branches' ? ' active' : ''}`}
                onClick={() => setSelectedBranch('All Branches')}
              >
                All Departments
              </button>
              {availableBranches.map(br => (
                <button
                  key={br}
                  className={`filter-tab${selectedBranch === br ? ' active' : ''}`}
                  onClick={() => setSelectedBranch(br)}
                >
                  {br}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>Batch Year:</span>
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: 150, padding: '6px 30px 6px 10px', fontSize: 13 }}
              value={selectedYear}
              onChange={e => setSelectedYear(e.target.value)}
            >
              <option value="All Years">All Batches</option>
              <option value="4th Year">4th Year (2026 Batch)</option>
              <option value="3rd Year">3rd Year (2027 Batch)</option>
              <option value="2nd Year">2nd Year (2028 Batch)</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── STEP 3: SEARCH & STUDENT ROSTER TABLE ──────────── */}
      <div className="jobs-filters" style={{ marginBottom: 14 }}>
        <div className="input-wrapper" style={{ flex: 1, minWidth: 260 }}>
          <span className="input-icon">🔍</span>
          <input
            className="form-input"
            placeholder={`Search students in ${selectedCollege.split('(')[0]} (${selectedBranch}) by name, roll no, or skills...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="jobs-stats-row">
        <span>Displaying: <b>{filteredStudents.length}</b> Students</span>
        <span>College: <b style={{ color: '#0a66c2' }}>{selectedCollege}</b></span>
        <span>Branch: <b>{selectedBranch}</b></span>
      </div>

      {/* Students Table */}
      <div className="glass-card results-table-card">
        <table className="results-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Contact Info</th>
              <th>Branch / Year</th>
              <th>CGPA</th>
              <th>Readiness Score</th>
              <th>ATS Score</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '36px 20px', color: '#64748b' }}>
                  No students found matching your filters.
                </td>
              </tr>
            ) : (
              filteredStudents.map(student => (
                <tr key={student.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedStudentDossier(student)}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: '#eff6ff', color: '#0a66c2',
                        fontWeight: 800, fontSize: 13,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: '1px solid #bfdbfe'
                      }}>
                        {student.fullName.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>{student.fullName}</div>
                        <div style={{ fontSize: 11.5, color: '#64748b' }}>{student.resumeName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5, color: '#0f172a' }}>{student.email}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{student.phone}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{student.branch}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{student.year}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{student.cgpa}</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 800, color: '#16a34a', fontSize: 14 }}>
                      {student.readinessScore}%
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-blue">
                      {student.atsScore}% ATS
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadge(student.placementStatus)}`}>
                      {student.placementStatus}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-primary"
                      style={{ padding: '5px 12px', fontSize: 12 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedStudentDossier(student)
                      }}
                    >
                      👁️ View Dossier
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── STEP 4: STUDENT COMPLETE DOSSIER MODAL ─────────── */}
      {selectedStudentDossier && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16
          }}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: 780,
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 28,
              background: '#ffffff',
              borderRadius: 'var(--r-xl)',
              animation: 'slideUp 0.25s ease'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #e2e8f0', paddingBottom: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: '#0a66c2', color: '#fff',
                  fontSize: 20, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {selectedStudentDossier.fullName.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {selectedStudentDossier.fullName}
                  </h3>
                  <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
                    🎓 {selectedStudentDossier.college} • <b>{selectedStudentDossier.branch}</b> ({selectedStudentDossier.year})
                  </div>
                </div>
              </div>

              <button
                className="btn btn-ghost"
                style={{ fontSize: 20, padding: '4px 10px' }}
                onClick={() => setSelectedStudentDossier(null)}
              >
                ✕
              </button>
            </div>

            {/* Performance Stats Grid */}
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
              <div className="stat-card" style={{ padding: 12 }}>
                <div className="stat-value" style={{ fontSize: 22, color: '#16a34a' }}>{selectedStudentDossier.readinessScore}%</div>
                <div className="stat-label" style={{ fontSize: 11 }}>Readiness Score</div>
              </div>

              <div className="stat-card" style={{ padding: 12 }}>
                <div className="stat-value" style={{ fontSize: 22, color: '#0a66c2' }}>{selectedStudentDossier.atsScore}%</div>
                <div className="stat-label" style={{ fontSize: 11 }}>ATS Resume Score</div>
              </div>

              <div className="stat-card" style={{ padding: 12 }}>
                <div className="stat-value" style={{ fontSize: 22 }}>{selectedStudentDossier.cgpa}</div>
                <div className="stat-label" style={{ fontSize: 11 }}>Cumulative CGPA</div>
              </div>

              <div className="stat-card" style={{ padding: 12 }}>
                <div className="stat-value" style={{ fontSize: 22, color: '#d97706' }}>{selectedStudentDossier.appliedCount}</div>
                <div className="stat-label" style={{ fontSize: 11 }}>Companies Applied</div>
              </div>
            </div>

            {/* Contact & Social Portfolios */}
            <div style={{ background: '#f8fafc', padding: 16, borderRadius: 'var(--r-md)', border: '1px solid #e2e8f0', marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                Contact & Portfolios:
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13.5 }}>
                <div>📧 <b>Email:</b> <a href={`mailto:${selectedStudentDossier.email}`}>{selectedStudentDossier.email}</a></div>
                <div>📱 <b>Phone:</b> {selectedStudentDossier.phone}</div>
                <div>💼 <b>LinkedIn:</b> <a href={selectedStudentDossier.linkedin} target="_blank" rel="noreferrer">{selectedStudentDossier.linkedin}</a></div>
                <div>💻 <b>GitHub:</b> <a href={selectedStudentDossier.github} target="_blank" rel="noreferrer">{selectedStudentDossier.github}</a></div>
              </div>
            </div>

            {/* Technical Skills */}
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                Technical Skills & Frameworks:
              </h4>
              <div className="skills-tags">
                {selectedStudentDossier.skills.split(',').map(s => (
                  <span key={s.trim()} className="skill-tag" style={{ background: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }}>
                    {s.trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume File Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0fdf4', padding: '14px 18px', borderRadius: 'var(--r-md)', border: '1px solid #bbf7d0', marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 24 }}>📄</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#15803d', fontSize: 14 }}>{selectedStudentDossier.resumeName}</div>
                  <div style={{ fontSize: 12, color: '#166534' }}>Verified ATS Compliant Single-Column PDF</div>
                </div>
              </div>

              <button
                className="btn btn-primary"
                style={{ padding: '6px 14px', fontSize: 12 }}
                onClick={() => alert(`Opening ${selectedStudentDossier.resumeName}...`)}
              >
                📥 Download / View Resume
              </button>
            </div>

            {/* Mock Interview & Assessment History */}
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                Assessment & Interview History:
              </h4>
              <div style={{ display: 'flex', gap: 16, fontSize: 13.5 }}>
                <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: 'var(--r-md)', flex: 1, border: '1px solid #e2e8f0' }}>
                  <div style={{ color: '#64748b', fontSize: 12 }}>Tests Completed</div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#0f172a' }}>{selectedStudentDossier.testsTaken} MCQ Tests</div>
                </div>

                <div style={{ background: '#f8fafc', padding: '10px 14px', borderRadius: 'var(--r-md)', flex: 1, border: '1px solid #e2e8f0' }}>
                  <div style={{ color: '#64748b', fontSize: 12 }}>AI Mock Interview Score</div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#16a34a' }}>{selectedStudentDossier.interviewScore} (Cleared)</div>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20, paddingTop: 14, borderTop: '1px solid #e2e8f0' }}>
              <button className="btn btn-secondary" onClick={() => setSelectedStudentDossier(null)}>
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
