import { ArrowUpRight, BriefcaseBusiness, Network } from 'lucide-react'

const roles = [
  {
    period: 'PROJECT EXPERIENCE',
    title: 'Lead Full-Stack Developer',
    organization: 'Kicks Mtaani',
    location: 'E-commerce · Fintech',
    description:
      'Architected an end-to-end e-commerce engine with real-time inventory and automated M-Pesa mobile money payment processing.',
    technologies: ['FastAPI', 'PostgreSQL', 'React', 'M-Pesa'],
    icon: BriefcaseBusiness,
  },
  {
    period: 'PROJECT EXPERIENCE',
    title: 'Software & Compliance Engineer',
    organization: 'Ujima Lens',
    location: 'Algorithmic fairness · RegTech',
    description:
      'Built an observability MVP with automated SASRA rate-ceiling checks and counterfactual bias analysis.',
    technologies: ['FastAPI', 'React', 'Vite', 'Tailwind CSS'],
    icon: BriefcaseBusiness,
  },
  {
    period: 'REGIONAL FIELD EXPERIENCE',
    title: 'Network & Systems Specialist',
    organization: 'ICT Regional Infrastructure System',
    location: 'Government sites · Kenya',
    description:
      'Deployed enterprise switch configurations, provisioned VoIP, and audited public Wi-Fi infrastructure across regional government sites.',
    technologies: ['Linux / Ubuntu', 'Extreme Networks', 'VoIP', 'Networking'],
    icon: Network,
  },
]

export function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Professional Experience</h2>
          <p>
            Selected software, compliance, and systems work across digital products and regional
            infrastructure.
          </p>
        </div>
        <div className="experience-list">
          {roles.map((role) => (
            <article className="experience-card" key={role.title}>
              <div className="experience-icon">
                <role.icon size={20} />
              </div>
              <div className="experience-detail">
                <span className="experience-period">{role.period}</span>
                <h3>{role.title}</h3>
                <div className="experience-meta">
                  <strong>{role.organization}</strong>
                  <span>{role.location}</span>
                </div>
                <p>{role.description}</p>
                <div className="experience-tags">
                  {role.technologies.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="experience-arrow" size={17} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
