import { useState } from 'react'

const ROADMAP = [
  {
    week: 'Week 1–2', title: 'DSA Foundations',
    tasks: [
      { text: 'Complete Arrays & Strings on LeetCode (easy)', done: false },
      { text: 'Study Sorting algorithms (bubble, merge, quick)', done: false },
      { text: 'Practice 10 easy problems daily', done: false },
    ],
    resources: ['LeetCode Easy', 'GFG Arrays'],
    icon: '🏁', color: 'purple',
  },
  {
    week: 'Week 3–4', title: 'Core DSA — Trees & Graphs',
    tasks: [
      { text: 'Binary Trees: traversal, BST, LCA', done: false },
      { text: 'Graph BFS & DFS', done: false },
      { text: 'Practice 15 medium problems', done: false },
    ],
    resources: ['Striver A-Z Sheet', 'NeetCode'],
    icon: '🌳', color: 'blue',
  },
  {
    week: 'Week 5–6', title: 'System Design Basics',
    tasks: [
      { text: 'Read "Designing Data-Intensive Applications" Ch 1–3', done: false },
      { text: 'Study: Load balancing, Caching, Databases', done: false },
      { text: 'Design: URL shortener, Twitter feed', done: false },
    ],
    resources: ['ByteByteGo', 'Grokking SD'],
    icon: '🏗️', color: 'green',
  },
  {
    week: 'Week 7–8', title: 'Cloud & DevOps Basics',
    tasks: [
      { text: 'Complete AWS Cloud Practitioner Essentials (free)', done: false },
      { text: 'Deploy a Spring Boot app to AWS EC2 or Railway', done: false },
      { text: 'Learn Docker basics', done: false },
    ],
    resources: ['AWS Free Tier', 'Docker Docs'],
    icon: '☁️', color: 'orange',
  },
  {
    week: 'Week 9–10', title: 'Mock Interviews & Portfolio',
    tasks: [
      { text: 'Do 3 mock interviews in the platform', done: false },
      { text: 'Publish 2 projects on GitHub with READMEs', done: false },
      { text: 'Update LinkedIn and resume', done: false },
    ],
    resources: ['Interview Bit', 'GitHub', 'LinkedIn'],
    icon: '🎤', color: 'purple',
  },
]

const colors = {
  purple: 'rgba(124,58,237,0.18)',
  blue:   'rgba(59,130,246,0.18)',
  green:  'rgba(16,185,129,0.18)',
  orange: 'rgba(245,158,11,0.18)',
}

export default function RoadmapSection() {
  const [tasks, setTasks] = useState(() =>
    ROADMAP.map(phase => ({ ...phase, tasks: phase.tasks.map(t => ({ ...t })) }))
  )
  const [expanded, setExpanded] = useState(0)

  const toggleTask = (pi, ti) => {
    setTasks(prev => prev.map((p, pIdx) =>
      pIdx !== pi ? p : {
        ...p,
        tasks: p.tasks.map((t, tIdx) => tIdx !== ti ? t : { ...t, done: !t.done }),
      }
    ))
  }

  const totalTasks    = tasks.reduce((s, p) => s + p.tasks.length, 0)
  const completedTasks = tasks.reduce((s, p) => s + p.tasks.filter(t => t.done).length, 0)
  const progress      = Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">🗺️</div>
        <div>
          <h2 className="section-hero-title">AI Placement Roadmap</h2>
          <p className="section-hero-sub">Personalized 10-week plan to make you placement-ready. Check off tasks as you go!</p>
        </div>
      </div>

      {/* Overall progress */}
      <div className="glass-card roadmap-progress-card">
        <div className="roadmap-progress-top">
          <div>
            <h3>Overall Progress</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>
          <div className="roadmap-progress-pct">{progress}%</div>
        </div>
        <div className="readiness-bar-bg" style={{ marginTop: 12 }}>
          <div className="readiness-bar-fill" style={{ width: `${progress}%`, transition: 'width 0.5s ease' }} />
        </div>
      </div>

      {/* Phase accordion */}
      <div className="roadmap-phases">
        {tasks.map((phase, pi) => {
          const phaseDone = phase.tasks.filter(t => t.done).length
          const phasePct  = Math.round((phaseDone / phase.tasks.length) * 100)
          const isOpen    = expanded === pi

          return (
            <div
              key={pi}
              className="glass-card roadmap-phase"
              style={{ borderLeft: `3px solid ${Object.values(colors)[pi % 4].replace('0.18', '0.8')}` }}
            >
              <button
                className="roadmap-phase-header"
                onClick={() => setExpanded(isOpen ? -1 : pi)}
              >
                <div className="roadmap-phase-left">
                  <span className="roadmap-phase-icon">{phase.icon}</span>
                  <div>
                    <div className="roadmap-phase-week">{phase.week}</div>
                    <div className="roadmap-phase-title">{phase.title}</div>
                  </div>
                </div>
                <div className="roadmap-phase-right">
                  <span className="roadmap-phase-pct" style={{
                    color: phasePct === 100 ? '#10b981' : 'var(--text-secondary)'
                  }}>
                    {phasePct === 100 ? '✅' : `${phaseDone}/${phase.tasks.length}`}
                  </span>
                  <span className="roadmap-chevron">{isOpen ? '▲' : '▼'}</span>
                </div>
              </button>

              {isOpen && (
                <div className="roadmap-phase-body">
                  {phase.tasks.map((task, ti) => (
                    <label key={ti} className="roadmap-task">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(pi, ti)}
                        className="roadmap-checkbox"
                      />
                      <span className={`roadmap-task-text${task.done ? ' done' : ''}`}>
                        {task.text}
                      </span>
                    </label>
                  ))}

                  <div className="roadmap-resources">
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>📖 Resources:</span>
                    {phase.resources.map(r => (
                      <span key={r} className="skill-tag">{r}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
