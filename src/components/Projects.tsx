import {
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  Braces,
  Code2,
  Database,
  ExternalLink,
  Layers3,
  Network,
  RadioTower,
  ShoppingBag,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'E-COMMERCE · FINTECH',
    title: 'Kicks Mtaani',
    role: 'LEAD FULL-STACK DEVELOPER',
    detail:
      'Architected an end-to-end e-commerce engine with real-time inventory and automated M-Pesa mobile money payment processing.',
    tags: ['FastAPI', 'PostgreSQL', 'Alembic', 'React', 'M-Pesa API'],
    icon: ShoppingBag,
    visual: 'visual-commerce',
  },
  {
    number: '02',
    category: 'ALGORITHMIC FAIRNESS · REGTECH',
    title: 'Ujima Lens',
    role: 'SOFTWARE & COMPLIANCE ENGINEER',
    detail:
      'Built an observability MVP executing automated SASRA rate-ceiling checks and counterfactual bias analysis.',
    tags: ['FastAPI', 'React', 'Vite', 'Tailwind CSS'],
    icon: Braces,
    visual: 'visual-lens',
  },
  {
    number: '03',
    category: 'HEALTHCARE · AI · SMS',
    title: 'AfyaTech SMS Health Engine',
    role: 'AI STRATEGY & BACKEND LEAD',
    detail:
      'Engineered an SMS-based maternal healthcare assistant for low-bandwidth settings with real-time intent classification and triage.',
    tags: ['FastAPI', 'Africa’s Talking', 'Python NLP'],
    icon: RadioTower,
    visual: 'visual-afya',
  },
  {
    number: '04',
    category: 'INFRASTRUCTURE · CONNECTIVITY',
    title: 'ICT Regional Infrastructure System',
    role: 'NETWORK & SYSTEMS SPECIALIST',
    detail:
      'Deployed regional enterprise switch configurations, VoIP provisioning, and public Wi-Fi infrastructure audits across government sites.',
    tags: ['Linux / Ubuntu', 'Extreme Networks', 'VoIP', 'Networking'],
    icon: Layers3,
    visual: 'visual-infra',
  },
]

export function Projects() {
  return (
    <section className="section work-section" id="work">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Featured Projects</h2>
          <p>
            A selection of products and systems I’ve built across full-stack development,
            compliance, health, and infrastructure.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.visual}`}>
                <div className="visual-grain" />
                <div className="project-visual-top">
                  <span>
                    <span className="visual-dot" /> PROJECT / {project.number}
                  </span>
                  <span className="visual-arrows">
                    <ArrowDownRight size={14} />
                  </span>
                </div>
                {project.number === '01' && (
                  <img
                    className="commerce-photo"
                    src="/images/kicks-mtaani-real.png"
                    alt="Kicks Mtaani basketball merchandise storefront"
                  />
                )}
                {project.number === '02' && (
                  <div className="lens-art">
                    <div className="lens-top">
                      <span>
                        <span className="lens-live" /> FAIRNESS MONITOR
                      </span>
                      <span>LIVE / 01</span>
                    </div>
                    <div className="lens-gauge">
                      <div className="gauge-track">
                        <span />
                      </div>
                      <div className="gauge-center">
                        <span>SASRA</span>
                        <small>RATE CEILING CHECK</small>
                      </div>
                      <div className="gauge-label gauge-left">CHECK</div>
                      <div className="gauge-label gauge-right">FAIR</div>
                    </div>
                    <div className="lens-readout">
                      <span>
                        <i className="read-dot green" />
                        CEILING CHECK
                      </span>
                      <strong>
                        AUTOMATED <ArrowUpRight size={10} />
                      </strong>
                    </div>
                    <div className="lens-readout">
                      <span>
                        <i className="read-dot" />
                        BIAS ANALYSIS
                      </span>
                      <strong>
                        COUNTERFACTUAL <ArrowUpRight size={10} />
                      </strong>
                    </div>
                    <div className="lens-watermark">
                      <Database size={15} /> UJIMA / OBSERVABILITY
                    </div>
                  </div>
                )}
                {project.number === '03' && (
                  <div className="afya-art">
                    <div className="afya-phone">
                      <div className="afya-speaker" />
                      <div className="afya-phone-head">
                        <span>SMS</span>
                        <span className="afya-bars">▮▮▮ ◉</span>
                      </div>
                      <div className="sms-label">INCOMING MESSAGE</div>
                      <div className="sms-bubble">I need advice about my pregnancy.</div>
                      <div className="sms-label sms-label-out">AFYATECH · REPLY</div>
                      <div className="sms-bubble sms-reply">
                        I can help. Tell me what you’re experiencing and how far along you are.
                      </div>
                      <div className="afya-delivered">
                        <span className="status-dot" /> INTENT CLASSIFIED · TRIAGE
                      </div>
                    </div>
                    <div className="afya-stamp">
                      CARE, WITHOUT
                      <br />
                      THE BARRIERS<span>·</span>
                    </div>
                    <div className="afya-small-tag">SMS ENGINE &nbsp;/&nbsp; 001</div>
                  </div>
                )}
                {project.number === '04' && (
                  <div className="infra-art">
                    <div className="infra-map">
                      {Array.from({ length: 35 }, (_, i) => (
                        <span
                          key={i}
                          className={`map-cell${[3, 8, 11, 16, 17, 21, 26].includes(i) ? ' map-active' : ''}`}
                        />
                      ))}
                      <svg
                        className="network-lines"
                        viewBox="0 0 300 150"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path d="M22 80 L95 40 L152 90 L210 36 L275 78 M95 40 L110 118 L152 90 L210 116 L275 78" />
                        <path d="M152 90 L150 28" />
                      </svg>
                      <span className="map-pin pin-one" />
                      <span className="map-pin pin-two" />
                      <span className="map-pin pin-three" />
                    </div>
                    <div className="infra-nodes">
                      <span>
                        <i /> REGIONAL
                      </span>
                      <span>
                        <i /> SWITCHING
                      </span>
                      <span>
                        <i /> VOIP
                      </span>
                    </div>
                    <div className="infra-label">
                      <Network size={13} /> GOVERNMENT CONNECTIVITY <span>· NETWORK SYSTEMS</span>
                    </div>
                    <div className="infra-stamp">
                      ALWAYS
                      <br />
                      CONNECTED
                    </div>
                  </div>
                )}
                <div className="visual-icon">
                  <project.icon size={17} />
                </div>
              </div>
              <div className="project-info">
                <div className="project-category">
                  <span>{project.category}</span>
                  <span className="project-number">{project.number} — 04</span>
                </div>
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-title-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <span className="project-role">{project.role}</span>
                <p>{project.detail}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href="https://github.com/kariuki14?tab=repositories"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 size={13} /> Code <ArrowUpRight size={11} />
                  </a>
                  <a href="#contact" aria-label={`Ask Simon about a demo of ${project.title}`}>
                    <ExternalLink size={12} /> Demo <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="work-footnote">
          <span className="footnote-marker">
            <Boxes size={14} />
          </span>
          <span>
            Every project starts with the same question: <strong>who does this help?</strong>
          </span>
          <span className="footnote-dots">· · ·</span>
        </div>
      </div>
    </section>
  )
}
