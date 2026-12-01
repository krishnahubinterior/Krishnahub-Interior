import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Facebook, MessageCircle, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { services } from '../data.js';
import { useManagedContent } from '../hooks/useManagedContent.js';
import { useBusinessSettings } from '../hooks/useBusinessSettings.js';

export function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const liveServices = useManagedContent('services', services);
  const business = useBusinessSettings();
  const menuButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    const behavior = reduceMotion ? 'auto' : 'smooth';
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior }));
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location.pathname, location.hash, reduceMotion]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="announcement"><span className="announcement-message">{business.announcementText || 'Thoughtful interiors, made personal'}</span><span>—</span><Link to="/quote">Let’s talk about your space <ArrowRight size={12} /></Link></div>
      <header id="top" className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <Link className="brand" to="/" aria-label="Krishnahub Interior home">
          <span className="brand-mark"><span className="brand-monogram">K<span>·</span>I</span></span>
          <span className="brand-name">KRISHNAHUB <small>INTERIOR</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <div className="nav-dropdown" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }} onKeyDown={(event) => { if (event.key === 'Escape') setServicesOpen(false); }}>
            <button type="button" aria-expanded={servicesOpen} aria-controls="services-menu" onFocus={() => setServicesOpen(true)} onClick={() => setServicesOpen(true)}>Services <span className="chevron">⌄</span></button>
            <AnimatePresence>
              {servicesOpen && <motion.div id="services-menu" className="dropdown-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>
                {liveServices.slice(0, 6).map((service) => <Link key={service.slug} to={`/services/${service.slug}`}>{service.name}<ArrowUpRight size={13} /></Link>)}
                <Link className="dropdown-all" to="/services">Explore all services <ArrowRight size={13} /></Link>
              </motion.div>}
            </AnimatePresence>
          </div>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <a href="/#process">Our Process</a>
          <a href="/#testimonials">Testimonials</a>
          <NavLink to="/journal">Journal</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link className="header-cta" to="/quote">Let’s talk <ArrowUpRight size={15} /></Link>
        <button ref={menuButtonRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          {[['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Design Process', '/#process'], ['Testimonials', '/#testimonials'], ['Journal', '/journal'], ['Contact', '/contact'], ['Get a consultation', '/quote']].map(([label, to]) => <Link key={label} to={to}>{label}<ArrowUpRight size={16} /></Link>)}
        </motion.nav>}
      </AnimatePresence>
    </>
  );
}

export function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-line" />{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, light = false }) {
  return <Reveal className={`section-heading ${light ? 'section-heading-light' : ''}`}>
    {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </Reveal>;
}

export function ConsultationCTA() {
  return <section className="consultation-cta">
    <div className="cta-image" />
    <Reveal className="cta-content">
      <Eyebrow light>Let’s make room for what matters</Eyebrow>
      <h2>Your dream space starts<br /><em>with a conversation.</em></h2>
      <p>Tell us about your space, your ideas, and the way you want to live.</p>
      <Link to="/quote" className="button button-light">Book a consultation <ArrowUpRight size={16} /></Link>
    </Reveal>
  </section>;
}

export function Footer() {
  const business = useBusinessSettings();
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <Link className="brand brand-footer" to="/"><span className="brand-mark"><span className="brand-monogram">K<span>·</span>I</span></span><span className="brand-name">KRISHNAHUB <small>INTERIOR</small></span></Link>
        <p>Thoughtfully designed interiors that bring beauty, comfort, and functionality into everyday living.</p>
        <Link className="footer-social" to="/quote">Start a conversation <ArrowUpRight size={15} /></Link>
      </div>
      <div><h3>Explore</h3><Link to="/about">Our studio</Link><Link to="/portfolio">Selected work</Link><Link to="/services">Services</Link><Link to="/journal">Design journal</Link></div>
      <div><h3>Discover</h3><Link to="/services/modular-kitchen">Kitchen design</Link><Link to="/services/bedroom-interiors">Bedroom design</Link><Link to="/services/office-interiors">Office interiors</Link><Link to="/portfolio">Portfolio</Link></div>
      <div><h3>Get in touch</h3><p>Have a space in mind?<br />We’d love to hear about it.</p>{business.email && <a className="footer-contact-link" href={`mailto:${business.email}`}>{business.email}</a>}{business.phone && <a className="footer-contact-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>{business.phone}</a>}{business.address && <p className="footer-address">{business.address}{business.city ? `, ${business.city}` : ''}</p>}<Link className="footer-email" to="/quote">Request a consultation <ArrowRight size={14} /></Link>{!business.email && !business.phone && !business.address && <span className="footer-note">Contact details coming soon</span>}<div className="footer-social-links">{business.instagramUrl && <a href={business.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>}{business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a>}</div></div>
    </div>
    {business.googleMapsEmbedUrl && <div className="footer-map"><iframe src={business.googleMapsEmbedUrl} title="Krishnahub Interior location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>}
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Krishnahub Interior</span><span>Designed around the way you live.</span><Link to="/admin">Studio access</Link></div>
  </footer>;
}

export function WhatsAppButton() {
  const business = useBusinessSettings();
  if (!business.whatsapp) return null;
  const phone = business.whatsapp.replace(/\D/g, '');
  if (phone.length < 8) return null;
  return <a className="whatsapp-button" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="Chat with Krishnahub Interior on WhatsApp"><MessageCircle size={19} /><span>Let’s chat</span></a>;
}

export function ScrollHint() {
  return <a className="scroll-hint" href="#intro"><span>Scroll to discover</span><ArrowDown size={14} /></a>;
}

export function PageIntro({ label, title, description, image, primaryAction, secondaryAction, className = '' }) {
  return <section className={`page-intro ${className}`} style={{ '--page-image': `url("${image}")` }}>
    <div className="page-intro-overlay" />
    <Reveal className="page-intro-content">
      <Eyebrow light>{label}</Eyebrow>
      <h1>{title}</h1>
      <p>{description}</p>
      {(primaryAction || secondaryAction) && <div className="page-intro-actions">
        {primaryAction && <Link className="button button-light" to={primaryAction.to}>{primaryAction.label}<ArrowUpRight size={16} /></Link>}
        {secondaryAction && <Link className="page-intro-link" to={secondaryAction.to}>{secondaryAction.label}<ArrowRight size={14} /></Link>}
      </div>}
    </Reveal>
  </section>;
}
