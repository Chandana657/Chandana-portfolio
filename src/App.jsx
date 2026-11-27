
import { useEffect } from 'react'
import './App.css'

const skills = [
  { category: 'Programming', items: ['R', 'Java', 'Python'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Python', 'Flask', 'REST APIs'] },
  { category: 'Database', items: ['MySQL'] },
  { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'VS Code'] },
  { category: 'Data Analytics', items: ['Excel', 'Power BI'] },
]

const projects = [
  {
    number: '01',
    name: 'DevPulse',
    type: 'FULL-STACK WEB APPLICATION',
    description:
      'A developer productivity and skill tracker that helps users record learning progress, manage goals, track projects and understand their productivity through analytics.',
    technologies: ['React', 'Flask', 'PostgreSQL', 'Redis', 'Docker'],
    github: 'https://github.com/Chandana657/DevPulse',
    accent: 'purple',
  },
  {
    number: '02',
    name: 'Online Exam Surveillance System',
    type: 'AI-BASED EXAM PROCTORING',
    description:
      'An online exam monitoring system that verifies student identity using FaceNet and monitors exam activity using OpenCV, with alerts for suspicious behaviour.',
    technologies: ['Python', 'Flask', 'OpenCV', 'FaceNet', 'MySQL'],
    github:
      'https://github.com/Chandana657/Online-Exam-Surveillance-System',
    accent: 'blue',
  },
  {
    number: '03',
    name: 'Darukaa-earth',
    type: 'GEOSPATIAL FULL-STACK APPLICATION',
    description:
      'A full-stack geospatial application built around mapping functionality, spatial data and geographic information.',
    technologies: ['Python', 'Flask', 'PostgreSQL', 'PostGIS', 'React'],
    github: 'https://github.com/Chandana657/Darukaa-earth',
    accent: 'pink',
  },
  {
    number: '04',
    name: 'Mini E-commerce Website',
    type: 'FRONTEND WEB DEVELOPMENT',
    description:
      'A beginner-friendly e-commerce website featuring product listings and a shopping cart, built using HTML, CSS and JavaScript.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Chandana657/mini-ecommerce',
    accent: 'purple',
  },
]

function App() {
  useEffect(() => {
    document.title = 'Chandana S. | Full-Stack Developer'

    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Chandana<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero */}
      <main id="home" className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO INTERNSHIP OPPORTUNITIES
          </div>

          <p className="intro">Hello, I'm</p>

          <h1>
            S. <span>Chandana</span>
          </h1>

          <h2>
            Aspiring Software Developer
            <br />
            <span>& Full-Stack Developer</span>
          </h2>

          <p className="hero-description">
            I build practical digital solutions through code,
            creativity and problem-solving. Passionate about
            software development, full-stack applications and
            data-driven technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/Chandana657" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/chandanaconnect/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>

          <div className="profile-card">
            <div className="card-top">
              <span>PORTFOLIO / 2026</span>
              <span className="card-dot"></span>
            </div>

            <div className="avatar">C<span>.</span></div>

            <h3>Turning Ideas</h3>
            <h3 className="gradient-text">Into Solutions.</h3>

            <p>Code · Create · Innovate</p>

            <div className="card-bottom">
              <span>PYTHON</span>
              <span>REACT</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="floating-tag tag-one">✦ Problem Solver</div>
          <div className="floating-tag tag-two">&lt; Developer /&gt;</div>
        </div>
      </main>

      <footer className="hero-footer">
        <span>COMPUTER SCIENCE ENGINEERING</span>
        <span>BASED IN INDIA</span>
        <span>© 2026 CHANDANA</span>
      </footer>

      {/* About */}
      <section id="about" className="section about-section">
        <div className="section-heading reveal">
          <span className="eyebrow">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>A little about my journey and what drives me.</p>
        </div>

        <div className="about-grid">
          <div className="about-copy reveal">
            <h3>Curious mind. <span>Builder's mindset.</span></h3>
            <p>
              I'm a Computer Science Engineering student interested
              in software development, full-stack engineering and
              data analytics.
            </p>
            <p>
              I enjoy turning ideas into practical applications,
              exploring new technologies and solving problems
              through thoughtful development.
            </p>
            <p>
              Through my projects, I've gained hands-on experience
              working with frontend interfaces, backend APIs,
              databases and application development.
            </p>
          </div>

          <div className="about-highlights reveal">
            <div className="highlight-card">
              <span className="highlight-icon">⌘</span>
              <h4>Problem Solving</h4>
              <p>Enjoying logical thinking and building useful solutions.</p>
            </div>
            <div className="highlight-card">
              <span className="highlight-icon">✧</span>
              <h4>Continuous Learning</h4>
              <p>Exploring technologies and improving development skills.</p>
            </div>
            <div className="highlight-card">
              <span className="highlight-icon">◈</span>
              <h4>Building Projects</h4>
              <p>Applying technical knowledge to practical applications.</p>
            </div>
            <div className="highlight-card">
              <span className="highlight-icon">◎</span>
              <h4>Creative Thinking</h4>
              <p>Combining functionality with thoughtful user experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="section-heading reveal">
          <span className="eyebrow">MY TECH STACK</span>
          <h2>Technical <span>Skills.</span></h2>
          <p>Technologies and tools I use to bring ideas to life.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              className="skill-card reveal"
              key={skill.category}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="skill-card-top">
                <span className="skill-symbol">
                  {['⌘', '◫', '⌁', '▤', '⚙', '▥'][index]}
                </span>
                <span className="skill-number">0{index + 1}</span>
              </div>
              <h3>{skill.category}</h3>
              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects-section">
        <div className="section-heading reveal">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Featured <span>Projects.</span></h2>
          <p>A selection of projects I've developed and worked on.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card ${project.accent} reveal`}
              key={project.number}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="project-top">
                <span className="project-number">{project.number} / 04</span>
                <span className="project-arrow">↗</span>
              </div>

              <div className="project-visual">
                <span>{project.number}</span>
                <div className="project-orbit"></div>
              </div>

              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section education-section">
        <div className="section-heading reveal">
          <span className="eyebrow">MY BACKGROUND</span>
          <h2>Education & <span>Learning.</span></h2>
          <p>The academic foundation behind my technical journey.</p>
        </div>

        <div className="education-card reveal">
          <div className="education-icon">✧</div>
          <div>
            <span className="eyebrow">UNDERGRADUATE</span>
            <h3>Bachelor of Engineering</h3>
            <h4>Computer Science Engineering</h4>
            <p>
              Currently pursuing my degree and building practical
              knowledge through coursework and projects.
            </p>
          </div>
          <span className="education-status">In Progress</span>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <div className="contact-card reveal">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>Have an opportunity or idea?</h2>
          <h2 className="gradient-text">Let's build something great.</h2>
          <p>
            I'm interested in internship opportunities, learning
            experiences and connecting with people in technology.
          </p>

          <div className="contact-buttons">
            <a href="https://www.linkedin.com/in/chandanaconnect/" target="_blank" rel="noreferrer">
              Connect on LinkedIn ↗
            </a>
            <a href="https://github.com/Chandana657" target="_blank" rel="noreferrer">
              Explore GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* Bottom */}
      <footer className="site-footer">
        <a href="#home" className="logo">Chandana<span>.</span></a>
        <p>Designed & built with care by Chandana.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
