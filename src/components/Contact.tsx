import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'

const email = 'wanjirasimon9@gmail.com'
const phone = '+254794444301'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const fields = new FormData(form)
    const subject = encodeURIComponent(`Portfolio enquiry from ${fields.get('name')}`)
    const body = encodeURIComponent(
      `From: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`,
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    form.reset()
    window.setTimeout(() => setSubmitted(false), 4800)
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="section-inner contact-inner">
        <div className="section-heading">
          <h2>Let’s Work Together</h2>
          <p>
            Have a project in mind? Let’s talk about how software and systems engineering can help
            bring it to life.
          </p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <a className="contact-detail" href={`mailto:${email}`}>
              <span className="contact-detail-icon">
                <Mail size={18} />
              </span>
              <span>
                <small>Email</small>
                <strong>{email}</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a className="contact-detail" href={`tel:${phone}`}>
              <span className="contact-detail-icon">
                <Phone size={18} />
              </span>
              <span>
                <small>Phone</small>
                <strong>{phone}</strong>
              </span>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MapPin size={18} />
              </span>
              <span>
                <small>Location</small>
                <strong>Nairobi, Kenya · Open to remote</strong>
              </span>
            </div>
            <div className="contact-download">
              <span>RESUME</span>
              <a href="/resume.pdf" download="Simon-Wanjira-Resume.pdf">
                Download Full Resume (PDF) <ArrowDown size={14} />
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div>
                <h3>Send a Message</h3>
              </div>
              <span className="form-icon">
                <Send size={17} />
              </span>
            </div>
            <label htmlFor="name">YOUR NAME</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
            />
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              maxLength={254}
            />
            <label htmlFor="message">MESSAGE</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="How can I help?"
              required
              minLength={10}
              maxLength={2000}
            />
            <div className="form-submit-row">
              <span>
                <Sparkles size={12} /> Opens in your email app
              </span>
              <button className="btn btn-primary" type="submit">
                Send Message <ArrowRight size={15} />
              </button>
            </div>
            {submitted && (
              <div className="toast" role="status">
                <span className="toast-check">
                  <Check size={14} />
                </span>
                <span>
                  <strong>Your email draft is ready.</strong>
                  <br />
                  Review and send it from your email app.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  aria-label="Dismiss notification"
                >
                  ×
                </button>
              </div>
            )}
          </form>
        </div>
        <footer className="site-footer">
          <a href="#home" className="footer-mark">
            Simon Wanjira
          </a>
          <span>
            Full-Stack &amp; Systems Engineer · © {new Date().getFullYear()} Simon Wanjira. All
            rights reserved.
          </span>
          <a href="#home" className="back-top">
            BACK TO TOP <ArrowUpRight size={12} />
          </a>
        </footer>
      </div>
    </section>
  )
}
