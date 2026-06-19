import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: SGHamiltonLaw,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function SGHamiltonLaw() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formFields, setFormFields] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [expandedService, setExpandedService] = useState<string | null>(null)
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['home', 'about', 'services', 'contact']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormFields({ ...formFields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormLoading(true)
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'appointment', ...formFields }),
      })
      setFormSubmitted(true)
    } catch {
      // still show success to avoid leaking errors
      setFormSubmitted(true)
    } finally {
      setFormLoading(false)
    }
  }

  const services = [
    {
      id: 'divorce',
      icon: '⚖️',
      title: 'Divorce',
      short: 'Guidance through family law matters with sensitivity and clarity.',
      detail:
        'We help you navigate the emotional and legal complexities of marital dissolution — from asset division and child custody to alimony arrangements — ensuring your rights are protected every step of the way.',
    },
    {
      id: 'probate',
      icon: '📜',
      title: 'Probate Litigation',
      short: 'Handling estate disputes and probate processes efficiently.',
      detail:
        'We protect your interests in matters of wills, estates, and inheritance. Whether contesting a will or administering an estate, our firm brings clarity and expertise to complex probate proceedings.',
    },
    {
      id: 'land',
      icon: '🏡',
      title: 'Land Matters',
      short: 'Assistance with property transactions, disputes, and title issues.',
      detail:
        'From land purchases to boundary conflicts, we safeguard your property rights. Our services cover title searches, conveyancing, adverse possession claims, and all aspects of real property law in Jamaica.',
    },
    {
      id: 'court',
      icon: '🏛️',
      title: 'Court Appearances',
      short: 'Professional representation in Jamaican courts.',
      detail:
        'We appear on your behalf in Resident Magistrate Courts, Supreme Courts, and beyond — presenting your case with skill, confidence, and authority to achieve the best possible outcome.',
    },
  ]

  const navLink = (id: string, label: string) => (
    <button
      key={id}
      onClick={() => scrollTo(id)}
      className={`nav-link ${activeSection === id ? 'nav-link-active' : ''}`}
    >
      {label}
    </button>
  )

  return (
    <div className="law-site">
      {/* ── NAVBAR ── */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-inner">
          <button className="logo-btn" onClick={() => scrollTo('home')}>
            <img src="/logo.png" alt="S.G.HAMILTONLAW INTERNATIONAL" className="logo-img" />
          </button>

          <div className="nav-links">
            {navLink('home', 'Home')}
            {navLink('about', 'About')}
            {navLink('services', 'Services')}
            {navLink('contact', 'Contact')}
            <button className="btn-call" onClick={() => window.open('tel:8762243199')}>
              📞 Call Now
            </button>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
            <span className={`ham-line ${menuOpen ? 'ham-open-1' : ''}`} />
            <span className={`ham-line ${menuOpen ? 'ham-open-2' : ''}`} />
            <span className={`ham-line ${menuOpen ? 'ham-open-3' : ''}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            {['home', 'about', 'services', 'contact'].map((id) =>
              navLink(id, id.charAt(0).toUpperCase() + id.slice(1))
            )}
            <button className="btn-call mt-2" onClick={() => window.open('tel:8762243199')}>
              📞 Call Now
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Trusted Legal Representation in Hanover</div>
          <h1 className="hero-title">
            S.G. HAMILTON LAW <span className="hero-accent">INTERNATIONAL</span>
          </h1>
          <p className="hero-sub">
            Led by Attorney‑at‑Law <strong>Shadecia Gayle Hamilton</strong>, we are a trusted
            Jamaican law firm providing dedicated legal services in divorce, probate litigation,
            land matters, and court appearances. Based in Hanover and proudly serving clients across
            Montego Bay, Green Island, Savanna‑la‑Mar, and Lucea — committed to guiding clients with
            professionalism and care.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('contact')}>
              Book a Consultation
            </button>
            <button className="btn-outline" onClick={() => window.open('mailto:sghamilton@sghamiltonlaw.com')}>
              ✉ Email Us
            </button>
          </div>

          <div ref={statsRef} className="hero-stats">
            {[
              { val: '4+', label: 'Practice Areas' },
              { val: '100%', label: 'Client Dedication' },
              { val: 'Hanover', label: 'Based in Jamaica' },
              { val: '✓', label: 'Proven Track Record' },
            ].map((s) => (
              <div key={s.label} className={`stat-card ${statsVisible ? 'stat-visible' : ''}`}>
                <div className="stat-val">{s.val}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITMENT ── */}
      <section id="commitment" className="commit-section">
        <div className="section-inner">
          <p className="section-eyebrow center">Our Commitment</p>
          <div className="commit-grid">
            <div className="commit-text">
              <h2 className="section-title">We take our clients seriously</h2>
              <p className="section-body">
                Decisions about you are made with the best legal advice making our representation
                to you solid, sound and true. We provide thoughtful counsel, thorough preparation,
                and clear communication so you feel confident every step of the way.
              </p>
            </div>

            <div className="commit-images">
              <img src="/images/commit-1.svg" alt="Client meeting" />
              <img src="/images/commit-2.svg" alt="Legal documents" />
              <img src="/images/commit-3.svg" alt="Trusted counsel" />
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="about-section">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-img-col">
              <div className="img-frame">
                <img
                  src="/lawyer.png"
                  alt="Attorney Shadecia Gayle Hamilton"
                  className="lawyer-photo"
                />
                <div className="img-badge">Est. Hanover, JA</div>
              </div>
            </div>
            <div className="about-text-col">
              <p className="section-eyebrow">About Us</p>
              <h2 className="section-title">Meet Your Advocate,<br />Shadecia Gayle Hamilton</h2>
              <p className="section-body">
                Attorney‑at‑Law Shadecia Gayle Hamilton brings a steadfast commitment to every case
                she handles. With a deep understanding of Jamaican law and a genuine passion for
                justice, she has built a practice founded on integrity, thorough preparation, and
                unwavering client advocacy.
              </p>
              <p className="section-body">
                Whether navigating the emotional complexities of divorce, resolving intricate land
                disputes, or representing clients in court, Attorney Hamilton ensures every client
                feels heard, informed, and confidently represented at every stage of the legal
                process.
              </p>
              <div className="mission-box">
                <h3 className="mission-title">Our Mission</h3>
                <p className="mission-text">
                  To deliver exceptional legal representation with integrity, fierce client advocacy,
                  and results that matter — ensuring every Jamaican has access to trusted,
                  professional counsel when they need it most.
                </p>
                <div className="pillars">
                  {['Integrity', 'Advocacy', 'Results'].map((p) => (
                    <span key={p} className="pillar-tag">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="services-section">
        <div className="section-inner">
          <p className="section-eyebrow center">Our Services</p>
          <h2 className="section-title center">Areas of Legal Expertise</h2>
          <p className="section-body center max-prose">
            We provide focused, knowledgeable representation across key areas of Jamaican law,
            ensuring your rights and interests are protected. Our firm serves clients throughout
            western Jamaica — including Montego Bay, Hanover, Green Island, Savanna‑la‑Mar, and Lucea.
          </p>

          <div className="services-grid">
            {services.map((svc) => (
              <div
                key={svc.id}
                className={`service-card ${expandedService === svc.id ? 'service-card-open' : ''}`}
                onClick={() => setExpandedService(expandedService === svc.id ? null : svc.id)}
              >
                <div className="svc-icon">{svc.icon}</div>
                <h3 className="svc-title">{svc.title}</h3>
                <p className="svc-short">{svc.short}</p>
                <div className={`svc-detail ${expandedService === svc.id ? 'svc-detail-open' : ''}`}>
                  <p>{svc.detail}</p>
                </div>
                <button className="svc-toggle">
                  {expandedService === svc.id ? 'Show Less ▲' : 'Learn More ▼'}
                </button>
              </div>
            ))}
          </div>

          <div className="cta-banner">
            <h3>Need Legal Assistance?</h3>
            <p>Schedule a consultation today. We're here to listen, advise, and fight for your rights.</p>
            <button className="btn-primary" onClick={() => scrollTo('contact')}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section">
        <div className="section-inner">
          <p className="section-eyebrow center light">Contact Us</p>
          <h2 className="section-title center light">Let's Talk</h2>
          <p className="section-body center light max-prose">
            Reach out to schedule a consultation or inquire about our services. We respond promptly
            to every message.
          </p>

          <div className="contact-grid">
            {/* Info column */}
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon icon-address">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                  </svg>
                </div>
                <div>
                  <h4>Address</h4>
                  <button
                    className="map-link"
                    onClick={() =>
                      window.open(
                        'https://www.google.com/maps/search/?api=1&query=Total+Energies+Gas+Station+Green+Island+Hanover+Jamaica',
                        '_blank'
                      )
                    }
                  >
                    Suite #4, Total Energies Gas Station,<br />
                    Green Island P.O., Hanover
                    <span className="map-tag">🗺 View on Google Maps</span>
                  </button>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon icon-email">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:sghamilton@sghamiltonlaw.com" className="info-link">
                    sghamilton@sghamiltonlaw.com
                  </a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon icon-phone">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <div className="phone-row">
                    <a href="tel:8762243199" className="info-link">876-224-3199</a>
                    <a href="tel:8762243199" className="call-link">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                      Call
                    </a>
                    <a
                      href="https://wa.me/18762243199"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-link"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.582 0 11.943-5.359 11.946-11.893a11.821 11.821 0 00-3.419-8.452" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                  <div className="phone-row">
                    <a href="tel:8764243439" className="info-link">876-424-3439</a>
                    <a href="tel:8764243439" className="call-link">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                      Call
                    </a>
                    <a
                      href="https://wa.me/18764243439"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-link"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.582 0 11.943-5.359 11.946-11.893a11.821 11.821 0 00-3.419-8.452" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon icon-hours">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
                  </svg>
                </div>
                <div>
                  <h4>Office Hours</h4>
                  <p className="hours-text">Monday – Friday<br />8:30 AM – 5:00 PM</p>
                  <p className="hours-text">Saturday: Closed</p>
                  <p className="hours-text">Sunday: By Appointment</p>
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="form-col">
              {formSubmitted ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you shortly.</p>
                  <button
                    className="btn-primary mt-4"
                    onClick={() => { setFormSubmitted(false); setFormFields({ name: '', email: '', phone: '', service: '', message: '' }) }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <input type="hidden" name="form-name" value="appointment" />
                  <p className="disclaimer">
                    Disclaimer: Submitting this form does not create an attorney-client relationship.
                  </p>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        value={formFields.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formFields.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="876-000-0000"
                        value={formFields.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Service Needed</label>
                      <select name="service" value={formFields.service} onChange={handleChange}>
                        <option value="">Select a service...</option>
                        <option value="Divorce">Divorce</option>
                        <option value="Probate Litigation">Probate Litigation</option>
                        <option value="Land Matters">Land Matters</option>
                        <option value="Court Appearances">Court Appearances</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group full">
                    <label>Message *</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Briefly describe your legal matter..."
                      value={formFields.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full" disabled={formLoading}>
                    {formLoading ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="S.G.HAMILTONLAW INTERNATIONAL" className="logo-img footer-logo-img" />
            </div>
            <p className="footer-tagline">
              A trusted law firm in Hanover, Jamaica, serving Montego Bay, Green Island,
              Savanna‑la‑Mar, and Lucea for walk‑in clients.<br />
              We also serve clients across the counties of Middlesex and Surrey, as well as
              international clients, via Zoom, Google Meet, and other virtual meetings.<br />
              Committed to integrity, advocacy, and results.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {['home', 'about', 'services', 'contact'].map((id) => (
              <button key={id} className="footer-link" onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {['Divorce', 'Probate Litigation', 'Land Matters', 'Court Appearances'].map((s) => (
              <button key={s} className="footer-link" onClick={() => scrollTo('services')}>
                {s}
              </button>
            ))}
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <button
              className="footer-link"
              onClick={() =>
                window.open(
                  'https://www.google.com/maps/search/?api=1&query=Total+Energies+Gas+Station+Green+Island+Hanover+Jamaica',
                  '_blank'
                )
              }
            >
              📍 Suite #4, Total Energies,<br />Green Island P.O., Hanover
            </button>
            <a href="mailto:sghamilton@sghamiltonlaw.com" className="footer-link block">
              ✉ sghamilton@sghamiltonlaw.com
            </a>
            <a href="tel:8762243199" className="footer-link block">📞 876-224-3199</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 S.G.HAMILTONLAW INTERNATIONAL. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  )
}
