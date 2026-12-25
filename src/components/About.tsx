import { Code2, Database, Layers3, Network, Server, Wrench } from 'lucide-react'

const skills = [
  {
    icon: Code2,
    label: 'Programming Languages',
    items: ['Python', 'JavaScript', 'SQL'],
  },
  {
    icon: Wrench,
    label: 'Systems & DevOps',
    items: [
      'Linux (Ubuntu)',
      'Docker',
      'Git & GitHub',
      'Networking',
      'Subnetting',
      'VLANs',
      'VoIP',
    ],
  },
  {
    icon: Layers3,
    label: 'Frontend Systems',
    items: ['React', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    icon: Server,
    label: 'Backend & APIs',
    items: ['FastAPI', 'Flask', 'REST APIs'],
  },
  {
    icon: Database,
    label: 'Databases & ORM',
    items: ['PostgreSQL', 'SQLite', 'SQLAlchemy', 'Alembic'],
  },
  {
    icon: Network,
    label: 'Infrastructure & Integrations',
    items: ['Extreme Networks', 'M-Pesa API', 'Africa’s Talking SMS'],
  },
]

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Technical Skills</h2>
          <p>
            Building scalable web applications across backend, frontend, infrastructure, and API
            systems.
          </p>
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.label}>
              <div className="skill-card-icon">
                <group.icon size={19} />
              </div>
              <h3>{group.label}</h3>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
