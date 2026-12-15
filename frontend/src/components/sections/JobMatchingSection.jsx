import { useState } from 'react'

const MATCHED_JOBS = [
  { id: 1, company: 'Flipkart',   logo: '🛒', role: 'Backend Engineer',         match: 91, reason: 'Java, Spring Boot match perfectly. Only missing Kafka.' },
  { id: 2, company: 'Google',     logo: '🔍', role: 'SWE Intern',               match: 87, reason: 'Strong algorithms score. Python listed in resume.' },
  { id: 3, company: 'Razorpay',   logo: '💳', role: 'Frontend Engineer',         match: 79, reason: 'React & CSS detected. TypeScript missing — consider adding.' },
  { id: 4, company: 'Microsoft',  logo: '🪟', role: 'Full Stack Developer',      match: 74, reason: 'Full-stack skills align. Azure knowledge gap detected.' },
  { id: 5, company: 'Zomato',     logo: '🍕', role: 'SDE-1',                    match: 63, reason: 'Go language not detected. React is a plus.' },
]

const ring = pct => {
  const r   = 30
  const circ = 2 * Math.PI * r
  return { strokeDasharray: circ, strokeDashoffset: circ - (circ * pct) / 100 }
}

const matchColor = m => m >= 80 ? '#10b981' : m >= 60 ? '#f59e0b' : '#ef4444'

export default function JobMatchingSection() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">🎯</div>
        <div>
          <h2 className="section-hero-title">AI Job Matching</h2>
          <p className="section-hero-sub">Jobs ranked by how well your profile and skills align with requirements.</p>
        </div>
      </div>

      {/* Overall match summary */}
      <div className="glass-card match-summary-card">
        <div className="match-summary-ring">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
            <circle cx="40" cy="40" r="30" fill="none" stroke="#10b981" strokeWidth="7"
              strokeLinecap="round" transform="rotate(-90 40 40)"
              {...ring(87)} />
          </svg>
          <div className="match-ring-label">87%<br/><span>avg match</span></div>
        </div>
        <div className="match-summary-text">
          <h3>You are a strong candidate</h3>
          <p>Your profile matches well with <b>3 out of 5</b> top jobs above 80%. Upload your resume for even more accurate matching.</p>
          <div className="match-legend">
            <span style={{ color: '#10b981' }}>● 80%+ Great</span>
            <span style={{ color: '#f59e0b' }}>● 60–79% Good</span>
            <span style={{ color: '#ef4444' }}>● &lt;60% Low</span>
          </div>
        </div>
      </div>

      {/* Matched job list */}
      <div className="jobs-list" style={{ marginTop: 20 }}>
        {MATCHED_JOBS.map((job, i) => (
          <div
            key={job.id}
            className={`job-card glass-card${selected === job.id ? ' selected' : ''}`}
            style={{ animationDelay: `${i * 0.07}s`, cursor: 'pointer' }}
            onClick={() => setSelected(selected === job.id ? null : job.id)}
          >
            <div className="job-card-top">
              <div className="job-logo">{job.logo}</div>
              <div className="job-info">
                <div className="job-company">{job.company}</div>
                <div className="job-role">{job.role}</div>
              </div>
              <div className="job-match-wrap">
                <div className="job-match" style={{ color: matchColor(job.match), fontSize: 24 }}>
                  {job.match}%
                </div>
                <div className="job-match-label">match</div>
              </div>
            </div>

            {/* Match bar */}
            <div className="match-bar-bg">
              <div className="match-bar-fill"
                style={{ width: `${job.match}%`, background: matchColor(job.match) }} />
            </div>

            {/* Expanded reason */}
            {selected === job.id && (
              <div className="match-reason">
                <span>🤖 AI Insight:</span> {job.reason}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
