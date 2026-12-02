
import React, { useState } from "react";
import "./App.css";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Brain,
  GraduationCap,
  Trophy,
  ExternalLink,
  Terminal,
} from "lucide-react";

import Scene3D from "./components/Scene3D";

const github = "https://github.com/shashankdubey418-commits";
const linkedin = "https://www.linkedin.com/in/shashank-dubey-58741637b/";
const email = "shashankdubey418@gmail.com";

const projects = [
  {
    number: "01",
    title: "Deepfake Audio Detection",
    description:
      "An ML-based application that detects whether an audio recording is real or AI-generated using Wav2Vec2 embeddings and Logistic Regression.",
    tech: ["Python", "Wav2Vec2", "Scikit-learn", "Streamlit"],
    github: "https://github.com/shashankdubey418-commits/deepfake-audio-detector",
    category: "Machine Learning",
  },
  {
    number: "02",
    title: "StudyBuddy",
    description:
      "An AI-powered study assistant designed to help students summarize documents and ask questions about their study material.",
    tech: ["Python", "AI", "Document Processing"],
    github: "https://github.com/shashankdubey418-commits/StudyBuddy",
    category: "Generative AI",
  },
  {
    number: "03",
    title: "Java AI Chatbot",
    description:
      "A desktop chatbot application built with Java, featuring a graphical interface and AI-powered conversational capabilities.",
    tech: ["Java", "Swing", "Gemini API"],
    github: "https://github.com/shashankdubey418-commits/Java-AI-Chatbot",
    category: "Software Development",
  },
];

const skills = [
  {
    title: "Programming Languages",
    items: ["Python", "C++", "Java"],
    icon: <Code2 size={21} />,
  },
  {
    title: "AI & Machine Learning",
    items: ["Machine Learning", "Generative AI", "NLP", "Deep Learning"],
    icon: <Brain size={21} />,
  },
  {
    title: "Tools & Technologies",
    items: ["Git", "GitHub", "VS Code", "Streamlit"],
    icon: <Terminal size={21} />,
  },
];

const achievements = [
  {
    title: "1st Place — AWS Vibe Coding Event",
    description:
      "Secured first position in a college event hosted by the AWS Club by building a meme-page website using AI tools.",
  },
  {
    title: "1st Place — DevOps Promptathon",
    description:
      "Won first position by creating a Generative AI advertisement using AI-powered tools.",
  },
];

const certifications = [
  "AI in Action Job Simulation — Forage",
  "AWS Essentials of Prompt Engineering",
  "AWS Fundamentals of Generative AI",
  "Claude Workshop — Vaibhav Sisinty",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          SD<span>.</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}

          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
          >
            Let's Connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <div className="hero-art">
        <Scene3D />
      </div>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="availability-dot" />
              Computer Science Student
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Building ideas
              <br />
              into <span>reality.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              I'm Shashank Dubey, a Computer Science undergraduate
              passionate about software development, Artificial
              Intelligence, and building meaningful digital experiences.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <a href="#projects" className="primary-button">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                <Github size={17} /> GitHub
              </a>
            </motion.div>

            <div className="hero-socials">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={19} />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={19} />
              </a>
              <a href={`mailto:${email}`} aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <motion.div
            className="portrait-wrap"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <div className="portrait-glow" />
            <img
              src="/shashank-portrait.png"
              alt="Shashank Dubey"
              className="portrait"
            />
            <div className="portrait-label">
              <span>01 / 01</span>
              <span>SHASHANK DUBEY</span>
            </div>
          </motion.div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <div className="scroll-line" />
            <span>2026</span>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-content">
            <SectionHeading
              eyebrow="01 — ABOUT ME"
              title="A little about myself."
              description="Curiosity drives me to learn, experiment, and build."
            />

            <div className="about-text">
              <p>
                I'm a B.Tech Computer Science and Engineering student at
                Bennett University, with a strong interest in technology
                and problem-solving.
              </p>
              <p>
                I enjoy exploring Artificial Intelligence and Machine
                Learning while strengthening my foundations in programming
                and software development.
              </p>
              <p>
                I believe in learning by building. From machine learning
                applications to AI-powered tools, I enjoy turning ideas
                into working projects.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">9.26</span>
                <span className="stat-label">CGPA</span>
              </div>
              <div className="stat">
                <span className="stat-number">03+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">02</span>
                <span className="stat-label">First Positions</span>
              </div>
            </div>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={25} />
            </div>
            <span className="eyebrow">EDUCATION</span>
            <h3>B.Tech — Computer Science & Engineering</h3>
            <p>Bennett University</p>
            <span className="education-year">Undergraduate</span>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <SectionHeading
            eyebrow="02 — WHAT I WORK WITH"
            title="Skills & technologies."
            description="Tools and technologies I'm learning and using to build projects."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <SectionHeading
            eyebrow="03 — SELECTED WORK"
            title="Things I've built."
            description="A selection of projects I've worked on while exploring technology and solving problems."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub <ArrowUpRight size={17} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="highlights-section" id="achievements">
          <SectionHeading
            eyebrow="04 — MILESTONES"
            title="Achievements & learning."
            description="A few milestones from my learning journey."
          />

          <div className="highlights-grid">
            <div className="highlights-column">
              <h3 className="column-heading">
                <Trophy size={19} /> Achievements
              </h3>

              {achievements.map((item) => (
                <div className="highlight-item" key={item.title}>
                  <span className="highlight-marker" />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="highlights-column">
              <h3 className="column-heading">
                <GraduationCap size={19} /> Certifications & Workshops
              </h3>

              {certifications.map((item, index) => (
                <div className="certification-item" key={item}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="eyebrow">05 — GET IN TOUCH</span>
          <h2>
            Have an idea?
            <br />
            Let's <span>build it.</span>
          </h2>
          <p>
            I'm always interested in connecting with people, exploring
            ideas, and working on exciting projects.
          </p>

          <div className="contact-buttons">
            <a href={`mailto:${email}`} className="primary-button">
              Get in touch <Mail size={17} />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              LinkedIn <ExternalLink size={16} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          SD<span>.</span>
        </a>

        <p>Designed & built by Shashank Dubey</p>

        <div className="footer-socials">
          <a href={github} target="_blank" rel="noreferrer">
            <Github size={18} />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} />
          </a>
        </div>

        <span className="copyright">© 2026</span>
      </footer>
    </div>
  );
}

export default App;
