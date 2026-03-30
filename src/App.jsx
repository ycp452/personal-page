import './App.css'

const skills = [
  { name: 'Python', emoji: '🐍' },
  // { name: 'JavaScript', emoji: '⚡' },
  // { name: 'React', emoji: '⚛️' },
  { name: 'Linux', emoji: '🐧' },
  { name: 'Networking', emoji: '🌐' },
  // { name: 'Cybersecurity', emoji: '🔐' },
]

const interests = [
  { label: 'Badminton', icon: '🏸' },
  { label: 'Reading', icon: '📚' },
  { label: 'Learning Languages', icon: '🌏' },
]

const timeline = [
]

function App() {
  return (
    <div className="page">
      {/* ── HEADER ── */}
      <header className="site-header">
        <nav className="nav">
          <span className="nav-logo">彭昱齊</span>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#interests">Interests</a></li>
            <li><a href="#goals">Goals</a></li>
          </ul>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="hero">
        {/* <div className="hero-avatar">彭昱齊</div> */}
        <h1 className="hero-title">Hi, I'm <span className="accent">彭昱齊</span></h1>
        <p className="hero-subtitle">Lifelong Learner</p>
        <div className="hero-badges">
          {/* <span className="badge">🎓 University Student</span> */}
        </div>
        <a href="#about" className="hero-cta">Learn more about me ↓</a>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-card">
          <div className="about-text">
            <p>
              Hi, I'm 彭昱齊, majoring in EECS (Electrical Engineering and Computer Science) at National Taiwan University, originally from Taiwan.
              I'm drawn to the intersection of software and systems — the kind of work that happens close to the metal.
            </p>
            <p>
              My main interests lie in <strong>automation</strong>, <strong>system operations</strong>, and <strong>virtualization technologies</strong> like virtual machines and containers.
              I enjoy digging into how operating systems and infrastructure actually function, not just how to use them.
            </p>
            <p>
              Outside of class, I play <em>badminton</em> 🏸 to stay active and I'm learning <em>German</em> 🇩🇪 in my spare time —
              partly because I dream of one day <strong>living and working in Europe</strong>.
            </p>
            <p>
              Going forward, I want to strengthen my skills in <strong>Linux internals</strong>, <strong>network security</strong>, and <strong>cloud infrastructure</strong>.
              My goal is to build real hands-on experience and develop the mindset to think like both an attacker and a defender.
            </p>
          </div>
          {/* <div className="about-info">
            <div className="info-item"><span className="info-icon">🏫</span><span>National University — CS Dept.</span></div>
            <div className="info-item"><span className="info-icon">📍</span><span>Taiwan</span></div>
            <div className="info-item"><span className="info-icon">📧</span><span>pengyuqi@example.com</span></div>
            <div className="info-item"><span className="info-icon">🐙</span><span>github.com/pengyuqi</span></div>
          </div> */}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section section-alt">
        <h2 className="section-title">Skills &amp; Tools</h2>
        <div className="skills-grid">
          {skills.map(s => (
            <div key={s.name} className="skill-card">
              <span className="skill-emoji">{s.emoji}</span>
              <span className="skill-name">{s.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── INTERESTS ── */}
      <section id="interests" className="section">
        <h2 className="section-title">Interests &amp; Hobbies</h2>
        <div className="interests-grid">
          {interests.map(i => (
            <div key={i.label} className="interest-chip">
              <span>{i.icon}</span> {i.label}
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section id="goals" className="section section-alt">
        <h2 className="section-title">My Journey &amp; Goals</h2>
        <div className="timeline">
          {timeline.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-dot"></div>
              <div className="timeline-text">{item.text}</div>
            </div>
          ))}
        </div>
        <div className="goals-box">
          <h3>Future Goals</h3>
          <ul>
            <li>Contribute to open-source security tools</li>
            <li>Intern at a cybersecurity firm</li>
            <li>Master cloud security and DevSecOps practices</li>
            <li>Live and work in Europe</li>
            <li>Travel around the world</li>
          </ul>
        </div>
      </section>

      {/* ── FOOTER ── */}
      {/* <footer className="site-footer">
        <p>© 2026 Yuchi Peng · Built with React &amp; Vite 💜</p>
      </footer> */}
    </div>
  )
}

export default App
