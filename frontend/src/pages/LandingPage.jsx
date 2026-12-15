import { useNavigate } from 'react-router-dom'

/* ── Sample stats for the landing page ─────────────────────── */
const STATS = [
  { icon: '🎯', label: 'Readiness Score',  value: '78', unit: '%', color: 'purple', hint: 'Complete profile + tests' },
  { icon: '📄', label: 'Best ATS Score',   value: '86', unit: '%', color: 'green',  hint: 'Verified PDF Match' },
  { icon: '💼', label: 'Jobs Tracked',     value: '4',  unit: '',  color: 'blue',   hint: '2 on LinkedIn' },
  { icon: '🤖', label: 'Mock Interviews',  value: '2',  unit: '',  color: 'orange', hint: 'Average score: 7.8/10' },
]

const FEATURES = [
  { icon: '📄', title: 'ATS Resume Optimizer',  desc: 'Calculate ATS score across roles & get AI bullet point rewrites.' },
  { icon: '📊', title: 'Application Tracker',   desc: 'Track companies applied on LinkedIn & compare resume versions.' },
  { icon: '💼', title: 'Browse India Jobs',     desc: 'Explore domain-segregated job openings across India.' },
  { icon: '🧪', title: 'Take a Test',           desc: 'Practice DSA, Aptitude and technical MCQs with solutions.' },
  { icon: '🤖', title: 'Mock Interview',        desc: 'Answer AI-generated questions and get instant feedback.' },
  { icon: '🗺️', title: 'View Roadmap',          desc: 'Follow your personalised 10-week placement roadmap.' },
]

const NAV_ITEMS = [
  { icon: '🏠', label: 'Dashboard' },
  { icon: '👤', label: 'My Profile' },
  { icon: '📄', label: 'Resume & ATS Score' },
  { icon: '📊', label: 'Application Tracker' },
  { icon: '💼', label: 'Job Listings (India)' },
  { icon: '🎯', label: 'Job Matching' },
  { icon: '📚', label: 'Skill Gap' },
  { icon: '🗺️', label: 'AI Roadmap' },
  { icon: '🧪', label: 'Take Tests' },
  { icon: '🤖', label: 'Mock Interview' },
  { icon: '📈', label: 'My Results' },
]

/**
 * Public Landing Page.
 * Shows a preview of the dashboard with a prominent Sign In button.
 * This is the first page visitors see before logging in.
 */
export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="dashboard-layout">

      {/* ── SIDEBAR (static preview) ───────────────────────── */}
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">🎯</div>
          <div className="sidebar-logo-text">AI Placement</div>
        </div>

        {/* Nav links (non-interactive preview) */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Navigation</div>
          {NAV_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`sidebar-link${i === 0 ? ' active' : ''}`}
              style={{ cursor: 'default' }}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-link-label">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Sign In / Register at bottom */}
        <div className="sidebar-footer">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/login')}
            style={{ width: '100%', marginBottom: 8 }}
          >
            🔑 Sign In
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/register')}
            style={{ width: '100%' }}
          >
            📝 Create Account
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ───────────────────────────────────── */}
      <main className="main-content">

        {/* Top bar with Sign In button */}
        <div className="main-topbar" style={{ justifyContent: 'space-between' }}>
          <div className="topbar-breadcrumb">
            <span className="topbar-home">🏠 Dashboard Preview</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/register')}
              style={{ padding: '8px 18px', fontSize: 14 }}
            >
              Create Account
            </button>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/login')}
              style={{ padding: '8px 18px', fontSize: 14 }}
            >
              🔑 Sign In
            </button>
          </div>
        </div>

        {/* ── Header ───────────────────────────────────────── */}
        <div className="dashboard-header">
          <h1 className="dashboard-greeting">
            Welcome to <span className="highlight">AI Placement Hub</span>! 👋
          </h1>
          <p className="dashboard-date">
            Your one-stop platform for campus placement success
          </p>
        </div>

        {/* ── Placement Readiness Card ─────────────────────── */}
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
              Join now and track your placement readiness! Build your profile, optimize your resume, and prepare for campus drives.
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
              onClick={() => navigate('/register')}>
              🚀 Get Started →
            </button>
            <button className="btn btn-secondary"
              onClick={() => navigate('/login')}>
              🔑 Sign In
            </button>
          </div>
        </div>

        {/* ── Stats Grid ───────────────────────────────────── */}
        <div className="section-header">
          <h2 className="section-title">📊 Placement & Career Overview</h2>
        </div>
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className={`stat-icon-box stat-icon-${stat.color}`}>{stat.icon}</div>
              <div className="stat-value">{stat.value}<span style={{ fontSize: 16 }}>{stat.unit}</span></div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-hint">{stat.hint}</div>
            </div>
          ))}
        </div>

        {/* ── Demo Account Info Card ───────────────────────── */}
        <div className="account-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className="account-avatar">A</div>
            <div>
              <div className="account-name">Demo Student</div>
              <div className="account-email">Sign in to see your profile</div>
            </div>
          </div>
          <div className="account-badges">
            <span className="badge badge-purple">🎓 Student</span>
            <span className="badge badge-green">✅ Verified Candidate</span>
            <span className="badge badge-blue">🏢 Active Placement Pool</span>
          </div>
        </div>

        {/* ── Quick Actions ────────────────────────────────── */}
        <div className="section-header">
          <h2 className="section-title">⚡ Platform Features</h2>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div
              className="feature-card"
              key={i}
              style={{ animationDelay: `${i * 0.07}s`, cursor: 'pointer' }}
              onClick={() => navigate('/register')}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate('/register')}
            >
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
              <span className="badge badge-blue" style={{ marginTop: 8 }}>Sign Up to Access →</span>
            </div>
          ))}
        </div>

        {/* ── Bottom CTA ───────────────────────────────────── */}
        <div className="glass-card" style={{
          textAlign: 'center', padding: '40px 20px', marginTop: 24,
          background: 'linear-gradient(135deg, #0a66c2 0%, #2563eb 100%)',
          color: '#fff', borderRadius: 'var(--r-lg)'
        }}>
          <h2 style={{ fontSize: 24, marginBottom: 8 }}>Ready to ace your placements?</h2>
          <p style={{ opacity: 0.9, marginBottom: 20 }}>
            Join thousands of students already using AI Placement Hub
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              onClick={() => navigate('/register')}
              style={{
                background: '#fff', color: '#0a66c2', padding: '12px 28px',
                fontSize: 15, fontWeight: 600, border: 'none', borderRadius: 'var(--r-md)',
                cursor: 'pointer'
              }}
            >
              🚀 Create Free Account
            </button>
            <button
              className="btn"
              onClick={() => navigate('/login')}
              style={{
                background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '12px 28px',
                fontSize: 15, fontWeight: 600, border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 'var(--r-md)', cursor: 'pointer'
              }}
            >
              🔑 Sign In
            </button>
          </div>
        </div>

      </main>
    </div>
  )
}
