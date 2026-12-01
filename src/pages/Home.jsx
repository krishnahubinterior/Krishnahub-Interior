import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Compass, Layers3, MoveUpRight, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eyebrow, Reveal, ScrollHint, SectionHeading } from '../components/SiteLayout.jsx';
import { faqs, homes, photos, posts, processSteps, projects, services, values } from '../data.js';
import { contentSlug, useManagedContent } from '../hooks/useManagedContent.js';

function ServiceCard({ service, index }) {
  return <Reveal delay={(index % 3) * 0.08}>
    <Link to={`/services/${service.slug}`} className="service-card">
      <div className="service-image-wrap"><img src={service.image} alt={`${service.name} interior concept`} loading="lazy" /><span className="service-arrow"><ArrowUpRight size={17} /></span></div>
      <div className="service-card-meta"><span>{String(index + 1).padStart(2, '0')} / {service.category}</span><h3>{service.name}</h3><p>{service.description}</p><span className="text-link">Explore service <ArrowRight size={14} /></span></div>
    </Link>
  </Reveal>;
}

export function Home() {
  const reduceMotion = useReducedMotion();
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Commercial', 'Full Home'];
  const liveServices = useManagedContent('services', services);
  const liveProjects = useManagedContent('projects', projects);
  const livePosts = useManagedContent('posts', posts);
  const liveTestimonials = useManagedContent('testimonials', []);
  const liveVideos = useManagedContent('videos', []);
  const [activeVideo, setActiveVideo] = useState('');
  const featuredProjects = liveProjects.slice(0, 4);
  const filteredProjects = selectedCategory === 'All' ? featuredProjects : featuredProjects.filter((project) => project.category === selectedCategory);

  return <>
    <section className="hero">
      <motion.div className="hero-image" initial={reduceMotion ? false : { scale: 1.08 }} animate={reduceMotion ? undefined : { scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
      <div className="hero-wash" />
      <div className="hero-content">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="hero-label">INTERIOR DESIGN · TURNKEY SOLUTIONS · CUSTOM SPACES</motion.div>
        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 36 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.48, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>Spaces that<br /><em>feel like you.</em></motion.h1>
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.72 }}>Thoughtfully designed interiors that bring beauty,<br className="desktop-only" /> comfort, and functionality into everyday living.</motion.p>
        <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.86 }}>
          <Link className="button button-light" to="/portfolio">Explore our work <ArrowUpRight size={16} /></Link>
          <Link className="button button-outline-light" to="/quote">Book a consultation</Link>
        </motion.div>
      </div>
      <div className="hero-side-note">INTERIORS, WITH INTENTION <span>01 — 07</span></div>
      <ScrollHint />
    </section>

    <section className="intro-section section-wrap" id="intro">
      <div className="intro-copy">
        <Reveal><Eyebrow>Spaces made personal</Eyebrow><h2>Good design is felt<br />in the <em>everyday.</em></h2><p className="intro-lead">A home should work beautifully for the life happening inside it.</p><p>At Krishnahub Interior, we bring together thoughtful planning, considered materials, and a close understanding of how you use your space. The result is a more personal kind of design—warm, useful, and entirely your own.</p><Link className="text-link text-link-dark" to="/about">Discover our approach <ArrowRight size={15} /></Link></Reveal>
      </div>
      <Reveal className="intro-visual"><img className="intro-main-image" src={photos.dining} alt="Warm, thoughtfully styled dining space" loading="lazy" /><img className="intro-detail-image" src={photos.details} alt="Natural textures and carefully selected interior details" loading="lazy" /><span className="image-caption">A little more you, in every detail.</span></Reveal>
    </section>

    <section className="services-section section-wrap">
      <SectionHeading eyebrow="What we do" title={<>Considered design,<br /><em>from room to home.</em></>} text="From a single room to a complete interior, thoughtful solutions begin with understanding how you want to live." />
      <div className="service-grid">{liveServices.slice(0, 6).map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div>
      <div className="section-link-row"><span>Spaces for living, working, gathering.</span><Link className="button button-outline-dark" to="/services">Explore all services <ArrowRight size={15} /></Link></div>
    </section>

    <section className="home-solutions section-wrap">
      <div className="solutions-intro"><Reveal><Eyebrow>Made for your home</Eyebrow><h2>Start with the<br /><em>space you have.</em></h2><p>Every home is different. Explore a tailored starting point for yours.</p><Link to="/homes" className="text-link text-link-dark">Explore home interiors <ArrowRight size={15} /></Link></Reveal></div>
      <div className="home-type-grid">{homes.map((home, index) => <Reveal key={home.type} delay={index * 0.06}><Link className="home-type-card" to={`/homes/${home.type.toLowerCase()}`}><img src={home.image} alt={`${home.type} interior design concept`} loading="lazy" /><span className="home-type-number">0{index + 1}</span><div><h3>{home.type} interiors</h3><span>Explore solution <ArrowUpRight size={14} /></span></div></Link></Reveal>)}</div>
    </section>

    <section className="portfolio-section section-wrap">
      <SectionHeading eyebrow="A few ways to imagine it" title={<>Spaces with a story<br /><em>to tell.</em></>} text="A collection of visual concepts created to inspire possibilities. Sample imagery and projects are illustrative, not completed Krishnahub commissions." />
      <div className="portfolio-filters" role="group" aria-label="Filter portfolio">
        {categories.map((category) => <button key={category} className={selectedCategory === category ? 'active' : ''} onClick={() => setSelectedCategory(category)}>{category}</button>)}
      </div>
      <div className="portfolio-grid">{filteredProjects.length ? filteredProjects.map((project, index) => <Reveal key={project.slug || project.title} delay={index * 0.07}><Link className="project-card" to={`/portfolio/${encodeURIComponent(project.slug || contentSlug(project.title))}`}><div className="project-photo"><img src={project.image} alt={`${project.title} interior concept`} loading="lazy" /><span className="project-open"><ArrowUpRight size={20} /></span>{project.isDemo && <span className="project-demo">Illustrative concept</span>}</div><div className="project-info"><span>{project.category} <i>·</i> {project.style}</span><h3>{project.title}</h3></div></Link></Reveal>) : <p className="empty-note">More concepts in this collection are on the way.</p>}</div>
      <div className="center-link"><Link className="text-link text-link-dark" to="/portfolio">View the collection <ArrowRight size={15} /></Link></div>
    </section>

    <section className="values-section">
      <div className="section-wrap values-wrap">
        <SectionHeading eyebrow="The Krishnahub approach" title={<>Thoughtful by nature.<br /><em>Personal by design.</em></>} text="A good interior starts by listening, then making every choice work harder for the people who use the space." />
        <div className="values-grid">{values.map(([title, description], i) => <Reveal key={title} delay={i * 0.06}><div className="value-card"><span className="value-icon">{[<Compass />, <Layers3 />, <Sparkles />, <MoveUpRight />, <Check />, <ArrowRight />][i]}</span><span className="value-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></div></Reveal>)}</div>
      </div>
    </section>

    <section className="process-section section-wrap" id="process">
      <SectionHeading eyebrow="A clearer way forward" title={<>From first conversation<br />to <em>feeling at home.</em></>} text="A considered process helps turn your ideas into a space that feels right, with a clear next step at every stage." />
      <div className="process-track">{processSteps.map(([num, title, description], i) => <Reveal key={num} delay={i * 0.04}><article className="process-step"><span className="process-num">{num}</span><span className="process-dot" /><h3>{title}</h3><p>{description}</p></article></Reveal>)}</div>
    </section>

    <section className="review-section section-wrap" id="testimonials">
      {liveTestimonials.length ? <>
        <div className="review-quote-mark">“</div>
        <Reveal><Eyebrow>Words from the people we work with</Eyebrow><div className="testimonial-slider" onTouchStart={(event) => setTouchStart(event.changedTouches[0].screenX)} onTouchEnd={(event) => { if (touchStart === null) return; const distance = touchStart - event.changedTouches[0].screenX; if (Math.abs(distance) > 45) setActiveReview((activeReview + (distance > 0 ? 1 : -1) + liveTestimonials.length) % liveTestimonials.length); setTouchStart(null); }}><article className="testimonial-item" key={liveTestimonials[activeReview % liveTestimonials.length].slug}><p>“{liveTestimonials[activeReview % liveTestimonials.length].excerpt}”</p><strong>{liveTestimonials[activeReview % liveTestimonials.length].name}</strong><span>{liveTestimonials[activeReview % liveTestimonials.length].category || 'Krishnahub Interior client'}</span></article><div className="testimonial-controls"><span>{String(activeReview + 1).padStart(2, '0')} / {String(liveTestimonials.length).padStart(2, '0')}</span><button aria-label="Previous testimonial" onClick={() => setActiveReview((activeReview - 1 + liveTestimonials.length) % liveTestimonials.length)}><ChevronLeft size={17} /></button><button aria-label="Next testimonial" onClick={() => setActiveReview((activeReview + 1) % liveTestimonials.length)}><ChevronRight size={17} /></button></div></div></Reveal>
      </> : <>
        <div className="review-quote-mark">“</div>
        <Reveal><Eyebrow>Words from the people we work with</Eyebrow><h2>Every good space<br />starts with <em>a good conversation.</em></h2><p>We look forward to sharing genuine customer stories here. No reviews or customer identities are displayed until verified.</p><Link className="text-link text-link-dark" to="/quote">Start your own conversation <ArrowRight size={15} /></Link></Reveal>
        <span className="review-placeholder-label">GENUINE REVIEWS WILL APPEAR HERE</span>
      </>}
    </section>

    <section className="video-preview section-wrap">
      <div className="video-preview-image">
        {activeVideo ? <VideoPlayer item={liveVideos.find((item) => item.slug === activeVideo)} /> : liveVideos.length ? <button className="video-thumb" onClick={() => setActiveVideo(liveVideos[0].slug)} aria-label={`Play ${liveVideos[0].title}`}><img src={liveVideos[0].image} alt="" loading="lazy" /><span className="video-play"><Play size={22} fill="currentColor" /></span><span className="video-thumb-title">{liveVideos[0].title}</span></button> : <><img src={photos.villa} alt="Interior design concept for a future walkthrough preview" loading="lazy" /><span>WALK THROUGH A SPACE</span></>}
      </div>
      <div className="video-preview-copy"><Eyebrow>A closer look</Eyebrow><h2>Spaces are best<br />experienced <em>in motion.</em></h2><p>{liveVideos.length ? 'Select a walkthrough to play. Videos are loaded only after you choose one.' : 'Interior walkthrough films will appear here when genuine project footage is available. Until then, explore the visual concepts in our portfolio.'}</p>{liveVideos.length ? <div className="video-picker">{liveVideos.slice(0, 3).map((video) => <button key={video.slug} className={video.slug === activeVideo ? 'active' : ''} onClick={() => setActiveVideo(video.slug)}>{video.title}<Play size={13} /></button>)}</div> : <Link className="text-link text-link-dark" to="/portfolio">Explore visual concepts <ArrowRight size={15} /></Link>}</div>
    </section>

    <section className="journal-section section-wrap">
      <div className="journal-heading"><SectionHeading eyebrow="The design journal" title={<>Notes for a more<br /><em>thoughtful home.</em></>} text="Ideas, inspiration, and considered advice for making the most of the spaces around you." /><Link className="text-link text-link-dark journal-all" to="/journal">Visit the journal <ArrowRight size={15} /></Link></div>
      <div className="journal-grid">{livePosts.slice(0, 3).map((post, i) => <Reveal key={post.slug} delay={i * 0.08}><Link className="journal-card" to={`/journal/${post.slug}`}><div className="journal-image"><img src={post.image} alt={post.title} loading="lazy" /><span><ArrowUpRight size={17} /></span></div><div className="journal-meta">{post.category.toUpperCase()} <i>·</i> {post.date}</div><h3>{post.title}</h3><p>{post.excerpt}</p></Link></Reveal>)}</div>
    </section>

    <section className="faq-section section-wrap">
      <div className="faq-intro"><Reveal><Eyebrow>A few helpful things</Eyebrow><h2>Good questions<br /><em>start here.</em></h2><p>Have something else in mind? We’re always happy to talk through your project.</p><Link className="text-link text-link-dark" to="/quote">Ask us directly <ArrowRight size={15} /></Link></Reveal></div>
      <div className="faq-list">{faqs.map(([question, answer], i) => <div className={`faq-item ${activeFaq === i ? 'faq-open' : ''}`} key={question}><button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} aria-expanded={activeFaq === i}><span>{question}</span><span className="faq-plus">{activeFaq === i ? '−' : '+'}</span></button><AnimatePresence initial={false}>{activeFaq === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div>
    </section>
  </>;
}

function VideoPlayer({ item }) {
  if (!item?.videoUrl) return <p className="video-unavailable">This walkthrough has no video source configured yet.</p>;
  try {
    const url = new URL(item.videoUrl, window.location.origin);
    if (['www.youtube.com', 'youtube.com', 'youtu.be', 'www.youtube-nocookie.com'].includes(url.hostname)) {
      const id = url.hostname.includes('youtu.be') ? url.pathname.slice(1) : url.searchParams.get('v') || url.pathname.split('/').pop();
      if (!/^[\w-]{11}$/.test(id)) return <p className="video-unavailable">This YouTube link is not valid.</p>;
      return <iframe title={item.title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" />;
    }
    if (url.origin !== window.location.origin || !/\.(mp4|webm|ogg)$/i.test(url.pathname)) return <p className="video-unavailable">Use a YouTube video or a locally hosted MP4, WebM, or Ogg file.</p>;
    return <video controls autoPlay preload="none" aria-label={item.title}><source src={url.href} /></video>;
  } catch {
    return <p className="video-unavailable">This video link is not valid.</p>;
  }
}
