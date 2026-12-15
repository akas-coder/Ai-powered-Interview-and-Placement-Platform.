const RESULTS_DATA = {
  readiness: 62,
  breakdown: [
    { label: 'Profile Completeness', score: 80, icon: '👤', color: '#7c3aed' },
    { label: 'Resume Quality',       score: 70, icon: '📄', color: '#3b82f6' },
    { label: 'DSA Test Score',       score: 60, icon: '🧪', color: '#10b981' },
    { label: 'Aptitude Score',       score: 72, icon: '🧮', color: '#f59e0b' },
    { label: 'Mock Interview',       score: 55, icon: '🎤', color: '#8b5cf6' },
    { label: 'Skill Coverage',       score: 50, icon: '📚', color: '#06b6d4' },
  ],
  tests: [
    { name: 'DSA MCQ Test',     score: 3, total: 5, date: '2026-08-20', grade: 'C+' },
    { name: 'Aptitude Test',    score: 4, total: 5, date: '2026-08-22', grade: 'B'  },
    { name: 'Java Programming', score: 5, total: 5, date: '2026-08-24', grade: 'A+' },
  ],
  interviews: [
    { date: '2026-08-23', avgScore: 6.5, questions: 4, grade: 'B' },
    { date: '2026-08-25', avgScore: 7.2, questions: 4, grade: 'B+' },
  ],
}

const ring = (pct) => {
  const r = 60; const circ = 2 * Math.PI * r
  return { strokeDasharray: circ, strokeDashoffset: circ - (circ * pct / 100) }
}

const readinessColor = pct =>
  pct >= 80 ? '#10b981' : pct >= 60 ? '#f59e0b' : '#ef4444'

const gradeColor = g =>
  g.startsWith('A') ? '#10b981' : g.startsWith('B') ? '#3b82f6' : '#f59e0b'

export default function ResultsSection() {
  const { readiness, breakdown, tests, interviews } = RESULTS_DATA
  const color = readinessColor(readiness)

  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">📊</div>
        <div>
          <h2 className="section-hero-title">My Results</h2>
          <p className="section-hero-sub">Track your placement readiness and performance across all activities.</p>
        </div>
      </div>

      {/* Big readiness ring */}
      <div className="glass-card results-readiness">
        <div className="results-ring-wrap">
          <svg viewBox="0 0 160 160" width="160" height="160">
            <defs>
              <linearGradient id="rGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
            <circle cx="80" cy="80" r="60" fill="none" stroke="url(#rGrad)" strokeWidth="12"
              strokeLinecap="round" transform="rotate(-90 80 80)"
              {...ring(readiness)} style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
          </svg>
          <div className="results-ring-label">
            <span className="results-ring-pct" style={{ color }}>{readiness}%</span>
            <span className="results-ring-sub">Ready</span>
          </div>
        </div>
        <div className="results-readiness-info">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, marginBottom: 8 }}>
            Placement Readiness Score
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
            You need <b style={{ color: '#fff' }}>80%+</b> for strong placement readiness.
            You're <b style={{ color }}>{80 - readiness} points away</b> from the goal.
          </p>
          <div className="readiness-bar-bg">
            <div className="readiness-bar-fill" style={{ width: `${readiness}%`, background: `linear-gradient(90deg,${color},#3b82f6)` }} />
          </div>
          <div className="readiness-bar-labels">
            <span>{readiness}% current</span>
            <span>🎯 Goal: 80%</span>
          </div>
        </div>
      </div>

      {/* Score breakdown */}
      <div className="section-header">
        <h2 className="section-title">📈 Score Breakdown</h2>
      </div>
      <div className="results-breakdown">
        {breakdown.map(b => (
          <div key={b.label} className="glass-card results-breakdown-card">
            <div className="results-breakdown-top">
              <span className="results-breakdown-icon">{b.icon}</span>
              <span className="results-breakdown-label">{b.label}</span>
              <span className="results-breakdown-val" style={{ color: b.color }}>{b.score}%</span>
            </div>
            <div className="results-bar-bg">
              <div className="results-bar-fill" style={{ width: `${b.score}%`, background: b.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Test history */}
      <div className="section-header" style={{ marginTop: 32 }}>
        <h2 className="section-title">🧪 Test History</h2>
      </div>
      <div className="glass-card results-table-card">
        <table className="results-table">
          <thead>
            <tr><th>Test</th><th>Score</th><th>Grade</th><th>Date</th></tr>
          </thead>
          <tbody>
            {tests.map((t, i) => (
              <tr key={i}>
                <td>{t.name}</td>
                <td>{t.score}/{t.total}</td>
                <td><span className="grade-badge" style={{ color: gradeColor(t.grade) }}>{t.grade}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interview history */}
      <div className="section-header" style={{ marginTop: 28 }}>
        <h2 className="section-title">🎤 Interview Sessions</h2>
      </div>
      <div className="glass-card results-table-card">
        <table className="results-table">
          <thead>
            <tr><th>Date</th><th>Questions</th><th>Avg Score</th><th>Grade</th></tr>
          </thead>
          <tbody>
            {interviews.map((it, i) => (
              <tr key={i}>
                <td style={{ color: 'var(--text-muted)' }}>{it.date}</td>
                <td>{it.questions}</td>
                <td>{it.avgScore}/10</td>
                <td><span className="grade-badge" style={{ color: gradeColor(it.grade) }}>{it.grade}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
