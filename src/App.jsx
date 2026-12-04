import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  SiD3,
  SiFastapi,
  SiFlask,
  SiGooglegemini,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiPython,
  SiReact,
  SiSqlite,
} from 'react-icons/si';
import {
  faArrowDown,
  faArrowUpRightFromSquare,
  faAward,
  faBars,
  faBrain,
  faBriefcase,
  faCloud,
  faCode,
  faCoins,
  faCompress,
  faDatabase,
  faEnvelope,
  faExpand,
  faEye,
  faGraduationCap,
  faLaptopCode,
  faLocationDot,
  faSchool,
  faServer,
  faShoppingBasket,
  faXmark,
  faChartLine,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

function RestApiIcon() {
  return (
    <svg className="custom-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h10M7 17h10M7 7v10M17 7v10" />
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="7" r="2.5" />
      <circle cx="7" cy="17" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
    </svg>
  );
}

function SarvamAiIcon() {
  return (
    <svg className="custom-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 10v4m4-8v12m4-15v18m4-13v8m4-5v2" />
    </svg>
  );
}

function SmolVlmIcon() {
  return (
    <svg className="custom-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12s3.2-6 9-6 9 6 9 6-3.2 6-9 6-9-6-9-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="m18.5 3 .7 1.8L21 5.5l-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
    </svg>
  );
}

function TwilioOtpIcon() {
  return (
    <svg className="custom-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5.5h14A2.5 2.5 0 0 1 21.5 8v8a2.5 2.5 0 0 1-2.5 2.5h-5l-4.5 3v-3H5A2.5 2.5 0 0 1 2.5 16V8A2.5 2.5 0 0 1 5 5.5Z" />
      <circle cx="8" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="16" cy="12" r="1" />
    </svg>
  );
}

const projectTechnologyIcons = {
  'D3.js': SiD3,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  'Gemini API': SiGooglegemini,
  'Google Gemini': SiGooglegemini,
  JavaScript: SiJavascript,
  JWT: SiJsonwebtokens,
  MongoDB: SiMongodb,
  Python: SiPython,
  React: SiReact,
  'REST APIs': RestApiIcon,
  'Sarvam AI': SarvamAiIcon,
  SmolVLM: SmolVlmIcon,
  SQLite: SiSqlite,
  'Twilio OTP': TwilioOtpIcon,
};

const projectTechnologyColors = {
  'D3.js': '#f9a03c',
  FastAPI: '#009688',
  Flask: 'var(--text)',
  'Gemini API': '#8e75b2',
  'Google Gemini': '#8e75b2',
  JavaScript: '#f0db4f',
  JWT: '#d63aff',
  MongoDB: '#47a248',
  Python: '#3776ab',
  React: '#61dafb',
  'REST APIs': 'var(--accent-strong)',
  'Sarvam AI': 'var(--accent-strong)',
  SmolVLM: 'var(--accent-strong)',
  SQLite: '#0f80cc',
  'Twilio OTP': '#f22f46',
};

const navigation = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

const profileLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Thirunavukarasu21',
    icon: faGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/thirunavukarasu-thirupathi-05550b320/',
    icon: faLinkedin,
  },
];

const skillGroups = [
  {
    name: 'Frontend',
    icon: faLaptopCode,
    skills: ['React.js', 'HTML', 'CSS', 'JavaScript', 'D3.js'],
  },
  {
    name: 'Backend',
    icon: faServer,
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    name: 'Database',
    icon: faDatabase,
    skills: ['MySQL', 'MongoDB', 'SQLite'],
  },
  {
    name: 'Cloud & DevOps',
    icon: faCloud,
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
  },
  {
    name: 'AI / ML',
    icon: faBrain,
    skills: ['Google Gemini', 'SmolVLM', 'Sarvam AI', 'Applied AI/ML Integration'],
  },
  {
    name: 'Programming Languages',
    icon: faCode,
    skills: ['Java', 'Python'],
  },
];

const experience = [
  {
    company: 'SPIC – Southern Petrochemical Industries Corporation Ltd.',
    role: 'IT Applications & Database Intern',
    period: 'December 2025 – January 2026',
    location: 'Chennai, India',
    linkedinUrl: 'https://lnkd.in/p/gBbRBxEp',
    details: [
      'Developed SQL queries for relational databases and supported compliance reporting.',
      'Maintained internal enterprise applications and resolved production issues.',
      'Collaborated with senior engineers on database troubleshooting and automated reporting workflows.',
    ],
  },
  {
    company: 'Turbo Energy Private Limited',
    role: 'Enterprise Applications Intern',
    period: 'June 2025 – July 2025',
    location: 'Chennai, India',
    linkedinUrl: 'https://lnkd.in/p/gq4M-GUK',
    details: [
      'Maintained internal web dashboards for operational teams.',
      'Performed software testing, debugging, and defect resolution.',
      'Supported automated reporting, technical documentation, and version-control practices.',
    ],
  },
];

const education = [
  {
    institution: 'Sri Venkateswara College of Engineering',
    qualification: 'Bachelor of Engineering (B.E.) in Computer Science and Engineering',
    location: 'Chennai, Tamil Nadu, India',
    period: '2023–2027',
    cgpa: '7.53/10',
    icon: faGraduationCap,
  },
  {
    institution: "St. Antony's Matriculation Higher Secondary School",
    qualification: 'Higher Secondary Education – Mathematics with Computer Science',
    location: 'Chennai, Tamil Nadu, India',
    period: '2022–2023',
    academicScore: '70.67/100',
    icon: faSchool,
  },
  {
    institution: "St. Antony's Matriculation Higher Secondary School",
    qualification: 'Secondary Education – General Studies',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Completed: 2021',
    icon: faSchool,
  },
];

const projects = [
  {
    name: 'Rusi',
    subtitle: 'AI-Powered Kitchen Management System',
    description:
      'Built a full-stack AI platform enabling real-time pantry tracking and personalized recipe generation.',
    detail:
      'Integrated Google Gemini for vision, SmolVLM for video, and Sarvam AI for voice. Secure JWT and Twilio OTP authentication supports scalable multiuser access.',
    icon: faShoppingBasket,
    theme: 'rusi',
    githubUrl: 'https://github.com/Thirunavukarasu21/RUSI-AI',
    highlights: ['~92% ingredient detection accuracy', '40% less lookup time', '30% better auth reliability'],
    technologies: ['FastAPI', 'React', 'MongoDB', 'Google Gemini', 'Sarvam AI', 'SmolVLM', 'JWT', 'Twilio OTP'],
  },
  {
    name: 'AltCred',
    subtitle: 'Alternative Credit Scoring & Lending Platform',
    description:
      'Engineered a Flask-based alternative credit scoring platform that analyzes individual UPI transaction history and financial behavior.',
    detail:
      'Implemented data structures, algorithms, and REST APIs to evaluate borrower risk and generate credit scores, enabling faster lending decisions.',
    icon: faCoins,
    theme: 'altcred',
    githubUrl: 'https://github.com/Thirunavukarasu21/Altcred',
    highlights: ['94% loan eligibility classification accuracy', '42% less manual assessment time'],
    technologies: ['Python', 'Flask', 'SQLite', 'REST APIs'],
  },
  {
    name: 'SocialSage',
    subtitle: 'AI-Powered Community Analytics Dashboard',
    description:
      'Developed responsive React interfaces for an AI-powered analytics dashboard with real-time metrics and interactive network graph visualizations.',
    detail:
      'Built interactive D3.js visualizations and integrated a Gemini-powered chatbot to deliver AI-driven responses and improve user interaction.',
    icon: faChartLine,
    theme: 'socialsage',
    githubUrl: 'https://github.com/Thirunavukarasu21/SocialSage',
    highlights: ['Real-time metrics', 'Interactive network graphs', 'Gemini-powered chatbot'],
    technologies: ['React', 'D3.js', 'Gemini API', 'JavaScript', 'REST APIs'],
  },
];

const achievements = [
  {
    title: 'Research Paper',
    detail: 'Co-authored and presented “Intelligent Behavioral Honeypot Framework for Adaptive Cyber Defense” at PEACE 2026; accepted for Scopus-indexed publication.',
    linkedinUrl: 'https://lnkd.in/p/g5GG3hxG',
  },
  {
    title: 'Smart India Hackathon (SIH) 2024',
    detail: 'Recognized among the Top 50 participants at Sri Venkateswara College of Engineering (SVCE) during the Smart India Hackathon (SIH) 2024 internal selection.',
    certificateUrl: '/sih-2024-certificate.pdf',
  },
  {
    title: 'Ethical Hacking',
    detail: 'NPTEL, IIT Madras (2024).',
    certificateUrl: '/ethical-hacking-certificate.pdf',
    certificateLabel: 'View certificate',
  },
  {
    title: 'Network Security Essentials',
    detail: 'Infosys Springboard (2026).',
    certificateUrl: '/infosys-network-security-certificate.pdf',
  },
];

function ProfileLinks({ compact = false }) {
  return (
    <div className={`profile-links${compact ? ' profile-links--compact' : ''}`}>
      {profileLinks.map((link) => (
        <a
          href={link.href}
          key={link.label}
          target="_blank"
          rel="noreferrer"
          aria-label={`${link.label} profile (opens in a new tab)`}
        >
          <FontAwesomeIcon icon={link.icon} aria-hidden="true" />
          {!compact && <span>{link.label}</span>}
        </a>
      ))}
    </div>
  );
}

function Section({ id, title, eyebrow, children, className = '' }) {
  return (
    <section id={id} className={`content-section reveal ${className}`}>
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'
  ));
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeFullscreen, setResumeFullscreen] = useState(false);
  const resumeDialogRef = useRef(null);
  const resumeTriggerRef = useRef(null);
  const resumeWasOpenRef = useRef(false);

  const openResume = () => {
    setResumeOpen(true);
  };

  const closeResume = () => {
    setResumeOpen(false);
    setResumeFullscreen(false);
  };

  useEffect(() => {
    if (resumeOpen) {
      resumeWasOpenRef.current = true;
      resumeDialogRef.current?.focus();
    } else if (resumeWasOpenRef.current) {
      resumeWasOpenRef.current = false;
      resumeTriggerRef.current?.focus();
    }
  }, [resumeOpen]);

  useEffect(() => {
    if (!resumeOpen) return undefined;

    const handleResumeKeys = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeResume();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = resumeDialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), iframe',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (
        event.shiftKey
        && (activeElement === firstElement || activeElement === resumeDialogRef.current)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey
        && (activeElement === lastElement || activeElement === resumeDialogRef.current)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleResumeKeys);
    return () => document.removeEventListener('keydown', handleResumeKeys);
  }, [resumeOpen]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    let revealObserver;

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      revealElements.forEach((element) => revealObserver.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add('is-visible'));
    }

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let currentSection = 'home';

      navigation.forEach(([id]) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) currentSection = id;
      });

      setActiveSection((current) => (current === currentSection ? current : currentSection));
    };

    const closeMenuOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('keydown', closeMenuOnEscape);
    updateActiveSection();

    return () => {
      revealObserver?.disconnect();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('keydown', closeMenuOnEscape);
    };
  }, []);

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-orb ambient-orb--violet" />
        <span className="ambient-orb ambient-orb--cyan" />
        <span className="ambient-orb ambient-orb--rose" />
        <span className="ambient-stars" />
      </div>

      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="T.R. Thirunavukarasu — Home">
            <span className="brand-mark">TR<span>.</span></span>
            <span className="brand-name">Thirunavukarasu</span>
          </a>

          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
            {navigation.map(([id, label]) => (
              <a
                className={`nav-link${activeSection === id ? ' is-active' : ''}`}
                href={`#${id}`}
                key={id}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="nav-controls">
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'light'}
            >
              {theme === 'dark' ? (
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.42 1.42" />
                  <path d="m17.65 17.65 1.42 1.42" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.35 17.65-1.42 1.42" />
                  <path d="m19.07 4.93-1.42 1.42" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
                </svg>
              )}
            </button>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <main className="page-content">
        <section id="home" className="hero-section reveal" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Hey, I&apos;m
              <span>T.R.</span>
              <span>Thirunavukarasu</span>
            </h1>
            <p className="hero-role">
              <span>Full-Stack Developer</span>
              <i aria-hidden="true">|</i>
              <span>AI Engineer</span>
            </p>
            <p className="hero-intro">
              Turning creative ideas into powerful web applications and intelligent digital
              experiences.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#projects">
                View projects <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
              <button
                className="button button--secondary"
                type="button"
                onClick={openResume}
                aria-haspopup="dialog"
                ref={resumeTriggerRef}
              >
                View resume <FontAwesomeIcon icon={faEye} aria-hidden="true" />
              </button>
            </div>
            <ProfileLinks />
          </div>

          <div className="hero-visual">
            <img
              className="hero-workspace-image"
              src="/developer-workspace-themed.png"
              alt="A developer viewed from behind at a desk with two monitors, a laptop, keyboard, mouse, plants, and an ergonomic chair."
              width="1376"
              height="768"
              fetchpriority="high"
            />
          </div>
          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
          </a>
        </section>

        <Section id="about" title="A little about me" eyebrow="ABOUT">
          <div className="about-layout">
            <div className="about-card glass-card">
              <p>
                I&apos;m a Computer Science and Engineering student at Sri Venkateswara College of
                Engineering, Chennai. I enjoy turning ideas into useful software—from responsive
                web applications to AI-powered tools that solve practical problems.
              </p>
              <p>
                I work across frontend and backend development, databases, and applied AI/ML, and
                I&apos;m always curious about building products that feel clear, thoughtful, and
                genuinely helpful.
              </p>
              <p className="location-line">
                <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                Chennai, Tamil Nadu, India
              </p>
            </div>
            <div className="about-focus">
              <article className="focus-card glass-card">
                <span className="focus-icon"><FontAwesomeIcon icon={faLaptopCode} aria-hidden="true" /></span>
                <div><h3>Full-stack development</h3><p>From interface to API</p></div>
              </article>
              <article className="focus-card glass-card">
                <span className="focus-icon"><FontAwesomeIcon icon={faBrain} aria-hidden="true" /></span>
                <div><h3>Applied AI / ML</h3><p>Intelligence with purpose</p></div>
              </article>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Tools I work with" eyebrow="TECHNICAL SKILLS">
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card glass-card" key={group.name} style={{ '--card-order': index }}>
                <div className="skill-heading">
                  <span className="skill-icon"><FontAwesomeIcon icon={group.icon} aria-hidden="true" /></span>
                  <h3>{group.name}</h3>
                </div>
                <ul className="tag-list">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Where I&apos;ve learned" eyebrow="EXPERIENCE">
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-card glass-card reveal" key={item.company}>
                <div className="timeline-rail" aria-hidden="true">
                  <span className="timeline-icon"><FontAwesomeIcon icon={faBriefcase} aria-hidden="true" /></span>
                  {index === 0 && <span className="timeline-line" />}
                </div>
                <div className="experience-content">
                  <div className="card-heading">
                    <div>
                      <p className="company-label">{item.company}</p>
                      <h3>{item.role}</h3>
                      <p className="muted">{item.location}</p>
                    </div>
                    <p className="date-label">{item.period}</p>
                  </div>
                  <ul className="detail-list">
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  {item.linkedinUrl && (
                    <a
                      className="experience-link"
                      href={item.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View the ${item.company} internship post on LinkedIn`}
                    >
                      <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
                      View LinkedIn post
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Selected projects" eyebrow="THINGS I&apos;VE BUILT">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className={`project-card glass-card project-card--${project.theme}`} key={project.name}>
                <div className="project-art" aria-hidden="true">
                  <span className="art-orbit art-orbit--one" />
                  <span className="art-orbit art-orbit--two" />
                  <span className="art-glow" />
                  <div className="art-content">
                    <span className="art-index">PROJECT 0{index + 1}</span>
                    <FontAwesomeIcon className="art-icon" icon={project.icon} />
                    <span className="art-name">{project.name}</span>
                    <span className="art-caption">AI · WEB · APPLICATIONS</span>
                  </div>
                </div>
                <div className="project-body">
                  <p className="project-index">0{index + 1} <span>/ 03</span></p>
                  <h3>{project.name}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <p className="project-detail">{project.detail}</p>
                  <ul className="project-highlights" aria-label="Project highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <ul className="tag-list project-tags" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => {
                      const TechnologyIcon = projectTechnologyIcons[technology];
                      return (
                        <li className="project-tech-item" data-tooltip={technology} key={technology}>
                          <span
                            className="project-tech-icon"
                            role="img"
                            aria-label={technology}
                            title={technology}
                            tabIndex={0}
                            style={{ color: projectTechnologyColors[technology] }}
                          >
                            <TechnologyIcon />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  {project.githubUrl && (
                    <a
                      className="project-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                    >
                      <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                      View on GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Milestones & recognition" eyebrow="ACHIEVEMENTS">
          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article className="achievement-card glass-card" key={achievement.title}>
                <span className="achievement-mark"><FontAwesomeIcon icon={faAward} aria-hidden="true" /></span>
                <div>
                  <h3>{achievement.title}</h3>
                  <p>{achievement.detail}</p>
                  {achievement.linkedinUrl && (
                    <a
                      className="achievement-link"
                      href={achievement.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View the research paper announcement on LinkedIn"
                    >
                      <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
                      View LinkedIn post
                    </a>
                  )}
                  {achievement.certificateUrl && (
                    <a
                      className="achievement-link"
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={achievement.certificateLabel || 'View certificate'}
                    >
                      <FontAwesomeIcon icon={faAward} aria-hidden="true" />
                      {achievement.certificateLabel || 'View certificate'}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" eyebrow="ACADEMIC BACKGROUND">
          <div className="education-timeline experience-list">
            {education.map((item, index) => (
              <article
                className="education-timeline-card glass-card reveal"
                key={`${item.institution}-${item.qualification}`}
              >
                <div className="timeline-rail" aria-hidden="true">
                  <span className="timeline-icon">
                    <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
                  </span>
                  {index < education.length - 1 && <span className="timeline-line" />}
                </div>
                <div className="education-details experience-content">
                  <div className="card-heading">
                    <div>
                      <p className="company-label">{item.institution}</p>
                      <h3>{item.qualification}</h3>
                      {item.location && <p className="muted">{item.location}</p>}
                    </div>
                    <div className="education-meta">
                      {item.period && <span>{item.period}</span>}
                      {item.cgpa && <span>CGPA <strong>{item.cgpa}</strong></span>}
                      {item.academicScore && <span>Academic Score <strong>{item.academicScore}</strong></span>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let&apos;s make something useful" eyebrow="GET IN TOUCH">
          <div className="contact-card glass-card">
            <div className="contact-copy">
              <span className="contact-kicker">OPEN TO A CONVERSATION</span>
              <h3>Have an idea or opportunity?</h3>
              <p>I&apos;d love to hear what you&apos;re working on. Reach out and let&apos;s connect.</p>
              <a
                className="button button--primary"
                href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=thirunavukarasutr21%40gmail.com&amp;su=Portfolio%20Inquiry%20%E2%80%93%20Thirunavukarasu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Say hello <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-links">
              <a href="mailto:thirunavukarasutr21@gmail.com">
                <span className="contact-icon"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /></span>
                <span><small>Email</small>thirunavukarasutr21@gmail.com</span>
              </a>
              <div className="contact-location">
                <span className="contact-icon"><FontAwesomeIcon icon={faLocationDot} aria-hidden="true" /></span>
                <span><small>Location</small>Chennai, Tamil Nadu, India</span>
              </div>
              <ProfileLinks compact />
            </div>
          </div>
        </Section>

        <footer className="site-footer">
          <a className="footer-brand" href="#home">TR<span>.</span></a>
          <p>Designed &amp; built by T.R. Thirunavukarasu</p>
          <a className="back-to-top" href="#home">Back to top <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" /></a>
        </footer>
      </main>
      {resumeOpen && (
        <div
          className={`resume-overlay${resumeFullscreen ? ' resume-overlay--fullscreen' : ''}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeResume();
          }}
        >
          <div
            className={`resume-dialog${resumeFullscreen ? ' resume-dialog--fullscreen' : ''}`}
            ref={resumeDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-dialog-title"
            tabIndex="-1"
          >
            <div className="resume-dialog__header">
              <div>
                <p className="eyebrow">PORTFOLIO</p>
                <h2 id="resume-dialog-title">Resume</h2>
              </div>
              <div className="resume-dialog__actions">
                <button
                  className="resume-dialog__icon-button"
                  type="button"
                  onClick={() => setResumeFullscreen((fullscreen) => !fullscreen)}
                  aria-label={resumeFullscreen ? 'Exit full-screen view' : 'View resume full screen'}
                  aria-pressed={resumeFullscreen}
                >
                  <FontAwesomeIcon icon={resumeFullscreen ? faCompress : faExpand} aria-hidden="true" />
                </button>
                <button
                  className="resume-dialog__icon-button"
                  type="button"
                  onClick={closeResume}
                  aria-label="Close resume viewer"
                >
                  <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="resume-viewer">
              <p className="resume-viewer__hint">
                Use the PDF controls to navigate pages and adjust the zoom.
              </p>
              <iframe
                className="resume-viewer__frame"
                src="/resume.pdf#toolbar=1&navpanes=0&view=FitH"
                title="Resume PDF viewer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
