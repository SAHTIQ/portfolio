import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  GitBranch,
  GraduationCap,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import './App.css'

const resumePath = '/Mohammed_Sahtiq_S_Resume.pdf'
const currentYear = new Date().getFullYear()

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/SAHTIQ', icon: GitBranch },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/mohammedsahtiqs',
    icon: ArrowUpRight,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/ffPkHQwoN1',
    icon: Code2,
  },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  { title: 'Languages', skills: ['Java', 'Python', 'C', 'SQL'] },
  {
    title: 'Computer science',
    skills: ['Data structures & algorithms', 'Object-oriented programming'],
  },
  { title: 'AI / ML', skills: ['LLM integration', 'RAG', 'Embeddings', 'Vector search'] },
  { title: 'Data & tools', skills: ['PostgreSQL', 'Git', 'GitHub'] },
  { title: 'Frontend', skills: ['HTML', 'CSS'] },
]

const projects = [
  {
    id: 'resonex',
    title: 'Resonex',
    subtitle: 'Predictive maintenance for textile machinery',
    description:
      'A maintenance intelligence pipeline that turns machine signals and technical manuals into risk-ranked, source-cited guidance.',
    technologies: ['Python', 'PostgreSQL', 'LLM integration', 'RAG'],
    details: [
      'Built a modelled dataset pipeline covering 10,000 observations across 50 machines, with 45 engineered features.',
      'Reached 93.75% health accuracy (0.90 macro F1) on 10 unseen machines; no Critical case was classed as Good.',
    ],
    results: [
      { value: '93.75%', label: 'classification accuracy on 10 unseen machines' },
      { value: '0.83 R²', label: 'RUL · MAE 18.2 hours on unseen machines' },
    ],
    href: 'https://github.com/SAHTIQ/predictive_maintainance-with-rag',
    featured: true,
  },
  {
    id: 'risk-compliance',
    title: 'Visual Risk & Compliance Intelligence',
    subtitle: 'An AI-based risk and productivity platform',
    description:
      'A full-stack application for tracking financial risk, study habits and productivity, with forecasting and contextual insights.',
    technologies: ['Python', 'PostgreSQL', 'LLM integration'],
    details: [
      'Developed backend APIs and PostgreSQL integration for habits, study sessions, risk and analytics.',
      'Added scenario simulation, compliance scoring against OSHA and NFPA codes, and an AI assistant grounded in application data.',
    ],
    results: [
      { value: '0.82 R²', label: 'weekly expense forecast on modelled data' },
      { value: '30–365 days', label: 'what-if simulation horizon' },
    ],
    href: 'https://github.com/SAHTIQ/ai-based-visual-risk-and-compilance-system',
  },
  {
    id: 'pdf-chatbot',
    title: 'PDF Document Q&A Chatbot',
    subtitle: 'Local-first retrieval across multiple documents',
    description:
      'A locally run chatbot for asking follow-up questions across PDFs, with retrieval that keeps document processing on the user’s machine.',
    technologies: ['Python', 'RAG', 'Embeddings', 'Vector search'],
    details: [
      'Implemented chunking, embeddings, similarity and MMR retrieval, while skipping PDFs that were already indexed.',
      'Added filename and page citations, streaming responses, per-document search and saved chat sessions.',
    ],
    results: [
      { value: 'Local processing', label: 'documents stay off external APIs' },
      { value: 'Page citations', label: 'sources shown with answers' },
    ],
    href: 'https://github.com/SAHTIQ/pdf-chatbot1',
  },
]

function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article
      className={`project-card${project.featured ? ' project-card--featured' : ''}`}
      id={project.id}
      data-reveal
    >
      <div className="project-card__topline">
        <span className="project-card__kind">
          {project.featured ? 'Featured project' : 'Selected project'}
        </span>
        <ExternalLink
          href={project.href}
          className="project-card__repo"
        >
          View repository <ArrowUpRight size={16} aria-hidden="true" />
        </ExternalLink>
      </div>

      <div className="project-card__body">
        <div className="project-card__intro">
          <h3>{project.title}</h3>
          <p className="project-card__subtitle">{project.subtitle}</p>
          <p className="project-card__description">{project.description}</p>
        </div>

        <div className="project-card__work">
          <ul className="project-card__details">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <div className="project-card__results" aria-label="Project results">
            {project.results.map((result) => (
              <div className="project-result" key={result.label}>
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ul className="tag-list" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="wordmark" href="#home" aria-label="Mohammed Sahtiq, home" onClick={closeMenu}>
            <span className="wordmark__mark">S</span>
            <span>SAHTIQ</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a href={link.href} key={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="site-nav__resume" href={resumePath} download="Mohammed_Sahtiq_S_Resume.pdf">
              Resume <ArrowDownToLine size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="container hero__inner">
            <div className="hero__copy">
              <p className="eyebrow"><span className="eyebrow__dot" /> AI &amp; software development</p>
              <h1>
                Hi, I’m
                <br />
                <span>Mohammed Sahtiq.</span>
              </h1>
              <p className="hero__lead">
                Building intelligent solutions through software development and AI.
              </p>
              <p className="hero__summary">
                I’m an Artificial Intelligence and Data Science student who enjoys turning
                technical ideas into practical applications and thoughtful software.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#projects">
                  Explore my work <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a className="button button--quiet" href={resumePath} download="Mohammed_Sahtiq_S_Resume.pdf">
                  Download résumé <ArrowDownToLine size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero__socials" aria-label="Social profiles">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <ExternalLink className="social-link" href={href} key={label}>
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </ExternalLink>
                ))}
              </div>
            </div>

            <a className="hero-note" href="#resonex" aria-label="Read about the Resonex project">
              <div className="hero-note__top">
                <span>Selected project</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <p className="hero-note__title">Resonex</p>
              <p className="hero-note__copy">
                Predictive maintenance for textile machinery, bringing together modelled
                machine data and source-cited guidance.
              </p>
              <div className="hero-note__result">
                <strong>93.75%</strong>
                <span>health classification accuracy</span>
              </div>
              <span className="hero-note__location">Thoothukudi, Tamil Nadu</span>
            </a>
          </div>
          <a className="hero__scroll" href="#about">
            Scroll to explore <span />
          </a>
        </section>

        <section className="section-wrap section-wrap--border" id="about">
          <div className="container section-grid">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">A little about me</p>
              <h2>Curiosity, shaped into useful work.</h2>
            </div>
            <div className="about-copy" data-reveal>
              <p className="body-copy body-copy--lead">
                I’m pursuing a B.Tech in Artificial Intelligence and Data Science at Bannari
                Amman Institute of Technology.
              </p>
              <p className="body-copy">
                My interests sit at the intersection of software development, AI and machine
                learning. I’m proficient in Java, enjoy solving programming problems, and
                have hands-on experience building AI-based applications—from predictive
                maintenance to document question answering.
              </p>
              <p className="body-copy">
                I’m motivated by learning new technologies and applying problem-solving
                skills to real-world challenges.
              </p>
              <a className="text-link" href="#projects">
                See what I’ve been building <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-wrap section-wrap--soft" id="skills">
          <div className="container">
            <div className="section-heading section-heading--wide" data-reveal>
              <p className="eyebrow">Technical skills</p>
              <h2>Tools I use to solve problems.</h2>
              <p className="section-intro">
                A growing toolkit across programming, data and applied AI.
              </p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title} data-reveal>
                  <span className="skill-group__index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap" id="projects">
          <div className="container">
            <div className="projects-heading" data-reveal>
              <div className="section-heading">
                <p className="eyebrow">Selected work</p>
                <h2>Projects built around real questions.</h2>
              </div>
              <p className="section-intro">
                Applied AI, considered engineering and a focus on making the result useful.
              </p>
            </div>
            <div className="projects-list">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-wrap--border" id="experience">
          <div className="container section-grid">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Experience</p>
              <h2>Learning by building.</h2>
            </div>
            <article className="experience-entry" data-reveal>
              <div className="experience-entry__heading">
                <div className="experience-entry__icon"><BriefcaseBusiness size={19} aria-hidden="true" /></div>
                <div>
                  <p className="experience-entry__organization">Infosys Springboard</p>
                  <h3>Virtual Internship 7.0 · AI Domain</h3>
                </div>
                <span className="experience-entry__date">Aug – Oct 2026</span>
              </div>
              <div className="experience-entry__content">
                <p className="experience-entry__project">AI-Based Visual Risk and Compliance Intelligence System</p>
                <p className="body-copy">
                  Developed a full-stack platform for financial risk, study habits and
                  productivity, backed by PostgreSQL and forecasting models.
                </p>
                <ExternalLink
                  className="text-link"
                  href="https://github.com/SAHTIQ/ai-based-visual-risk-and-compilance-system"
                >
                  View internship project <ArrowUpRight size={16} aria-hidden="true" />
                </ExternalLink>
              </div>
            </article>
          </div>
        </section>

        <section className="section-wrap section-wrap--soft" id="education">
          <div className="container section-grid">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Education</p>
              <h2>Building a strong foundation.</h2>
            </div>
            <article className="education-entry" data-reveal>
              <div className="education-entry__icon"><GraduationCap size={21} aria-hidden="true" /></div>
              <div className="education-entry__main">
                <p className="education-entry__school">Bannari Amman Institute of Technology</p>
                <h3>B.Tech — Artificial Intelligence and Data Science</h3>
                <p className="education-entry__place">Tamil Nadu, India</p>
              </div>
              <div className="education-entry__facts">
                <span>2024 – 2028</span>
                <span>CGPA&nbsp; 7.33 / 10</span>
              </div>
            </article>
          </div>
        </section>

        <section className="section-wrap" id="recognition">
          <div className="container">
            <div className="section-heading section-heading--wide" data-reveal>
              <p className="eyebrow">Recognition</p>
              <h2>Milestones along the way.</h2>
            </div>
            <div className="recognition-grid">
              <article className="recognition-item" data-reveal>
                <div className="recognition-item__icon"><Award size={20} aria-hidden="true" /></div>
                <div>
                  <p className="recognition-item__type">Certification · February 2026</p>
                  <h3>Oracle Certified Professional: Java SE 17 Developer</h3>
                </div>
              </article>
              <article className="recognition-item" data-reveal>
                <div className="recognition-item__icon"><BookOpen size={20} aria-hidden="true" /></div>
                <div>
                  <p className="recognition-item__type">Second Prize · XENORAZZ 2K26 · October 2026</p>
                  <h3>Paper Presentation, DMI Engineering College</h3>
                  <p className="body-copy">
                    “Resonex: Predictive Maintenance System for MSME Textile Machinery using
                    Vibration &amp; Thermal Data”
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-section__inner" data-reveal>
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2>Let’s build something meaningful.</h2>
              <p className="contact-section__copy">
                Have an opportunity, a project idea or a good technical question? I’d be
                glad to hear from you.
              </p>
            </div>
            <div className="contact-section__actions">
              <a className="button button--light" href="mailto:sahtiqsahtiq41@gmail.com">
                <Mail size={17} aria-hidden="true" />
                sahtiqsahtiq41@gmail.com
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <div className="contact-section__socials">
                {socialLinks.map(({ label, href }) => (
                  <ExternalLink href={href} key={label}>
                    {label} <ArrowUpRight size={14} aria-hidden="true" />
                  </ExternalLink>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="wordmark wordmark--footer" href="#home">
            <span className="wordmark__mark">S</span>
            <span>SAHTIQ</span>
          </a>
          <p>Designed &amp; developed by Mohammed Sahtiq.</p>
          <span>© {currentYear}</span>
        </div>
      </footer>
    </>
  )
}

export default App
