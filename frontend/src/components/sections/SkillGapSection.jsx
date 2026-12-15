const SKILL_DATA = [
  { category: 'Data Structures & Algorithms', have: 40,  needed: 90,  resources: ['LeetCode', 'GFG', 'Striver Sheet'] },
  { category: 'System Design',                have: 10,  needed: 70,  resources: ['Grokking SD', 'ByteByteGo', 'Designing Data-Intensive Apps'] },
  { category: 'React / Frontend',             have: 75,  needed: 80,  resources: ['React Docs', 'Frontend Masters'] },
  { category: 'Java / Spring Boot',           have: 80,  needed: 85,  resources: ['Baeldung', 'Spring.io Guides'] },
  { category: 'SQL & Databases',              have: 60,  needed: 75,  resources: ['SQLZoo', 'Mode Analytics'] },
  { category: 'Cloud (AWS / GCP / Azure)',    have: 5,   needed: 60,  resources: ['AWS Free Tier', 'Cloud Guru', 'GCP Essentials'] },
  { category: 'Communication & Soft Skills',  have: 65,  needed: 70,  resources: ['Toastmasters', 'Mock Interviews'] },
]

const gapColor = gap =>
  gap <= 5  ? '#10b981' :
  gap <= 25 ? '#f59e0b' : '#ef4444'

const gapLabel = gap =>
  gap <= 5  ? '✅ On Track' :
  gap <= 25 ? '⚠️ Needs Work' : '🔴 Critical Gap'

export default function SkillGapSection() {
  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">📚</div>
        <div>
          <h2 className="section-hero-title">Skill Gap Analysis</h2>
          <p className="section-hero-sub">Compare your current skill level against what top companies expect.</p>
        </div>
      </div>

      {/* Overall gap summary */}
      <div className="glass-card skill-summary">
        <div className="skill-summary-item">
          <div className="skill-summary-val" style={{ color: '#ef4444' }}>2</div>
          <div className="skill-summary-key">Critical Gaps</div>
        </div>
        <div className="skill-summary-divider" />
        <div className="skill-summary-item">
          <div className="skill-summary-val" style={{ color: '#f59e0b' }}>2</div>
          <div className="skill-summary-key">Needs Work</div>
        </div>
        <div className="skill-summary-divider" />
        <div className="skill-summary-item">
          <div className="skill-summary-val" style={{ color: '#10b981' }}>3</div>
          <div className="skill-summary-key">On Track</div>
        </div>
      </div>

      {/* Skill rows */}
      <div className="skill-gap-list">
        {SKILL_DATA.map(s => {
          const gap = s.needed - s.have
          return (
            <div className="glass-card skill-gap-card" key={s.category}>
              <div className="skill-gap-header">
                <div>
                  <div className="skill-gap-name">{s.category}</div>
                  <div className="skill-gap-status" style={{ color: gapColor(gap) }}>
                    {gapLabel(gap)}
                  </div>
                </div>
                <div className="skill-gap-numbers">
                  <span className="skill-gap-have">{s.have}%</span>
                  <span className="skill-gap-arrow">→</span>
                  <span className="skill-gap-need">{s.needed}%</span>
                </div>
              </div>

              {/* Dual bar */}
              <div className="skill-dual-bar">
                <div className="skill-bar-bg">
                  <div className="skill-bar-have"  style={{ width: `${s.have}%` }} />
                  <div className="skill-bar-need"  style={{ width: `${s.needed}%`, opacity: 0.2 }} />
                </div>
                <div className="skill-bar-legend">
                  <span style={{ color: 'var(--purple-light)' }}>You: {s.have}%</span>
                  <span style={{ color: 'var(--text-muted)' }}>Required: {s.needed}%</span>
                </div>
              </div>

              {/* Resources */}
              <div className="skill-resources">
                <span className="skill-resources-label">📖 Study:</span>
                {s.resources.map(r => (
                  <span key={r} className="skill-tag">{r}</span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
