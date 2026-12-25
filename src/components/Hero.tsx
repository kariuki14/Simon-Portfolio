import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'

export function Hero() {
  return <section className="hero section" id="home">
    <div className="hero-inner">
    <div className="hero-photo-wrap">
      <div className="hero-photo">
      <img src="/images/hero-photo.jpej" alt="Simon Wanjira" />
      </div>
      <div className="hero-photo-status"><span className="status-dot" /> Nairobi, Kenya
      </div>
      </div>
    <div className="hero-copy">
      <span className="available-pill">
        <span className="status-dot" /> Computer Science Undergraduate</span>
        <h1>Hello, I’m Simon Wanjira</h1>
        <p className="hero-subtitle">Full-Stack &amp; Systems Engineer</p>
        <p className="hero-description">Building scalable backend APIs, algorithmic compliance tools, and high-impact digital products. I’m pursuing a B.Sc. in Computer Science, specializing in Python backends, modern frontend systems, network infrastructure, and high-volume API architectures.</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="/resume.pdf" download="Simon-Wanjira-Resume.pdf">
        <Download size={15} /> Download Resume</a>
        <a className="btn btn-quiet" href="#work">View My Work <ArrowRight size={15} />
        </a>
        </div>
      <div className="hero-socials">
        <a href="https://github.com/kariuki14" target="_blank" rel="noreferrer" aria-label="GitHub profile">
      <Github size={16} />
      </a>
      <a href="https://www.linkedin.com/in/simon-wanjira" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
      <Linkedin size={16} />
      </a>
      <a href="mailto:wanjirasimon9@gmail.com" aria-label="Email Simon Wanjira">
        <Mail size={16} />
        </a>
        </div>
      <div className="hero-stats">
        <div>
          <strong>04</strong>
          <span>Featured Projects</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Engineering Areas</span>
            </div><div>
              <strong>B.Sc.</strong>
              <span>Computer Science</span>
              </div>
              </div>
    </div>
    <a className="scroll-indicator" href="#about" aria-label="Scroll to explore">
      <ArrowDown size={14} />
      <span>Scroll to explore</span></a>
  </div>
  </section>
}
