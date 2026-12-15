import { useState } from 'react'

const DOMAIN_DATA = {
  'java': {
    id: 'java',
    title: 'Java Developer & Backend Engineering (India)',
    icon: '☕',
    description: 'Core Java, Spring Boot, Microservices, Hibernate, Kafka & SQL Backend Openings across India',
    jobs: [
      {
        id: 'java-1',
        company: 'Flipkart',
        logo_emoji: '🛒',
        role: 'SDE-2 / Backend Java Developer',
        location: 'Bengaluru, Karnataka (Hybrid)',
        experience: '1–4 Years',
        salary: '₹18 – 28 LPA + ESOPs',
        type: 'Full-time',
        tags: ['Java 17', 'Spring Boot', 'Kafka', 'MySQL', 'Redis', 'Microservices'],
        posted: '1 day ago',
        url: 'https://www.flipkartcareers.com/#!/joblist',
        match: 94,
        overview: 'Flipkart supply chain and warehouse automation engineering teams are looking for skilled Java Backend Engineers to power India largest e-commerce fulfillment engine handling 25,000+ orders/minute during Big Billion Days.',
        responsibilities: [
          'Design, build, and deploy low-latency, mission-critical distributed microservices using Java 17 and Spring Boot.',
          'Architect and maintain high-volume Kafka event-driven pipelines for real-time order lifecycle tracking, inventory reservation, and warehouse dispatching.',
          'Optimize complex SQL queries, database indexing, and caching layers with Redis to maintain sub-50ms API p99 latency.',
          'Participate in architectural reviews, write comprehensive JUnit/Mockito unit and integration test suites, and uphold code quality standards.',
          'Collaborate with Product Managers, Data Scientists, and Frontend teams to roll out new checkout and logistics capabilities.'
        ],
        requirements: [
          'B.Tech / B.E / M.Tech in Computer Science, Information Technology, or related discipline.',
          '1 to 4 years of proven hands-on software development experience with Core Java (collections, multithreading, concurrency) and Spring Boot.',
          'Strong practical understanding of relational databases (MySQL, PostgreSQL) and ACID transaction guarantees.',
          'Experience building RESTful APIs, distributed caching (Redis/Memcached), and message brokers (Apache Kafka / RabbitMQ).'
        ],
        benefits: 'Comprehensive health coverage for family, annual performance bonuses, stock options, hybrid work policy, continuous learning budget.'
      },
      {
        id: 'java-2',
        company: 'PhonePe',
        logo_emoji: '📱',
        role: 'Software Engineer - Java Payments Core',
        location: 'Bengaluru, Karnataka (In-Office / Hybrid)',
        experience: '0–3 Years',
        salary: '₹22 – 32 LPA + Stock Grants',
        type: 'Full-time',
        tags: ['Java', 'Spring Boot', 'Distributed Systems', 'PostgreSQL', 'HBase', 'Concurrency'],
        posted: 'Today',
        url: 'https://www.phonepe.com/careers/',
        match: 96,
        overview: 'PhonePe Payments Core Platform processes over 120 million UPI transactions every single day. We are looking for passionate problem solvers to build ultra-reliable, zero-downtime financial infrastructure.',
        responsibilities: [
          'Develop high-throughput transaction ledger microservices ensuring absolute consistency and fault tolerance.',
          'Implement idempotency mechanisms, automated retry loops, and circuit breaker patterns to interface with NPCI and partner bank switches.',
          'Scale distributed data stores (PostgreSQL, HBase, Aerospike) to process high concurrent payment peaks without degradation.',
          'Monitor system metrics using Prometheus, Grafana, and ELK stack to investigate and resolve latency spikes in production.'
        ],
        requirements: [
          'Solid fundamentals in Data Structures, Algorithms, Object-Oriented Design, and JVM internals.',
          'Proficiency in Java (Java 11/17/21) and Spring Framework.',
          'Familiarity with distributed locking, thread pools, and concurrency primitives.',
          'Strong problem-solving attitude and aptitude for writing clean, test-driven code.'
        ],
        benefits: 'Industry-leading compensation, medical insurance with zero deductible, free daily meals, wellness reimbursements, annual equity refreshers.'
      },
      {
        id: 'java-3',
        company: 'Infosys',
        logo_emoji: '🏢',
        role: 'Specialist Programmer (Java Full Stack)',
        location: 'Pune / Hyderabad / Chennai',
        experience: 'Fresher – 2 Years',
        salary: '₹9.5 – 14 LPA',
        type: 'Full-time',
        tags: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate', 'Docker', 'Angular/React'],
        posted: '2 days ago',
        url: 'https://career.infosys.com/joblist',
        match: 91,
        overview: 'The Specialist Programmer track at Infosys is an elite coding cadre focused on high-complexity application modernization, digital banking transformations, and cloud-native software development.',
        responsibilities: [
          'Develop end-to-end cloud-native enterprise modules utilizing Spring Boot backend and modern frontend frameworks.',
          'Write efficient ORM mappings using Hibernate / Spring Data JPA and optimize database schema structures.',
          'Implement automated CI/CD pipeline stages using Docker containers and Jenkins.',
          'Solve complex algorithmic challenges and participate in rapid prototyping hackathons.'
        ],
        requirements: [
          'B.E / B.Tech / M.E / M.Tech in CS, IT, ECE or equivalent graduates (2024, 2025, 2026 Batch).',
          'Good command over Core Java, OOP concepts, algorithms, and SQL.',
          'Exposure to Spring Framework, REST web services, and Git version control is a strong plus.'
        ],
        benefits: 'Fast-track career promotion program, international project opportunities, higher education sponsorships, comprehensive health benefits.'
      },
      {
        id: 'java-4',
        company: 'Morgan Stanley India',
        logo_emoji: '🏦',
        role: 'Associate - Core Java Backend Developer',
        location: 'Mumbai / Bengaluru',
        experience: '1–4 Years',
        salary: '₹20 – 30 LPA',
        type: 'Full-time',
        tags: ['Java 21', 'Spring', 'Multithreading', 'Low Latency', 'SQL', 'Financial Tech'],
        posted: '3 days ago',
        url: 'https://morganstanley.tal.net/vx/lang-en-GB/mobile-0/brand-2/user-17180/xf-a7732a392813/candidate/jobboard/vacancy/1/adv/',
        match: 89,
        overview: 'Join the Institutional Securities Technology group at Morgan Stanley India developing low-latency algorithmic trading systems, market risk engines, and global asset management platforms.',
        responsibilities: [
          'Engineer ultra-low latency order matching and real-time risk calculation services.',
          'Profile and tune JVM garbage collection algorithms, memory allocations, and network socket communication.',
          'Collaborate with quantitative analysts and traders globally in London, New York, and Tokyo.'
        ],
        requirements: [
          'Deep expertise in Java concurrency (java.util.concurrent), memory models, and collections.',
          'Experience building low-latency distributed systems with IPC, WebSockets, or FIX protocol.',
          'Strong analytical mind with computer science fundamentals.'
        ],
        benefits: 'Global mobility programs, generous performance bonus, comprehensive retirement contributions, top-tier healthcare.'
      }
    ]
  },

  'frontend': {
    id: 'frontend',
    title: 'Frontend & UI Engineering (India)',
    icon: '⚛️',
    description: 'React.js, Next.js, TypeScript, Vue, Modern CSS, Web Performance & UI/UX Roles in India',
    jobs: [
      {
        id: 'fe-1',
        company: 'Razorpay',
        logo_emoji: '💳',
        role: 'Frontend Engineer - Checkout & Design System',
        location: 'Bengaluru / Remote (India)',
        experience: '1–3 Years',
        salary: '₹16 – 25 LPA + Stocks',
        type: 'Full-time',
        tags: ['React', 'TypeScript', 'CSS-in-JS', 'Performance', 'Redux', 'Web Vitals'],
        posted: 'Today',
        url: 'https://razorpay.com/jobs/',
        match: 95,
        overview: 'Razorpay Checkout is loaded millions of times every day across Swiggy, Zomato, BookMyShow, and 50,000+ businesses. We are searching for an exceptional frontend engineer who cares deeply about UI performance, accessible micro-interactions, and pristine code architecture.',
        responsibilities: [
          'Build and maintain the core Checkout SDK and design system component library in React & TypeScript.',
          'Optimize bundle size, asset loading, and Core Web Vitals to deliver sub-1 second loading times across 2G/3G mobile networks.',
          'Implement accessible (WCAG 2.1 AAA) payment UI elements supporting UPI, Credit Cards, Net Banking, and Wallets.',
          'Write robust unit and end-to-end tests using Jest, React Testing Library, and Cypress.'
        ],
        requirements: [
          'Strong foundational knowledge of HTML5, CSS3, DOM APIs, and modern JavaScript (ES6+).',
          'Proficiency with React.js, React Hooks, TypeScript, and state management (Redux / Zustand).',
          'Deep understanding of browser rendering performance, critical rendering path, and network profiling.'
        ],
        benefits: 'Flexible work from anywhere, annual home office setup allowance, comprehensive parental insurance, unlimited leave policy.'
      },
      {
        id: 'fe-2',
        company: 'CRED',
        logo_emoji: '💎',
        role: 'UI/Frontend Developer - Growth Products',
        location: 'Bengaluru, Karnataka (In-Office)',
        experience: '1–4 Years',
        salary: '₹22 – 35 LPA + ESOPs',
        type: 'Full-time',
        tags: ['React', 'Next.js', 'Framer Motion', 'TypeScript', 'Tailwind', 'Canvas'],
        posted: '2 days ago',
        url: 'https://careers.cred.club/',
        match: 91,
        overview: 'CRED is world-renowned for its iconic, silky-smooth design aesthetic and gamified financial experiences. If you obsess over 60fps animations, WebGL shaders, and high-fidelity typography, this is the place for you.',
        responsibilities: [
          'Develop visually stunning, fluid user interfaces with Framer Motion, HTML5 Canvas, and CSS custom properties.',
          'Work side-by-side with product designers to prototype and deliver interactive financial growth experiments.',
          'Architect scalable Next.js web applications with server-side rendering (SSR) and edge caching.'
        ],
        requirements: [
          'Passionate frontend craftsmanship with an eye for pixel-perfect detail.',
          'Mastery over React, TypeScript, modern CSS architectures, and animation libraries.',
          'Proven portfolio of building interactive web products or open-source visual experiments.'
        ],
        benefits: 'Top 1% compensation in Indian tech, company-provided breakfast and lunch by master chefs, premium health coverage, annual retreats.'
      }
    ]
  },

  'fullstack': {
    id: 'fullstack',
    title: 'Full Stack Web Engineering (India)',
    icon: '🌐',
    description: 'MERN, Java + React, Python + React, Cloud Native Web Apps in Top Indian Tech Hubs',
    jobs: [
      {
        id: 'fs-1',
        company: 'Microsoft India',
        logo_emoji: '🪟',
        role: 'Full Stack Engineer - Developer Experiences & Cloud',
        location: 'Hyderabad / Bengaluru (Hybrid)',
        experience: '1–4 Years',
        salary: '₹22 – 32 LPA + Stock Grants',
        type: 'Full-time',
        tags: ['React', 'Node.js', 'C# / Java', 'Azure', 'TypeScript', 'GraphQL'],
        posted: 'Today',
        url: 'https://careers.microsoft.com/professionals/us/en/search-results?keywords=Software%20Engineer&location=India',
        match: 93,
        overview: 'Microsoft Developer Division builds tools, cloud portals, and AI-assisted workflows empowering over 100 million developers worldwide. You will create responsive web applications integrated with scalable backend cloud microservices.',
        responsibilities: [
          'Develop end-to-end web experiences using TypeScript, React, and scalable cloud service backends.',
          'Design and consume GraphQL and REST APIs connected with Azure Cosmos DB and distributed storage.',
          'Implement CI/CD automation on Azure DevOps with automated integration and security scanning.'
        ],
        requirements: [
          'Bachelor degree in Computer Science or related STEM field.',
          'Experience building full stack applications using React on frontend and Node.js/Java/C# on backend.',
          'Solid understanding of distributed systems principles, data structures, and algorithms.'
        ],
        benefits: 'Microsoft employee stock purchase plan (ESPP), generous wellness stipend, hybrid schedule, comprehensive family healthcare.'
      },
      {
        id: 'fs-2',
        company: 'Groww',
        logo_emoji: '📈',
        role: 'Full Stack Developer - Trading & Investment Tech',
        location: 'Bengaluru, Karnataka',
        experience: '1–3 Years',
        salary: '₹18 – 28 LPA',
        type: 'Full-time',
        tags: ['React', 'Spring Boot', 'PostgreSQL', 'WebSockets', 'Redis'],
        posted: '2 days ago',
        url: 'https://groww.in/careers',
        match: 90,
        overview: 'Groww is democratizing investing for 40+ million Indians. As a Full Stack Engineer, you will build real-time trading dashboards, candlestick chart tools, and order execution pipelines.',
        responsibilities: [
          'Build interactive charting and portfolio analytics interfaces in React with real-time WebSocket ticker updates.',
          'Develop secure, transactional Spring Boot microservices interacting with stock exchanges (NSE/BSE).',
          'Maintain high test coverage and zero-downtime deployment pipelines.'
        ],
        requirements: [
          'Strong full-stack experience with React on frontend and Java/Spring or Node on backend.',
          'Understanding of relational databases (PostgreSQL), index optimization, and Redis caching.'
        ],
        benefits: 'Competitive stock options (ESOPs), premium medical insurance, free meals, learning stipends.'
      }
    ]
  },

  'python-ai': {
    id: 'python-ai',
    title: 'Python, AI & Data Science (India)',
    icon: '🐍',
    description: 'Python, Django, FastAPI, Machine Learning, Generative AI, PyTorch & Data Analytics in India',
    jobs: [
      {
        id: 'py-1',
        company: 'Google India',
        logo_emoji: '🔍',
        role: 'Software Engineer - AI & Machine Learning Infrastructure',
        location: 'Bengaluru / Hyderabad',
        experience: '1–4 Years',
        salary: '₹30 – 48 LPA + Alphabet Stock',
        type: 'Full-time',
        tags: ['Python', 'TensorFlow', 'PyTorch', 'C++', 'Distributed ML', 'LLMs'],
        posted: 'Today',
        url: 'https://careers.google.com/jobs/results/?q=software%20engineer%20india',
        match: 97,
        overview: 'Google Research and AI teams in India solve complex technical problems at planetary scale across Search, Android, Cloud, and Generative AI foundational models.',
        responsibilities: [
          'Design and build high-performance data preparation and training pipelines for massive multimodal models.',
          'Implement distributed training routines with PyTorch / JAX across GPU/TPU supercomputer clusters.',
          'Profile model latency, quantize weights, and deploy lightweight inference APIs serving billions of users.'
        ],
        requirements: [
          'Strong proficiency in Python, C++, and object-oriented programming.',
          'Solid theoretical and applied foundation in Machine Learning, Deep Learning, Linear Algebra, and Algorithms.',
          'B.Tech / M.Tech in Computer Science, Data Science, or related mathematical field.'
        ],
        benefits: 'Google iconic global benefits, Alphabet RSUs, free gourmet campus meals, tuition assistance, world-class paternity/maternity support.'
      }
    ]
  },

  'cloud-devops': {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Engineering (India)',
    icon: '☁️',
    description: 'AWS, Azure, GCP, Docker, Kubernetes, Terraform, CI/CD & Site Reliability in India',
    jobs: [
      {
        id: 'devops-1',
        company: 'Amazon Web Services (AWS India)',
        logo_emoji: '📦',
        role: 'Cloud Support Associate / DevOps Engineer',
        location: 'Bengaluru / Hyderabad (Hybrid)',
        experience: '0–3 Years',
        salary: '₹14 – 22 LPA',
        type: 'Full-time',
        tags: ['AWS', 'Linux', 'Docker', 'Python', 'Networking', 'Terraform'],
        posted: 'Today',
        url: 'https://www.amazon.jobs/en/locations/bangalore-india',
        match: 94,
        overview: 'AWS India provides critical cloud architecture support and automation tooling for Fortune 500 enterprises building next-generation infrastructure.',
        responsibilities: [
          'Deploy, troubleshoot, and automate cloud infrastructure across AWS EC2, S3, RDS, VPC, and EKS.',
          'Author Infrastructure as Code (IaC) templates with Terraform and AWS CloudFormation.',
          'Build Python automation scripts to monitor, auto-scale, and remediate cloud infrastructure anomalies.'
        ],
        requirements: [
          'Strong knowledge of Linux/Unix operating system administration and TCP/IP networking fundamentals.',
          'Scripting ability in Python or Bash.',
          'Hands-on experience or certifications in AWS (Solutions Architect / SysOps).'
        ],
        benefits: 'Amazon stock awards, comprehensive health benefits, hybrid work model, international certification sponsorship.'
      }
    ]
  },

  'fresher-intern': {
    id: 'fresher-intern',
    title: 'Fresher, SDE-1 & Campus Hiring (India)',
    icon: '🎓',
    description: 'Entry Level SDE-1, Graduate Trainee & Internships for Indian Engineering Students',
    jobs: [
      {
        id: 'fr-1',
        company: 'Amazon India',
        logo_emoji: '📦',
        role: 'Software Development Engineer - 1 (Entry Level / 2025-2026 Batch)',
        location: 'Bengaluru / Hyderabad / Chennai',
        experience: 'Fresher / 0–1 Year',
        salary: '₹28 – 44 LPA (Total Comp)',
        type: 'Full-time',
        tags: ['DSA', 'Algorithms', 'Java / C++', 'OOP', 'System Basics', 'Problem Solving'],
        posted: 'Today',
        url: 'https://www.amazon.jobs/en/jobs/2529321/software-development-engineer',
        match: 98,
        overview: 'Amazon entry-level SDE-1 program offers recent university graduates the opportunity to work directly on high-scale retail, cloud, and digital device platforms.',
        responsibilities: [
          'Design and implement clean, scalable code in Java, C++, or Python.',
          'Participate in agile sprint planning, daily stand-ups, code reviews, and production releases.',
          'Work with senior engineers to decompose ambiguous engineering problems into reliable software modules.'
        ],
        requirements: [
          'Graduating in 2025 or 2026 with a degree in B.Tech / B.E / M.Tech in CS, IT, or related STEM branches.',
          'Outstanding grasp of Data Structures (Arrays, Trees, Graphs, DP) and Algorithms.',
          'Solid comprehension of Object-Oriented Design, Operating Systems, and Database Management.'
        ],
        benefits: 'Relocation allowance, signing bonus, Amazon RSUs, premium medical insurance, extensive mentorship programs.'
      },
      {
        id: 'fr-2',
        company: 'Google India',
        logo_emoji: '🔍',
        role: 'Software Engineering Intern (Summer / Winter 2026)',
        location: 'Bengaluru / Hyderabad',
        experience: 'Student / Pre-final & Final Year',
        salary: '₹1,00,000 / month Stipend',
        type: 'Internship',
        tags: ['Algorithms', 'Data Structures', 'C++ / Java / Python', 'Problem Solving'],
        posted: '2 days ago',
        url: 'https://careers.google.com/jobs/results/?q=software%20engineer%20intern%20india',
        match: 96,
        overview: 'Google Software Engineering Internships offer undergraduate and postgraduate students real project ownership and a fast-track route to full-time SDE-1 placement upon graduation.',
        responsibilities: [
          'Write production code for core Google products used by over 1 billion people.',
          'Collaborate with a dedicated Google Host / Mentor on technical design, testing, and deployment.'
        ],
        requirements: [
          'Currently enrolled in a Bachelor, Master, or Dual Degree program in Computer Science or related STEM field.',
          'Strong coding foundation in C++, Java, or Python.'
        ],
        benefits: '₹1 Lakh/month stipend, travel and housing assistance, free meals, direct consideration for full-time conversion.'
      }
    ]
  }
}

const INDIAN_CITIES = ['All Cities (India)', 'Bengaluru', 'Hyderabad', 'Pune', 'Delhi NCR / Gurugram / Noida', 'Mumbai', 'Chennai', 'Remote (India)']

export default function JobListingsSection() {
  const [activeDomain, setActiveDomain] = useState('java')
  const [selectedCity, setSelectedCity] = useState('All Cities (India)')
  const [search, setSearch] = useState('')
  const [selectedJob, setSelectedJob] = useState(null)

  // Local storage persisted state
  const [applied, setApplied] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_placement_applied_jobs')
      return saved ? new Set(JSON.parse(saved)) : new Set()
    } catch {
      return new Set()
    }
  })

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_placement_saved_jobs')
      return saved ? new Set(JSON.parse(saved)) : new Set()
    } catch {
      return new Set()
    }
  })

  const currentDomain = DOMAIN_DATA[activeDomain] || DOMAIN_DATA['java']

  const toggleApply = (job) => {
    setApplied(prev => {
      const next = new Set(prev)
      if (next.has(job.id)) next.delete(job.id)
      else next.add(job.id)
      localStorage.setItem('ai_placement_applied_jobs', JSON.stringify(Array.from(next)))
      return next
    })
  }

  const toggleSave = (jobId) => {
    setSavedJobs(prev => {
      const next = new Set(prev)
      if (next.has(jobId)) next.delete(jobId)
      else next.add(jobId)
      localStorage.setItem('ai_placement_saved_jobs', JSON.stringify(Array.from(next)))
      return next
    })
  }

  // Filter jobs strictly within the current domain
  const filteredJobs = currentDomain.jobs.filter(j => {
    const q = search.toLowerCase()
    const matchSearch = j.role.toLowerCase().includes(q) ||
                        j.company.toLowerCase().includes(q) ||
                        j.tags.some(t => t.toLowerCase().includes(q))
    const matchCity = selectedCity === 'All Cities (India)' ||
                      j.location.toLowerCase().includes(selectedCity.toLowerCase().split('/')[0].trim().toLowerCase())
    return matchSearch && matchCity
  })

  return (
    <div className="section-wrap">
      {/* Clean White & Blue Header */}
      <div className="section-hero" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="section-hero-icon">
            💼
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h2 className="section-hero-title">Job Openings by Domain (India)</h2>
              <span className="badge badge-green">Verified Openings</span>
            </div>
            <p className="section-hero-sub">
              Browse role-segregated vacancies across top Indian tech hubs with in-depth job descriptions.
            </p>
          </div>
        </div>
      </div>

      {/* ── Strict Domain Navigation Tabs (White & Blue) ───── */}
      <div className="glass-card" style={{ padding: '14px 18px', marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: 10, letterSpacing: '0.04em' }}>
          Select Domain:
        </div>
        <div className="filter-tabs" style={{ gap: 6 }}>
          {Object.values(DOMAIN_DATA).map(dom => {
            const isActive = activeDomain === dom.id
            return (
              <button
                key={dom.id}
                className={`filter-tab${isActive ? ' active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 13 }}
                onClick={() => {
                  setActiveDomain(dom.id)
                  setSelectedJob(null)
                }}
              >
                <span>{dom.icon}</span>
                <span>{dom.title.split('(')[0].trim()}</span>
                <span style={{
                  background: isActive ? 'rgba(255,255,255,0.25)' : '#e2e8f0',
                  color: isActive ? '#fff' : '#475569',
                  padding: '1px 6px',
                  borderRadius: 10,
                  fontSize: 11,
                  fontWeight: 700
                }}>
                  {dom.jobs.length}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Domain Info Bar with City Filter */}
      <div className="glass-card" style={{ padding: '14px 18px', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, borderLeft: '3px solid #0a66c2' }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>
            {currentDomain.icon} {currentDomain.title}
          </div>
          <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 2 }}>
            {currentDomain.description}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>City:</span>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 180, padding: '6px 30px 6px 10px', fontSize: 13 }}
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
          >
            {INDIAN_CITIES.map(c => <option key={c} value={c}>📍 {c}</option>)}
          </select>
        </div>
      </div>

      {/* Search Bar inside Domain */}
      <div className="jobs-filters" style={{ marginBottom: 14 }}>
        <div className="input-wrapper" style={{ flex: 1, minWidth: 260 }}>
          <span className="input-icon">🔍</span>
          <input
            className="form-input"
            placeholder={`Search ${currentDomain.title.split('(')[0]} jobs by company, skills (e.g. Spring Boot, React, Kafka)...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="jobs-stats-row">
        <span>Showing: <b>{filteredJobs.length}</b> openings</span>
        <span>Applied: <b>{applied.size}</b></span>
        <span>Saved: <b>{savedJobs.size}</b></span>
        {selectedCity !== 'All Cities (India)' && <span>Location: <b style={{ color: '#0a66c2' }}>{selectedCity}</b></span>}
      </div>

      {/* Domain Job Cards List */}
      {filteredJobs.length === 0 ? (
        <div className="glass-card" style={{ padding: '48px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🔍</div>
          <h3 style={{ color: '#0f172a', fontSize: 16, marginBottom: 4 }}>No openings match your search</h3>
          <p style={{ color: '#64748b', fontSize: 13 }}>Try resetting the search query or changing the Indian city filter.</p>
          <button
            className="btn btn-secondary"
            style={{ marginTop: 12, width: 'auto' }}
            onClick={() => { setSearch(''); setSelectedCity('All Cities (India)'); }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="jobs-list">
          {filteredJobs.map((job) => {
            const isApplied = applied.has(job.id)
            const isSaved = savedJobs.has(job.id)
            const isExpanded = selectedJob?.id === job.id

            return (
              <div className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div className="job-logo">
                    {job.logo_emoji}
                  </div>

                  <div className="job-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="job-company" style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>
                        {job.company}
                      </span>
                      <span className="badge badge-blue">
                        📍 {job.location}
                      </span>
                      <span className="badge badge-orange">
                        {job.experience}
                      </span>
                    </div>

                    <div className="job-role" style={{ fontSize: 16, fontWeight: 800, marginTop: 3 }}>
                      {job.role}
                    </div>

                    <div className="job-meta" style={{ marginTop: 4 }}>
                      <span>💰 <b style={{ color: '#15803d' }}>{job.salary}</b></span>
                      <span>🕒 Posted {job.posted}</span>
                      <span>💼 {job.type}</span>
                    </div>
                  </div>

                  {/* Match */}
                  <div className="job-match-wrap">
                    <div className="job-match">
                      {job.match}%
                    </div>
                    <div className="job-match-label">Match</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="job-tags" style={{ marginTop: 10 }}>
                  {job.tags.map(tag => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="job-actions" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ width: 'auto', padding: '8px 18px', fontSize: 13, textDecoration: 'none' }}
                      onClick={() => {
                        if (!isApplied) toggleApply(job)
                      }}
                    >
                      🚀 Apply on Company Site ↗
                    </a>

                    <button
                      className="btn btn-secondary"
                      style={{ padding: '8px 14px', fontSize: 13 }}
                      onClick={() => setSelectedJob(isExpanded ? null : job)}
                    >
                      {isExpanded ? '▲ Hide Full Description' : '📄 View In-Depth Job Description'}
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className={`btn ${isApplied ? 'btn-secondary' : 'btn-ghost'}`}
                      style={{ padding: '6px 12px', fontSize: 12, color: isApplied ? '#16a34a' : '#475569' }}
                      onClick={() => toggleApply(job)}
                    >
                      {isApplied ? '✅ Applied' : 'Mark Applied'}
                    </button>

                    <button
                      className="btn btn-secondary"
                      style={{ padding: '6px 12px', fontSize: 12 }}
                      onClick={() => toggleSave(job.id)}
                    >
                      {isSaved ? '🔖 Saved' : '📌 Save'}
                    </button>
                  </div>
                </div>

                {/* ── IN-DEPTH EXPANDED JOB DESCRIPTION ───────── */}
                {isExpanded && (
                  <div
                    style={{
                      marginTop: 16,
                      padding: 20,
                      background: '#f8fafc',
                      borderRadius: 'var(--r-md)',
                      border: '1px solid #e2e8f0',
                      borderLeft: '4px solid #0a66c2',
                      fontSize: 13.5,
                      lineHeight: 1.6,
                      color: '#334155',
                      animation: 'slideDown 0.2s ease'
                    }}
                  >
                    {/* Overview */}
                    <div style={{ marginBottom: 16 }}>
                      <h4 style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
                        🏢 About the Role & Team:
                      </h4>
                      <p style={{ margin: 0, color: '#475569' }}>
                        {job.overview}
                      </p>
                    </div>

                    {/* Responsibilities */}
                    {job.responsibilities && (
                      <div style={{ marginBottom: 16 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
                          📋 Key Responsibilities & Day-to-Day:
                        </h4>
                        <ul style={{ paddingLeft: 18, margin: 0, color: '#475569' }}>
                          {job.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} style={{ marginBottom: 4 }}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Requirements */}
                    {job.requirements && (
                      <div style={{ marginBottom: 16 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
                          🎓 Eligibility & Technical Qualifications:
                        </h4>
                        <ul style={{ paddingLeft: 18, margin: 0, color: '#475569' }}>
                          {job.requirements.map((req, reqIdx) => (
                            <li key={reqIdx} style={{ marginBottom: 4 }}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Benefits */}
                    {job.benefits && (
                      <div style={{ marginBottom: 16 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 4 }}>
                          🎁 Benefits & Perks:
                        </h4>
                        <p style={{ margin: 0, color: '#475569' }}>
                          {job.benefits}
                        </p>
                      </div>
                    )}

                    {/* Official Apply Footer */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #e2e8f0', flexWrap: 'wrap', gap: 10 }}>
                      <span style={{ fontSize: 12, color: '#64748b' }}>
                        Application portal hosted by <b>{job.company}</b>
                      </span>
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        style={{ padding: '6px 14px', fontSize: 12, textDecoration: 'none' }}
                      >
                        Visit Official {job.company} Career Page ↗
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
