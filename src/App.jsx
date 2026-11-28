import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, BrickWall, Check, ChevronRight, Mail, MapPin, Menu, PaintRoller, Phone, Quote, Send, X } from 'lucide-react'

const BUSINESS = {
  phone: '+91 7975384300',
  phoneWhatsApp: '917975384300',
  email: 'suhasdesai28@gmail.com',
  location: 'Belagavi, Karnataka, India',
  mapUrl: 'https://maps.app.goo.gl/iCSfm5c9xLwu1P5U6',
  hours: 'Monday–Friday, 9:00 AM–6:00 PM',
}

const image = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=86`

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

const materials = [
  { title: 'Structural Materials', label: 'Built for strength', image: image('photo-1503387762-592deb58ef4e') },
  { title: 'Finishing Essentials', label: 'Made for refinement', image: image('photo-1600566753086-00f18fb6b3ea') },
  { title: 'Colour Solutions', label: 'Curated for character', image: image('photo-1562259949-e8e7689d7828') },
]

const projects = [
  { title: 'Residential Exterior', type: 'Construction & Finishing', image: image('photo-1600585154340-be6161a56a0c') },
  { title: 'Modern Living Interior', type: 'Interior Painting', image: image('photo-1600210492486-724fe5c67fb0') },
  { title: 'Contemporary Residence', type: 'Materials & Finishing', image: image('photo-1600607687920-4e2a09cf159d') },
  { title: 'Warm Dining Space', type: 'Interior Colour Solution', image: image('photo-1600566753190-17f0baa2a6c3') },
]

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [feedback, setFeedback] = useState('')

  const closeMenu = () => setMenuOpen(false)

  function handleSubmit(event) {
    event.preventDefault()
    const phoneClean = form.phone.replace(/[^0-9+]/g, '')
    if (form.name.trim().length < 2) return setFeedback('Please enter your name.')
    if (!/^\+?[0-9]{10,15}$/.test(phoneClean)) return setFeedback('Please enter a valid phone number.')
    if (!form.service) return setFeedback('Please select a service.')

    const text = `Hello Desai Construction,\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message || '—'}`
    window.open(`https://wa.me/${BUSINESS.phoneWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    setFeedback('Your enquiry is ready to send on WhatsApp.')
  }

  const whatsappHref = `https://wa.me/${BUSINESS.phoneWhatsApp}?text=${encodeURIComponent('Hello Desai Construction, I would like to make an enquiry.')}`

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Desai Construction home">
          <span className="brand-mark">DC</span>
          <span><strong>DESAI</strong><small>CONSTRUCTION</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">Get in touch <ArrowRight size={15} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <motion.div className="hero-content" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: .85 }}>
            <p className="eyebrow light"><span /> DESAI CONSTRUCTION · BELAGAVI</p>
            <h1>Building Quality.<br /><em>Creating Beautiful Spaces.</em></h1>
            <p className="hero-copy">Dependable construction materials and refined interior painting solutions for homes and spaces across Belagavi.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#services">Explore Services <ArrowRight size={16} /></a>
              <a className="button button-outline" href="#contact">Contact Us</a>
            </div>
          </motion.div>
          <div className="hero-location"><MapPin size={15} /> Belagavi, Karnataka</div>
        </section>

        <section className="trust-strip" aria-label="Company strengths">
          <div><strong>01</strong><span>Construction<br />Materials</span></div>
          <div><strong>02</strong><span>Interior<br />Painting</span></div>
          <div><strong>03</strong><span>Colour<br />Solutions</span></div>
          <div className="trust-line">Professional service<br />with a quality-first approach</div>
        </section>

        <section className="section about" id="about">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={fadeUp}>
            <p className="eyebrow">About Desai Construction</p>
            <h2>From strong foundations to<br /><em>finishes that feel like home.</em></h2>
          </motion.div>
          <motion.div className="about-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
            <div className="about-image"><img src={image('photo-1504307651254-35680f356dfd', 900)} alt="Construction professional working on a building project" /></div>
            <div className="about-copy">
              <span className="chapter">01 — OUR APPROACH</span>
              <p>Desai Construction brings materials and interior finishing together under one dependable name. Based in Belagavi, we help homeowners, builders and businesses move projects forward with practical guidance and quality-focused service.</p>
              <p>Whether you are sourcing construction essentials or transforming an interior with the right colour, our team is focused on clear communication and careful execution.</p>
              <a className="text-link" href="#contact">Start a conversation <ChevronRight size={16} /></a>
            </div>
          </motion.div>
        </section>

        <section className="section services" id="services">
          <div className="services-header">
            <div><p className="eyebrow">What we do</p><h2>Built with purpose.<br /><em>Finished with care.</em></h2></div>
            <p>Two essential services, delivered with attention to detail and a commitment to dependable results.</p>
          </div>
          <div className="service-grid">
            <motion.article className="service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="service-number">01</div><div className="service-icon"><BrickWall /></div>
              <h3>Construction Materials Supply</h3>
              <p>Support for sourcing essential building materials for residential, commercial and renovation projects.</p>
              <ul><li><Check /> Practical material guidance</li><li><Check /> Project-focused supply support</li><li><Check /> Reliable service</li></ul>
              <a href="#contact">Enquire about materials <ArrowRight size={15} /></a>
            </motion.article>
            <motion.article className="service-card dark" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: .12 }}>
              <div className="service-number">02</div><div className="service-icon"><PaintRoller /></div>
              <h3>Interior Painting & Colour Solutions</h3>
              <p>Complete interior painting support and colour guidance designed around the character of every space.</p>
              <ul><li><Check /> Interior painting</li><li><Check /> Colour consultation</li><li><Check /> Finish and surface guidance</li></ul>
              <a href="#contact">Discuss your space <ArrowRight size={15} /></a>
            </motion.article>
          </div>
        </section>

        <section className="section materials">
          <div className="section-heading inline"><div><p className="eyebrow">Materials & Solutions</p><h2>Quality in every detail.</h2></div><p>Explore the core categories we support.</p></div>
          <div className="material-grid">
            {materials.map((item, index) => <motion.article className="material-card" key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * .1 }}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <div><span>{item.label}</span><h3>{item.title}</h3></div>
            </motion.article>)}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="projects-heading"><div><p className="eyebrow">Project Inspiration</p><h2>Spaces with purpose.</h2></div><p>A gallery of construction and interior styles for inspiration. Images are temporary reference photography.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => <motion.article className={index === 0 ? 'project-card project-wide' : 'project-card'} key={project.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="project-overlay"><span>{project.type}</span><h3>{project.title}</h3></div>
            </motion.article>)}
          </div>
        </section>

        <section className="why section">
          <div className="why-image"><img src={image('photo-1541976590-713941681591', 1000)} alt="Construction structure and architectural detail" loading="lazy" /></div>
          <div className="why-content">
            <p className="eyebrow light">Why choose us</p><h2>Built on trust.<br /><em>Defined by detail.</em></h2>
            <div className="why-list">
              <div><span>01</span><h3>Quality Focus</h3><p>Careful attention to materials and finishes from the first conversation to completion.</p></div>
              <div><span>02</span><h3>Reliable Service</h3><p>Clear communication and a practical, professional approach to project needs.</p></div>
              <div><span>03</span><h3>Local Understanding</h3><p>Service shaped around the needs of homes and businesses in Belagavi.</p></div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-info">
            <p className="eyebrow">Start your project</p><h2>Let’s build something<br /><em>that lasts.</em></h2>
            <p>Share what you need. Our team will help you take the next step with clarity.</p>
            <div className="contact-detail"><MapPin /><span><small>LOCATION</small><a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer">Belagavi, Karnataka, India</a></span></div>
            {BUSINESS.phone && <div className="contact-detail"><Phone /><span><small>PHONE / WHATSAPP</small><a href={`tel:${BUSINESS.phone.replace(/[^0-9+]/g, '')}`}>{BUSINESS.phone}</a></span></div>}
            {BUSINESS.email && <div className="contact-detail"><Mail /><span><small>EMAIL</small><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></span></div>}
            <div className="contact-detail"><Phone /><span><small>BUSINESS HOURS</small>{BUSINESS.hours}</span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row"><label>Name<input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" required /></label><label>Phone number<input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Your phone number" required /></label></div>
            <label>Service required<select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required><option value="">Select a service</option><option>Construction materials supply</option><option>Interior painting</option><option>Colour solutions</option><option>Other enquiry</option></select></label>
            <label>Message<textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell us about your requirement" rows="4" /></label>
            <div className="form-actions"><button className="button button-dark" type="submit">Send enquiry <Send size={15} /></button><span role="status">{feedback}</span></div>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark">DC</span><span><strong>DESAI</strong><small>CONSTRUCTION</small></span></a><p>Quality construction materials and interior painting solutions in Belagavi.</p></div>
        <div><h3>Explore</h3>{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <div><h3>Services</h3><a href="#services">Construction Materials</a><a href="#services">Interior Painting</a><a href="#services">Colour Solutions</a></div>
        <div><h3>Get in touch</h3><a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer">Belagavi, Karnataka, India</a>{BUSINESS.phone && <a href={`tel:${BUSINESS.phone.replace(/[^0-9+]/g, '')}`}>{BUSINESS.phone}</a>}<p>{BUSINESS.hours}</p><a className="footer-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp enquiry <ArrowRight size={15} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Desai Construction</span><span>Belagavi, Karnataka</span></div>
      </footer>

      <a className="floating-whatsapp" href={BUSINESS.phone ? whatsappHref : '#contact'} aria-label="Send WhatsApp enquiry"><span>WhatsApp</span><ArrowRight size={17} /></a>
    </div>
  )
}

export default App
