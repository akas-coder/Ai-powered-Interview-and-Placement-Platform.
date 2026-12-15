import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

import ProfileSection        from '../components/sections/ProfileSection'
import ResumeSection         from '../components/sections/ResumeSection'
import ApplicationTracker    from '../components/sections/ApplicationTracker'
import JobListingsSection    from '../components/sections/JobListingsSection'
import JobMatchingSection    from '../components/sections/JobMatchingSection'
import SkillGapSection       from '../components/sections/SkillGapSection'
import RoadmapSection        from '../components/sections/RoadmapSection'
import TestsSection          from '../components/sections/TestsSection'
import MockInterviewSection  from '../components/sections/MockInterviewSection'
import ResultsSection        from '../components/sections/ResultsSection'

/* ── Sidebar navigation items (Student Panel) ────────────── */
const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard',             id: 'dashboard'  },
  { icon: '👤', label: 'My Profile',            id: 'profile'    },
  { icon: '📄', label: 'Resume & ATS Score',    id: 'resume'     },
  { icon: '📊', label: 'Application Tracker',   id: 'tracker'    },
  { icon: '💼', label: 'Job Listings (India)',  id: 'jobs'       },
  { icon: '🎯', label: 'Job Matching',          id: 'matching'   },
  { icon: '📚', label: 'Skill Gap',             id: 'skills'     },
  { icon: '🗺️', label: 'AI Roadmap',           id: 'roadmap'    },
  { icon: '🛡️', label: 'AI Proctored Tests',    id: 'tests'      },
  { icon: '🎙️', label: 'AI Voice Interview',    id: 'interview'  },
  { icon: '📈', label: 'My Results',            id: 'results'    },
]

/* ── Stats data ───────────────────────────────────────────── */
const STATS = [
  { icon: '🎯', label: 'Readiness Score', value: '78', unit: '%',  color: 'purple', hint: 'Complete profile + tests' },
  { icon: '📄', label: 'Best ATS Score',  value: '86', unit: '%',  color: 'green',  hint: 'Verified PDF Match' },
  { icon: '💼', label: 'Jobs Tracked',    value: '4',  unit: '',   color: 'blue',   hint: '2 on LinkedIn' },
  { icon: '🎙️', label: 'Voice Interviews', value: '2',  unit: '',   color: 'orange', hint: 'Average score: 7.8/10' },
]

/* ── Platform features (quick-action cards on dashboard) ─── */
const QUICK_ACTIONS = [
  { icon: '📄', title: 'ATS Resume Optimizer', desc: 'Calculate ATS score across roles & get AI bullet point rewrites.', nav: 'resume' },
  { icon: '📊', title: 'Application Tracker',  desc: 'Track companies applied on LinkedIn & compare resume versions.',  nav: 'tracker' },
  { icon: '💼', title: 'Browse India Jobs',     desc: 'Explore domain-segregated job openings across India.',            nav: 'jobs' },
  { icon: '🛡️', title: 'AI Proctored Mock Test', desc: 'Generate 30 MCQs on any topic with fullscreen, cam & mic security.', nav: 'tests' },
  { icon: '🎙️', title: 'AI Voice Interview',    desc: 'Speak directly with your AI interviewer — 100% voice assistant.', nav: 'interview' },
  { icon: '🗺️', title: 'View Roadmap',        desc: 'Follow your personalised 10-week placement roadmap.',          nav: 'roadmap' },
]

/* ── Helper: time-based greeting ─────────────────────────── */
function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

/* ── Helper: format today's date ─────────────────────────── */
function getTodayStr() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
}

/* ════════════════════════════════════════════════════════════
   Student Dashboard Component
   ════════════════════════════════════════════════════════════ */
export default function Dashboard() {
  const { user, logout }                      = useAuth()
  const navigate                               = useNavigate()
  const [activeNav, setActiveNav]             = useState('dashboard')
  const [userProfile, setUserProfile]         = useState(null)
  const [sidebarOpen, setSidebarOpen]         = useState(false)

  // Fetch current user's profile from protected API
  useEffect(() => {
    api.get('/user/me')
      .then(res => setUserProfile(res.data))
      .catch(() => {/* profile fields will just be empty */})
  }, [])

  const handleLogout = () => { logout(); navigate('/login') }

  // Display name: fullName from profile, else email prefix
  const displayName = userProfile?.fullName || user?.email?.split('@')[0] || 'Student'
  const initial     = displayName.charAt(0).toUpperCase()

  // Render the active section
  const renderSection = () => {
    switch (activeNav) {
      case 'profile':   return <ProfileSection />
      case 'resume':    return <ResumeSection onSwitchToTracker={() => setActiveNav('tracker')} />
      case 'tracker':   return <ApplicationTracker />
      case 'jobs':      return <JobListingsSection />
      case 'matching':  return <JobMatchingSection />
      case 'skills':    return <SkillGapSection />
      case 'roadmap':   return <RoadmapSection />
      case 'tests':     return <TestsSection />
      case 'interview': return <MockInterviewSection />
      case 'results':   return <ResultsSection />
      default:          return renderDashboardHome()
    }
  }

  const renderDashboardHome = () => (
    <>
      {/* ── Header ────────────────────────────────────────── */}
      <div className="dashboard-header">
        <h1 className="dashboard-greeting">
          {getGreeting()},{' '}
          <span className="highlight">{displayName.split(' ')[0]}</span>! 👋
        </h1>
        <p className="dashboard-date">{getTodayStr()}</p>
      </div>

      {/* ── Placement Readiness Card ───────────────────────── */}
      <div className="readiness-card glass-card">
        {/* Ring chart */}
        <div className="readiness-ring-wrap">
          <svg viewBox="0 0 100 100">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0a66c2" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="40"
              fill="none" stroke="#e2e8f0" strokeWidth="8" />
            <circle cx="50" cy="50" r="40"
              fill="none" stroke="url(#ringGrad)" strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.78)}`}
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="readiness-ring-label">
            <span className="readiness-ring-number">78</span>
            <span className="readiness-ring-pct">%</span>
          </div>
        </div>

        {/* Info */}
        <div className="readiness-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h2 className="readiness-title">Placement Readiness Score</h2>
            <span className="badge badge-green">Top 15%</span>
          </div>
          <p className="readiness-desc">
            You're 78% placement-ready! Your profile is verified and active for campus hiring drives across top tech employers.
          </p>
          <div className="readiness-bar-bg">
            <div className="readiness-bar-fill" style={{ width: '78%' }} />
          </div>
          <div className="readiness-bar-labels">
            <span>78% complete</span>
            <span>🎯 Target: 85%+</span>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="readiness-actions">
          <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 18px' }}
            onClick={() => setActiveNav('resume')}>
            📄 Optimize Resume →
          </button>
          <button className="btn btn-secondary"
            onClick={() => setActiveNav('tracker')}>
            📊 Track Applications
          </button>
        </div>
      </div>

      {/* ── Stats Grid ─────────────────────────────────────── */}
      <div className="section-header">
        <h2 className="section-title">📊 Placement & Career Overview</h2>
      </div>
      <div className="stats-grid">
        {STATS.map((stat, i) => (
          <div
            className="stat-card"
            key={i}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className={`stat-icon-box stat-icon-${stat.color}`}>{stat.icon}</div>
            <div className="stat-value">{stat.value}<span style={{ fontSize: 16 }}>{stat.unit}</span></div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-hint">{stat.hint}</div>
          </div>
        ))}
      </div>

      {/* ── Account Info Card ──────────────────────────────── */}
      <div className="account-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="account-avatar">{initial}</div>
          <div>
            <div className="account-name">{displayName}</div>
            <div className="account-email">{user?.email}</div>
          </div>
        </div>
        <div className="account-badges">
          <span className="badge badge-purple">🎓 Student</span>
          <span className="badge badge-green">✅ Verified Candidate</span>
          <span className="badge badge-blue">🏢 Active Placement Pool</span>
        </div>
      </div>

      {/* ── Quick Actions ───────────────────────────────────── */}
      <div className="section-header">
        <h2 className="section-title">⚡ Quick Placement Actions</h2>
      </div>
      <div className="features-grid">
        {QUICK_ACTIONS.map((f, i) => (
          <div
            className="feature-card"
            key={i}
            style={{ animationDelay: `${i * 0.07}s`, cursor: 'pointer' }}
            onClick={() => setActiveNav(f.nav)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && setActiveNav(f.nav)}
          >
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
            <span className="badge badge-blue" style={{ marginTop: 8 }}>Open →</span>
          </div>
        ))}
      </div>
    </>
  )

  return (
    <div className="dashboard-layout">

      {/* ── SIDEBAR ─────────────────────────────────────────── */}
      <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>

        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">🎯</div>
          <div className="sidebar-logo-text">AI Placement</div>
        </div>

        {/* Nav links */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Navigation</div>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`sidebar-link${activeNav === item.id ? ' active' : ''}`}
              onClick={() => { setActiveNav(item.id); setSidebarOpen(false) }}
              title={item.label}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-link-label">{item.label}</span>
            </button>
          ))}
        </div>

        {/* User info + Logout */}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{initial}</div>
            <div>
              <div className="sidebar-user-name">{displayName}</div>
              <div className="sidebar-user-role">🎓 Student</div>
            </div>
          </div>
          <button
            id="logout-btn"
            className="sidebar-link btn-danger"
            onClick={handleLogout}
            style={{ color: '#dc2626' }}
          >
            <span className="sidebar-link-icon">🚪</span>
            <span className="sidebar-link-label">Logout</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────────────────────── */}
      <main className="main-content">
        {/* Breadcrumb header bar */}
        <div className="main-topbar">
          <div className="topbar-breadcrumb">
            <span className="topbar-home" onClick={() => setActiveNav('dashboard')}>🏠 Dashboard</span>
            {activeNav !== 'dashboard' && (
              <>
                <span className="topbar-sep">›</span>
                <span className="topbar-current">
                  {NAV_ITEMS.find(n => n.id === activeNav)?.label}
                </span>
              </>
            )}
          </div>
        </div>

        {renderSection()}
      </main>
    </div>
  )
}
