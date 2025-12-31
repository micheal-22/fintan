import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Palette, Zap } from 'lucide-react';
import './App.css'

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with cart functionality, payment integration, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      live: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative task manager with real-time updates, drag-and-drop interface, and team features.",
      tech: ["React", "Firebase", "Tailwind CSS"],
      github: "#",
      live: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather application with forecasts, interactive maps, and location-based alerts.",
      tech: ["React", "API Integration", "Chart.js"],
      github: "#",
      live: "#"
    }
  ];

  const skills = [
    { name: "HTML/CSS", level: 98 },
    { name: "JavaScript/ES6+", level: 95 },
    { name: "React", level: 90 },
    // { name: "TypeScript", level: 85 },
    // { name: "Node.js", level: 80 },
    { name: "Git & GitHub", level: 90 }
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">{'</>'}Chimere Fintan</div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={activeSection === section ? 'active' : ''}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="fade-in">
              Hi, I'm <span className="highlight">Chimere Fintan</span>
            </h1>
            <h2 className="fade-in-delay-1">Frontend Developer</h2>
            <p className="fade-in-delay-2">
              Crafting beautiful, responsive web experiences with modern technologies
            </p>
            <div className="hero-buttons fade-in-delay-3">
              <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
                View Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate frontend developer with a keen eye for design and a love for creating 
                seamless user experiences. With expertise in modern web technologies, I transform ideas 
                into elegant, functional applications.
              </p>
              <p>
                My approach combines technical proficiency with creative problem-solving, ensuring every 
                project not only meets requirements but exceeds expectations. I'm committed to writing 
                clean, maintainable code and staying current with industry best practices.
              </p>
            </div>
            <div className="about-features">
              <div className="feature-card">
                <Code size={32} />
                <h3>Clean Code</h3>
                <p>Writing maintainable and scalable code</p>
              </div>
              <div className="feature-card">
                <Palette size={32} />
                <h3>Modern Design</h3>
                <p>Creating beautiful user interfaces</p>
              </div>
              <div className="feature-card">
                <Zap size={32} />
                <h3>Performance</h3>
                <p>Optimized for speed and efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-stack">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                
                  <a href={project.live} className="project-link">
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">
            I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
          <div className="contact-content">
            <div className="contact-info">
              <a href="mailto:fintangeorge@gmail.com" className="contact-item">
                <Mail size={24} />
                <span>fintangeorge@gmail.com</span>
              </a>
              <a href="https://github.com/Georgey89" className="contact-item">
                <Github size={24} />
                <span>github.com/Georgey89</span>
              </a>
              <a href="https://linkedin.com" className="contact-item">
                <Linkedin size={24} />
                <span>linkedin.com/in/johndoe</span>
              </a>
            </div>
            <div className="contact-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message" rows="5"></textarea>
              <button onClick={() => alert('Message sent!')} className="btn btn-primary">Send Message</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 John Doe. All rights reserved.</p>
      </footer>
    </div>
  );
}