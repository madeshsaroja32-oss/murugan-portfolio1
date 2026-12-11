
import { useRef, useState } from "react";
import { motion } from "framer-motion";

import {
  Code2,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  Download,
  Volume2,
  VolumeX,
  Menu,
  X,
} from "lucide-react";

import "./index.css";

function App() {
  const videoRef = useRef(null);

  const [soundOn, setSoundOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Enable / disable video sound
  const toggleSound = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (soundOn) {
      video.muted = true;
      setSoundOn(false);
      return;
    }

    try {
      video.muted = false;
      video.volume = 1;
      await video.play();
      setSoundOn(true);
    } catch (error) {
      video.muted = true;
      setSoundOn(false);
      console.error("Audio playback failed:", error);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const skills = [
    { name: "Java", icon: "☕", style: "java" },
    { name: "JavaScript", icon: "JS", style: "javascript" },
    { name: "Python", icon: "🐍", style: "python" },
    { name: "React.js", icon: "⚛", style: "react" },
    { name: "HTML5", icon: "5", style: "html" },
    { name: "CSS3", icon: "3", style: "css" },
    { name: "Tailwind CSS", icon: "</>", style: "tailwind" },
    { name: "Node.js", icon: "JS", style: "node" },
    { name: "Express.js", icon: "EX", style: "express" },
    { name: "REST APIs", icon: "</>", style: "api" },
    { name: "JWT Authentication", icon: "</>", style: "jwt" },
    { name: "MongoDB", icon: "🍃", style: "mongo" },
    { name: "Git", icon: "◆", style: "git" },
    { name: "Docker", icon: "▣", style: "docker" },
    { name: "Postman", icon: "↗", style: "postman" },
  ];

  const aboutTechnologies = [
    "React.js",
    "JavaScript",
    "Python",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Java",
  ];

  const focusAreas = [
    "Full-Stack Development",
    "Backend Engineering",
    "AI-Powered Applications",
  ];

  const journeyItems = [
    {
      number: "01",
      category: "INTERNSHIP",
      title: "AI Domain Intern",
      organization: "Ediglobe · Remote",
      description:
        "Completed an internship in the domain of Artificial Intelligence and gained practical industry exposure.",
      footer: "JUNE – JULY 2025",
    },
    {
      number: "02",
      category: "EDUCATION",
      title: "B.Tech Information Technology",
      organization: "Dhanalakshmi Srinivasan University",
      description:
        "Building a strong foundation in programming, software development and information technology.",
      footer: "EXPECTED 2027 · CGPA 7.85",
    },
    {
      number: "03",
      category: "CERTIFICATION",
      title: "AWS re/Start Graduate",
      organization: "Amazon Web Services",
      description:
        "Completed training covering IT fundamentals, AWS Cloud concepts and professional skills.",
      footer: "2026",
    },
    {
      number: "04",
      category: "CERTIFICATION",
      title: "VDart Academy",
      organization: "SDLC Practices",
      description:
        "Completed learning in SDLC Practices using Low-Code/No-Code with AI Tools.",
      footer: "TRAINING & CERTIFICATION",
    },
  ];

  return (
    <main>
      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          MURUGAN<span>.</span>
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>My Journey</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </nav>

      {/* HOME SECTION */}

      <section className="hero" id="home">
        <video
          ref={videoRef}
          className="hero-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/murugan-intro.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Murugan.M</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p className="description">
            I am an Information Technology student passionate
            about building modern web applications, exploring
            new technologies and creating meaningful digital
            experiences.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-btn">
              Contact Me
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/Murugan_Resume.pdf"
              download
              className="secondary-btn"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/madeshsaroja32-oss"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>

            <a
              href="https://linkedin.com/in/murugan-m-493171361"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness />
            </a>

            <a
              href="mailto:madeshsaroja32@gmail.com"
              aria-label="Email"
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* VIDEO SOUND BUTTON */}

        <button
          type="button"
          className="sound-button"
          onClick={toggleSound}
          aria-label={soundOn ? "Mute video" : "Enable voice"}
          title={soundOn ? "Mute video" : "Enable voice"}
        >
          {soundOn ? (
            <Volume2 size={19} />
          ) : (
            <VolumeX size={19} />
          )}

          {soundOn ? "Mute Voice" : "Enable Voice"}
        </button>

        {/* FLOATING CARD */}

        <div className="floating-card">
          <span>✦</span>
          <div>
            <strong>Developer</strong>
            <p>Building the future</p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section id="about" className="about-section">
        <div className="about-background-glow"></div>

        <div className="about-container">
          <div className="about-heading">
            <p className="about-subtitle">
              ENGINEER · DEVELOPER · BUILDER
            </p>

            <h2>
              ABOUT ME<span>.</span>
            </h2>

            <div className="about-underline"></div>
          </div>

          <div className="about-layout">
            <div className="about-info-card">
              <h3>
                I'm an Information Technology student at
                Dhanalakshmi Srinivasan University, passionate
                about building useful digital products and
                modern software experiences.
              </h3>

              <p className="about-description">
                I enjoy working across frontend and backend
                technologies — creating responsive interfaces,
                reliable APIs and practical applications.
              </p>

              <div className="about-tags-group">
                <h4>TECHNOLOGIES</h4>

                <div className="about-tags">
                  {aboutTechnologies.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="about-tags-group">
                <h4>AREAS OF FOCUS</h4>

                <div className="about-tags">
                  {focusAreas.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="about-details">
                <div>
                  <span>♧</span>
                  B.Tech · Information Technology
                </div>

                <div>
                  <span>⌖</span>
                  Tamil Nadu, India
                </div>
              </div>
            </div>

            <div className="about-photo-wrapper">
              <div className="about-photo-decoration"></div>

              <div className="about-photo-card">
                <img
                  src="/images/murugan.png"
                  alt="Murugan - Developer"
                />

                <p>MURUGAN · DEVELOPER</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}

      <section id="skills" className="skills-section">
        <div className="skills-particles">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="skills-container">
          <div className="skills-heading">
            <p>02 / WHAT I WORK WITH</p>

            <h2>
              MY <span>TOOLKIT.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="toolkit-card" key={skill.name}>
                <div className={`toolkit-icon ${skill.style}`}>
                  {skill.icon}
                </div>

                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE + EDUCATION + CERTIFICATIONS */}

      <section id="experience" className="journey-section">
        <div className="journey-particles">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="journey-container">
          <div className="journey-heading">
            <p>03 / MY JOURNEY</p>

            <h2>
              EXPERIENCE <span>& EDUCATION.</span>
            </h2>

            <p className="journey-description">
              My learning journey, professional experience
              and milestones.
            </p>
          </div>

          <div className="journey-grid">
            {journeyItems.map((item) => (
              <article className="journey-card" key={item.number}>
                <span className="journey-number">
                  {item.number}
                </span>

                <p className="journey-category">
                  {item.category}
                </p>

                <div className="journey-line"></div>

                <h3>{item.title}</h3>

                <h4>{item.organization}</h4>

                <p className="journey-text">
                  {item.description}
                </p>

                <div className="journey-footer">
                  {item.footer}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        className="about-section contact-section"
        id="contact"
      >
        <p className="section-label">LET'S CONNECT</p>

        <h2>
          Contact <span>Me</span>
        </h2>

        <p>
          Interested in connecting or discussing opportunities?
          Let's work together!
        </p>

        <a
          href="mailto:madeshsaroja32@gmail.com"
          className="primary-btn contact-btn"
        >
          <Mail size={18} />
          Send Email
        </a>
      </section>

      {/* FOOTER */}

      <footer>
        <p>© 2026 Murugan. All Rights Reserved.</p>
        <p>Designed with passion ❤️</p>
      </footer>
    </main>
  );
}

export default App;
