import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Layers3, Lightbulb, Play, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Eyebrow, PageIntro, Reveal, SectionHeading } from '../components/SiteLayout.jsx';
import { homes, photos, posts, processSteps, projects, services, values } from '../data.js';
import { contentSlug, useManagedContent } from '../hooks/useManagedContent.js';
import { emptyBusinessSettings } from '../hooks/useBusinessSettings.js';

export function AboutPage() {
  return <>
    <PageIntro label="A little about us" title={<>Design that feels<br /><em>like it belongs.</em></>} description="Krishnahub Interior is a design studio focused on spaces that feel personal, thoughtful, and easy to live in." image={photos.dining} />
    <section className="about-story section-wrap">
      <Reveal className="about-story-copy"><Eyebrow>Our point of view</Eyebrow><h2>Spaces should<br />feel like <em>you.</em></h2><p>We believe a well-designed interior is more than a beautiful photograph. It should make everyday life feel more considered: the way light enters a room, the ease of moving through it, and the details that make it yours.</p><p>Our approach brings listening, thoughtful space planning, and considered material choices together. We work with you to shape a clear design direction, then carry it thoughtfully through the project.</p><p className="small-note">Founder, team, business history, and credentials will be added when confirmed.</p></Reveal>
      <Reveal className="about-story-image"><img src={photos.details} alt="Natural textures and considered interior details" loading="lazy" /><span>Design begins with listening.</span></Reveal>
    </section>
    <section className="values-section"><div className="section-wrap"><SectionHeading eyebrow="What guides us" title={<>The values behind<br /><em>every decision.</em></>} text="Beautiful interiors feel effortless because every choice has been made with care." /><div className="values-grid">{values.map(([title, description], i) => <Reveal key={title}><div className="value-card"><span className="value-icon">{[<Compass />, <Layers3 />, <Sparkles />, <Lightbulb />, <Check />, <ArrowRight />][i]}</span><span className="value-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></div></Reveal>)}</div></div></section>
    <section className="about-process section-wrap"><SectionHeading eyebrow="How we work" title={<>A thoughtful process.<br /><em>Every step of the way.</em></>} text="We'll help you understand what comes next, so you can move forward with clarity." /><div className="process-track">{processSteps.map(([num, title, description]) => <Reveal key={num}><article className="process-step"><span className="process-num">{num}</span><span className="process-dot" /><h3>{title}</h3><p>{description}</p></article></Reveal>)}</div></section>
    <section className="about-placeholder section-wrap"><div className="about-placeholder-image"><img src={photos.living} alt="Illustrative warm contemporary living room concept" loading="lazy" /></div><div><Eyebrow>Meet the studio</Eyebrow><h2>A little more<br /><em>about the people.</em></h2><p>We’re preparing a proper introduction to the founder and creative team. In the meantime, tell us about your project and we’ll be glad to start a conversation.</p><Link className="button button-dark" to="/quote">Let’s connect <ArrowUpRight size={16} /></Link><span className="small-note">Team profiles and credentials will be added once confirmed.</span></div></section>
  </>;
}

export function ServicesPage() {
  const liveServices = useManagedContent('services', services);
  return <>
    <PageIntro label="How we can help" title={<>Considered design,<br /><em>room to room.</em></>} description="Personalized interior design for the places where you live, work, and gather." image={photos.kitchen} />
    <section className="services-section section-wrap"><SectionHeading eyebrow="Our services" title={<>Made around your<br /><em>space and priorities.</em></>} text="Explore the ways we can help shape your interior. Every project begins with a conversation." /><div className="service-grid">{liveServices.map((service, i) => <Reveal key={service.slug} delay={(i % 3) * .06}><Link to={`/services/${service.slug}`} className="service-card"><div className="service-image-wrap"><img src={service.image} alt={`${service.name} concept`} loading="lazy" /><span className="service-arrow"><ArrowUpRight size={17} /></span></div><div className="service-card-meta"><span>{String(i + 1).padStart(2, '0')} / {service.category}</span><h3>{service.name}</h3><p>{service.description}</p><span className="text-link">View details <ArrowRight size={14} /></span></div></Link></Reveal>)}</div></section>
    <ServicesFAQs />
  </>;
}

function ServicesFAQs() {
  const [open, setOpen] = useState(-1);
  const questions = [['Can I combine more than one service?', 'Of course. Many projects bring together several spaces or services. Share the scope you have in mind and we can talk through it.'], ['Do you offer fixed packages?', 'Every space and brief is different. We begin with your requirements before discussing an approach and estimate.'], ['Can you help me choose materials?', 'Material and finish selection is part of the design process, with choices guided by your needs and preferred aesthetic.']];
  return <section className="service-faq section-wrap"><div><Eyebrow>Good to know</Eyebrow><h2>Questions about<br /><em>our services?</em></h2></div><div className="faq-list">{questions.map(([q, a], i) => <div className="faq-item" key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{q}</span><span className="faq-plus">{open === i ? '−' : '+'}</span></button>{open === i && <div className="faq-answer"><p>{a}</p></div>}</div>)}</div></section>;
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const liveServices = useManagedContent('services', services);
  const service = liveServices.find((item) => item.slug === slug);
  if (!service) return <NotFoundInline />;
  const related = services.filter((item) => item.slug !== slug && item.category === service.category).slice(0, 3);
  return <>
    <PageIntro label={`${service.category} interiors`} title={<>{service.name.split(' ').slice(0, -1).join(' ')}<br /><em>{service.name.split(' ').slice(-1)}</em></>} description={service.description} image={service.image} />
    <section className="detail-intro section-wrap"><Reveal><Eyebrow>Designed around your life</Eyebrow><h2>A space that works<br />beautifully, <em>for you.</em></h2><p>{service.description} We start with the way you want to use your space, then build a considered design direction around your needs, style, and priorities.</p><Link className="button button-dark" to="/quote">Talk about your project <ArrowUpRight size={16} /></Link></Reveal><Reveal className="detail-side-note"><span>THE CONSIDERED APPROACH</span><p>Every project is different. Design recommendations depend on your space, requirements, and preferences.</p></Reveal></section>
    <section className="detail-image-band"><img src={service.image} alt={`Illustrative ${service.name.toLowerCase()} interior`} loading="lazy" /><div><span>KRISHNAHUB INTERIOR</span><p>Considered details. Personal spaces.</p></div></section>
    <section className="detail-benefits section-wrap"><SectionHeading eyebrow="The design considerations" title={<>The details that make<br /><em>a space feel right.</em></>} text="A thoughtful design considers how the room looks, how it works, and how it feels day after day." /><div className="benefit-grid">{[['01', 'Space & flow', 'Make movement through the room feel natural and make the best use of the space available.'], ['02', 'Materials & finish', 'Choose surfaces and textures with your preferred look and everyday needs in mind.'], ['03', 'Light & atmosphere', 'Consider natural and layered lighting to bring the space to life at different times of day.'], ['04', 'Storage & function', 'Balance the practical things you need with an uncluttered, cohesive design.']].map(([n, h, p], i) => <Reveal key={n} delay={i * .06}><article><span>{n}</span><h3>{h}</h3><p>{p}</p></article></Reveal>)}</div></section>
    <ServiceDetailFAQs serviceName={service.name} />
    <section className="related-section section-wrap"><SectionHeading eyebrow="Keep exploring" title={<>Related <em>services.</em></>} /><div className="service-grid">{related.map((item, i) => <Reveal key={item.slug}><Link className="service-card" to={`/services/${item.slug}`}><div className="service-image-wrap"><img src={item.image} alt={item.name} loading="lazy" /></div><div className="service-card-meta"><h3>{item.name}</h3><p>{item.description}</p><span className="text-link">View details <ArrowRight size={14} /></span></div></Link></Reveal>)}</div></section>
  </>;
}

function ServiceDetailFAQs({ serviceName }) {
  const [open, setOpen] = useState(-1);
  const items = [
    [`What does ${serviceName.toLowerCase()} include?`, 'The right scope depends on the space, your requirements, and the details we agree together during the consultation.'],
    ['Can the design be tailored to my space?', 'Yes. Recommendations are developed around your layout, needs, and preferences rather than a fixed template.'],
    ['How do I get started?', 'Share your project details through the consultation form. The team can then follow up to discuss the space and suitable next steps.'],
  ];
  return <section className="service-faq section-wrap"><div><Eyebrow>Frequently asked</Eyebrow><h2>A few details<br /><em>before we begin.</em></h2></div><div className="faq-list">{items.map(([question, answer], i) => <div className="faq-item" key={question}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{question}</span><span className="faq-plus">{open === i ? '−' : '+'}</span></button>{open === i && <div className="faq-answer"><p>{answer}</p></div>}</div>)}</div></section>;
}

export function HomesPage() {
  return <>
    <PageIntro label="Home, thoughtfully considered" title={<>A home shaped<br /><em>around your life.</em></>} description="Start with the size of your home. We’ll shape a design conversation around how you use each space and what matters most to you." image={photos.villa} />
    <section className="home-solutions home-solutions-page section-wrap"><SectionHeading eyebrow="Explore home interiors" title={<>Your home. Your way<br /><em>of living in it.</em></>} text="These are starting points, not fixed packages. The right design depends on your home, lifestyle, and preferences." /><div className="home-type-grid">{homes.map((home, i) => <Reveal key={home.type}><Link className="home-type-card" to={`/homes/${home.type.toLowerCase()}`}><img src={home.image} alt={`${home.type} home design concept`} loading="lazy" /><span className="home-type-number">0{i + 1}</span><div><h3>{home.type} interiors</h3><span>Explore solution <ArrowUpRight size={14} /></span></div></Link></Reveal>)}</div></section>
    <ProcessSection />
  </>;
}

export function HomeDetailPage() {
  const { type } = useParams();
  const home = homes.find((item) => item.type.toLowerCase() === type);
  if (!home) return <NotFoundInline />;
  return <>
    <PageIntro label="Home interiors" title={<>{home.type} interiors,<br /><em>made personal.</em></>} description={home.description} image={home.image} />
    <section className="detail-intro section-wrap"><Reveal><Eyebrow>A home that works for you</Eyebrow><h2>Thoughtful design<br />for <em>everyday living.</em></h2><p>We can help bring your home together with space planning, tailored design concepts, material and finish selection, and coordinated project execution. The right scope depends on your home and what you want to achieve.</p><Link className="button button-dark" to="/quote">Discuss your home <ArrowUpRight size={16} /></Link></Reveal><Reveal className="detail-side-note"><span>YOUR HOME, YOUR PRIORITIES</span><p>No fixed pricing or timelines. Share your requirements to discuss a suitable approach.</p></Reveal></section>
    <section className="detail-benefits section-wrap"><SectionHeading eyebrow="What we can explore together" title={<>Space by space,<br /><em>thoughtfully planned.</em></>} text="The precise rooms and design scope will depend on the layout of your home and what you'd like to include." /><div className="benefit-grid">{['Living & dining', 'Kitchen & utility', 'Bedrooms & wardrobes', 'Lighting & finishes'].map((room, i) => <Reveal key={room}><article><span>0{i + 1}</span><h3>{room}</h3><p>Explore ideas, layouts, and personalized design choices shaped around your space.</p></article></Reveal>)}</div></section>
    <ProcessSection />
  </>;
}

function ProcessSection() {
  return <section className="process-section section-wrap"><SectionHeading eyebrow="What happens next" title={<>From first conversation<br />to <em>feeling at home.</em></>} text="A considered process helps turn your ideas into a space that feels right." /><div className="process-track">{processSteps.map(([num, title, description]) => <Reveal key={num}><article className="process-step"><span className="process-num">{num}</span><span className="process-dot" /><h3>{title}</h3><p>{description}</p></article></Reveal>)}</div></section>;
}

const portfolioFilters = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Wardrobe', 'Ceiling', 'Full Home', 'Commercial'];
export function PortfolioPage() {
  const [filter, setFilter] = useState('All');
  const liveProjects = useManagedContent('projects', projects);
  const items = useMemo(() => filter === 'All' ? liveProjects : liveProjects.filter((item) => item.category === filter || (filter === 'Commercial' && item.category === 'Commercial')), [filter, liveProjects]);
  return <>
    <PageIntro label="Selected concepts" title={<>A collection of<br /><em>considered spaces.</em></>} description="Explore visual concepts, material stories, and ideas to imagine what your space could become." image={photos.living} />
    <section className="portfolio-section section-wrap portfolio-page"><p className="portfolio-disclaimer">Illustrative sample concepts are identified as such. Details of any actual project are shown only when provided and confirmed.</p><div className="portfolio-filters" role="group" aria-label="Filter portfolio projects">{portfolioFilters.map((category) => <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="portfolio-grid">{items.length ? items.map((project, i) => <Reveal key={project.slug || project.title}><Link className="project-card" to={`/portfolio/${encodeURIComponent(project.slug || contentSlug(project.title))}`}><div className="project-photo"><img src={project.image} alt={`${project.title} interior concept`} loading="lazy" /><span className="project-open"><ArrowUpRight size={20} /></span>{project.isDemo && <span className="project-demo">Illustrative concept</span>}</div><div className="project-info"><span>{project.category} <i>·</i> {project.style}</span><h3>{project.title}</h3></div></Link></Reveal>) : <div className="empty-note">More concepts in this collection are on the way.</div>}</div></section>
  </>;
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const liveProjects = useManagedContent('projects', projects);
  const project = liveProjects.find((item) => (item.slug || contentSlug(item.title)) === slug);
  if (!project) return <NotFoundInline />;
  return <>
    <PageIntro label={`${project.category} ${project.isDemo ? '· Illustrative concept' : '· Selected project'}`} title={<>{project.title.split(' ').slice(0, -1).join(' ')}<br /><em>{project.title.split(' ').slice(-1)}</em></>} description={project.description || 'A considered interior design project.'} image={project.image} />
    <section className="project-detail section-wrap"><div className="project-detail-copy"><Eyebrow>{project.isDemo ? 'Illustrative concept' : 'Selected project'}</Eyebrow><h2>A considered<br /><em>way to imagine it.</em></h2><p>{project.description || 'A considered design direction shaped around the people and purpose of the space.'} {project.isDemo && 'This concept is illustrative inspiration only—not a completed Krishnahub Interior project or a representation of client work.'}</p><Link className="button button-dark" to="/quote">Create your own story <ArrowUpRight size={16} /></Link></div><dl className="project-facts"><div><dt>Collection</dt><dd>{project.category || 'Details to be confirmed'}</dd></div><div><dt>Style direction</dt><dd>{project.style}</dd></div><div><dt>Spaces explored</dt><dd>{project.scope}</dd></div><div><dt>Project details</dt><dd>{project.isDemo ? 'Illustrative concept only' : (project.location || 'Details to be confirmed')}</dd></div></dl></section>
    <div className="project-gallery-image"><img src={project.image} alt={`${project.title} illustrative design concept`} loading="lazy" /></div>
  </>;
}

export function JournalPage() {
  const livePosts = useManagedContent('posts', posts);
  return <>
    <PageIntro label="The Krishnahub journal" title={<>Ideas for a more<br /><em>thoughtful home.</em></>} description="Notes, ideas, and inspiration for spaces that work beautifully in everyday life." image={photos.journal} />
    <section className="journal-section section-wrap journal-page"><div className="journal-grid">{livePosts.map((post, i) => <Reveal key={post.slug}><Link className="journal-card" to={`/journal/${post.slug}`}><div className="journal-image"><img src={post.image} alt={post.title} loading="lazy" /><span><ArrowUpRight size={17} /></span></div><div className="journal-meta">{post.category.toUpperCase()} <i>·</i> {post.date}</div><h3>{post.title}</h3><p>{post.excerpt}</p></Link></Reveal>)}</div></section>
  </>;
}

const articleBodies = {
  'plan-a-modern-modular-kitchen': [
    ['Start with the way you cook', 'Before choosing finishes, think about how you move through your kitchen. Where do you prep, cook, wash, and store everyday essentials? A layout that supports your routine is a better foundation than a trend.'],
    ['Make the most of the layout', 'Consider the available space, doorways, natural light, and connections to dining or utility areas. Thoughtful circulation helps a kitchen feel comfortable, even when it is busy.'],
    ['Choose materials for real life', 'Surfaces should look beautiful and work for your household. Compare finishes for upkeep, durability, and how they sit alongside the rest of your home.'],
    ['Layer in useful lighting', 'A mix of ambient and task lighting can make the kitchen feel welcoming while supporting preparation and cleanup.'],
    ['Plan storage around your needs', 'List what you use most, then think about where each item belongs. Well-considered storage keeps daily essentials close and less-used items tucked away.'],
  ],
  'choosing-interior-colors': [
    ['Notice the natural light', 'Colors shift throughout the day. Look at samples in the actual room and notice how morning, afternoon, and evening light change their tone.'],
    ['Start with what stays', 'Flooring, large furniture, and existing finishes can help guide a palette that feels cohesive rather than competing.'],
    ['Think about the feeling', 'Soft, warm neutrals can create a calm backdrop; deeper or more saturated colors can add a sense of intimacy. The right choice depends on the mood you want.'],
    ['Connect rooms with intention', 'A consistent undertone or recurring accent can help spaces feel related while allowing each room its own character.'],
  ],
  'compact-apartment-ideas': [
    ['Plan movement first', 'Map how you enter, move between rooms, and use each area. Clear circulation can make a compact home feel much more generous.'],
    ['Let furniture do more', 'Look for pieces that offer useful storage or adapt to different activities, while keeping enough open floor area to move comfortably.'],
    ['Use vertical space thoughtfully', 'Well-planned shelves and full-height storage can free up the floor and make the most of wall space.'],
    ['Keep the visual story calm', 'A considered palette and a few well-chosen materials can create a sense of continuity between smaller, connected spaces.'],
  ],
};

export function ArticlePage() {
  const { slug } = useParams();
  const livePosts = useManagedContent('posts', posts);
  const post = livePosts.find((item) => item.slug === slug);
  if (!post) return <NotFoundInline />;
  const sections = articleBodies[slug] || [];
  return <>
    <article className="article-page">
      <header className="article-heading section-wrap"><Link className="back-link" to="/journal"><ArrowLeft size={14} /> Back to journal</Link><Eyebrow>{post.category} · {post.date}</Eyebrow><h1>{post.title}</h1><p>{post.excerpt}</p></header>
      <div className="article-cover"><img src={post.image} alt={post.title} /></div>
      <div className="article-body"><p className="article-lead">{post.excerpt || 'A thoughtfully designed interior starts with the way you use it. These practical considerations can help you make confident choices for your own home.'}</p>{sections.length ? sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>) : <p>{post.description || post.excerpt}</p>}<p className="article-note">Every home and project is different. For advice tailored to your space, <Link to="/quote">start a conversation with our team</Link>.</p></div>
    </article>
    <div className="related-section section-wrap"><SectionHeading eyebrow="More from the journal" title={<>Keep <em>exploring.</em></>} /><div className="journal-grid">{posts.filter((item) => item.slug !== slug).map((item) => <Link className="journal-card" key={item.slug} to={`/journal/${item.slug}`}><div className="journal-image"><img src={item.image} alt={item.title} loading="lazy" /></div><div className="journal-meta">{item.category.toUpperCase()}</div><h3>{item.title}</h3><p>{item.excerpt}</p></Link>)}</div></div>
  </>;
}

export function QuotePage() {
  const [status, setStatus] = useState({ loading: false, message: '', error: false });
  const submitting = useRef(false);
  const [estimate, setEstimate] = useState({ propertyType: 'Apartment', size: 1200, rooms: 3, services: [], material: 'Balanced', scope: 'Full home' });
  const [rates, setRates] = useState({ min: 1200, max: 2600, isDemo: true });
  const [estimateLoading, setEstimateLoading] = useState(true);

  useEffect(() => {
    fetch('/api/pricing/public').then((r) => r.ok ? r.json() : null).then((data) => { if (data && Number(data.minRate) && Number(data.maxRate)) setRates({ min: Number(data.minRate), max: Number(data.maxRate), isDemo: false }); }).catch(() => {}).finally(() => setEstimateLoading(false));
  }, []);

  const low = Math.round(Number(estimate.size || 0) * rates.min);
  const high = Math.round(Number(estimate.size || 0) * rates.max);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website') || submitting.current) return;
    submitting.current = true;
    setStatus({ loading: true, message: '', error: false });
    try {
      const response = await fetch('/api/quotes', { method: 'POST', body: data });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || 'The enquiry service is unavailable. Please try again later.');
      if (!result) throw new Error('The enquiry service returned an unexpected response. Please try again later.');
      setStatus({ loading: false, message: result.notificationWarning ? `Thank you, ${data.get('name')}. ${result.notificationWarning}` : `Thank you, ${data.get('name')}. Your enquiry has been received. Our team will be in touch.`, error: false });
      form.reset();
    } catch (error) {
      setStatus({ loading: false, message: error.message || 'The request could not be sent. Please try again later.', error: true });
    } finally {
      submitting.current = false;
    }
  }

  return <>
    <PageIntro className="page-intro-quote" label="Start a conversation" title={<>Your next chapter<br /><em>starts at home.</em></>} description="Tell us what you’re imagining. We’ll get back to you to talk through your space and what comes next." image={photos.dining} primaryAction={{ label: 'Start Your Project', to: '/quote#project-enquiry' }} secondaryAction={{ label: 'Explore Our Work', to: '/portfolio' }} />
    <section className="quote-layout section-wrap">
      <div className="quote-aside"><Eyebrow>Let’s explore what’s possible</Eyebrow><h2>Tell us a little<br /><em>more.</em></h2><p>Share a few details about your space, and let’s explore what’s possible.</p><div className="quote-assurance"><span>01</span><p>Your details are shared only with the team handling your enquiry.</p></div><div className="quote-assurance"><span>02</span><p>Project estimate requests are preliminary and subject to discussion.</p></div><span className="small-note">Pricing and availability will be confirmed directly by the team.</span></div>
      <form id="project-enquiry" className="quote-form" onSubmit={submit}>
        <div className="form-heading"><span>PROJECT ENQUIRY</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div>
        <div className="form-grid">
          <div className="form-group-heading">About you</div>
          <label><span className="field-label">Full name <span className="required-mark" aria-hidden="true">*</span></span><input name="name" autoComplete="name" required aria-required="true" minLength="2" maxLength="120" placeholder="Your name" /></label>
          <label><span className="field-label">Phone number <span className="required-mark" aria-hidden="true">*</span></span><input name="phone" type="tel" autoComplete="tel" required aria-required="true" minLength="7" maxLength="30" placeholder="Your best contact number" /></label>
          <label><span className="field-label">Email address <span className="required-mark" aria-hidden="true">*</span></span><input name="email" type="email" autoComplete="email" required aria-required="true" maxLength="254" placeholder="you@example.com" /></label>
          <label><span className="field-label">City / project location <span className="required-mark" aria-hidden="true">*</span></span><input name="location" autoComplete="address-level2" required aria-required="true" maxLength="160" placeholder="Where is your space?" /></label>
          <div className="form-group-heading">About your space</div>
          <label><span className="field-label">Property type <span className="required-mark" aria-hidden="true">*</span></span><select name="propertyType" required aria-required="true" defaultValue=""><option value="" disabled>Select property type</option>{['Apartment', 'Independent home', 'Villa', 'Office', 'Restaurant / cafe', 'Other'].map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Approx. size <span className="input-with-suffix"><input name="size" type="number" min="100" max="100000" placeholder="e.g. 1200" /><span>sq. ft.</span></span></label>
          <label className="form-span">Services you’re interested in <select name="services" defaultValue=""><option value="">Choose a starting point</option>{services.map((x) => <option key={x.slug} value={x.name}>{x.name}</option>)}<option value="Multiple services">Multiple services</option></select></label>
          <label>Estimated budget <select name="budget" defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹10 lakh</option><option>₹10–25 lakh</option><option>₹25–50 lakh</option><option>₹50 lakh+</option></select></label>
          <label>Preferred date <input name="preferredDate" type="date" min={new Date().toISOString().slice(0, 10)} /></label>
          <label className="form-span"><span className="field-label">Tell us about your project <span className="required-mark" aria-hidden="true">*</span></span><textarea name="description" rows="4" placeholder="What are you hoping to create?" required aria-required="true" minLength="10" maxLength="5000" /></label>
          <label className="form-span upload-field">Reference image <input name="referenceImage" type="file" accept="image/png,image/jpeg,image/webp" /><small>Optional · JPG, PNG, or WebP · Max 5 MB</small></label>
          <label className="honeypot" aria-hidden="true">Website <input name="website" tabIndex="-1" autoComplete="off" /></label>
        </div>
        <button className="button button-dark form-submit" type="submit" disabled={status.loading}>{status.loading ? 'Sending your enquiry…' : 'Send project enquiry'} <ArrowUpRight size={16} /></button>
        {status.message && <div className={`form-alert ${status.error ? 'form-error' : 'form-success'}`} role={status.error ? 'alert' : 'status'} aria-live={status.error ? 'assertive' : 'polite'}>{status.message}</div>}
        <p className="form-privacy">By submitting, you agree to be contacted about your project enquiry.</p>
      </form>
    </section>
    <section className="estimator-section">
      <div className="section-wrap estimator-layout">
        <div><Eyebrow>Plan your next step</Eyebrow><h2>A first look at<br /><em>your project scope.</em></h2><p>Explore a preliminary range using the configured per-square-foot rate and your space size. Other selections help frame the conversation; they do not change the estimate. This is not a quotation.</p><span className="estimate-demo-note">{rates.isDemo ? 'Demo values — replace with business-confirmed rates in studio settings.' : 'Indicative range only. Final scope and pricing require a consultation.'}</span></div>
        <div className="estimator-card">
          <label>Property type <select value={estimate.propertyType} onChange={(e) => setEstimate({ ...estimate, propertyType: e.target.value })}><option>Apartment</option><option>Independent home</option><option>Villa</option><option>Office</option></select></label>
          <label>Approximate area <div className="estimator-range"><input type="range" min="300" max="5000" step="100" value={estimate.size} onChange={(e) => setEstimate({ ...estimate, size: e.target.value })} /><span>{Number(estimate.size).toLocaleString('en-IN')} <small>sq. ft.</small></span></div></label>
          <label>Number of rooms <select value={estimate.rooms} onChange={(e) => setEstimate({ ...estimate, rooms: Number(e.target.value) })}>{Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'room' : 'rooms'}</option>)}</select></label>
          <label>Services to explore <select multiple value={estimate.services} onChange={(e) => setEstimate({ ...estimate, services: Array.from(e.target.selectedOptions, (option) => option.value) })}>{services.map((service) => <option key={service.slug} value={service.name}>{service.name}</option>)}</select></label>
          <label>Material preference <select value={estimate.material} onChange={(e) => setEstimate({ ...estimate, material: e.target.value })}><option>Balanced</option><option>Natural finishes</option><option>Premium finishes</option><option>Easy-care finishes</option></select></label>
          <label>Project scope <select value={estimate.scope} onChange={(e) => setEstimate({ ...estimate, scope: e.target.value })}><option>Full home</option><option>Selected rooms</option><option>Single room</option><option>Commercial space</option></select></label>
          <div className="estimate-result"><span>PRELIMINARY INDICATIVE RANGE {estimateLoading && '· LOADING'}</span><strong>₹{low.toLocaleString('en-IN')} – ₹{high.toLocaleString('en-IN')}</strong><small>Based on demo rate per sq. ft. · Not a final quotation.</small></div>
          <Link className="button button-dark" to="/quote#project-enquiry">Discuss this estimate <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  </>;
}

export function AdminPage() {
  const [token, setToken] = useState(sessionStorage.getItem('kh_admin_token') || '');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [quotes, setQuotes] = useState([]);
  const [tab, setTab] = useState('requests');
  const [pricing, setPricing] = useState({ minRate: 1200, maxRate: 2600 });
  const [pricingMsg, setPricingMsg] = useState('');
  const [contentKind, setContentKind] = useState('projects');
  const [contentItems, setContentItems] = useState([]);
  const [editingId, setEditingId] = useState('');
  const [contentMessage, setContentMessage] = useState('');
  const [businessSettings, setBusinessSettings] = useState(emptyBusinessSettings);
  const [businessMessage, setBusinessMessage] = useState('');
  const emptyDraft = { title: '', slug: '', description: '', imageUrl: '', videoUrl: '', category: '', location: '', propertyType: '', designStyle: '', scope: '', isDemo: false, published: false };
  const [draft, setDraft] = useState(emptyDraft);

  async function readJsonResponse(response) {
    if (response.status === 204) return null;
    return response.json().catch(() => null);
  }

  async function api(path, options = {}) {
    const response = await fetch(`/api${path}`, { ...options, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(options.headers || {}) } });
    const result = await readJsonResponse(response);
    if (!response.ok) throw new Error(result?.error || `Request failed (${response.status}).`);
    return result;
  }

  async function login(event) {
    event.preventDefault();
    setError('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(credentials) });
      const result = await readJsonResponse(response);
      if (!response.ok) throw new Error(result?.error || `Login failed (${response.status}).`);
      if (!result?.token) throw new Error('Authentication service returned an unexpected response.');
      sessionStorage.setItem('kh_admin_token', result.token);
      setToken(result.token);
    } catch (e) { setError(e.message); }
  }

  useEffect(() => {
    if (token) {
      api('/admin/quotes').then(setQuotes).catch((e) => { sessionStorage.removeItem('kh_admin_token'); setToken(''); setError(e.message); });
      api('/admin/pricing').then((data) => setPricing({ minRate: data.minRate, maxRate: data.maxRate })).catch((e) => setError(e.message));
    }
  }, [token]);
  useEffect(() => {
    if (token && tab === 'content') api(`/admin/content/${contentKind}`).then(setContentItems).catch((e) => setError(e.message));
  }, [token, tab, contentKind]);
  useEffect(() => {
    if (token && tab === 'business') api('/admin/settings/business').then((data) => setBusinessSettings({ ...emptyBusinessSettings, ...data })).catch((e) => setError(e.message));
  }, [token, tab]);

  async function updateQuote(id, status) {
    try {
      const updated = await api(`/admin/quotes/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setQuotes(quotes.map((quote) => quote._id === id ? updated : quote));
    } catch (e) { setError(e.message); }
  }

  async function savePricing(event) {
    event.preventDefault();
    setPricingMsg('');
    try { await api('/admin/pricing', { method: 'PUT', body: JSON.stringify(pricing) }); setPricingMsg('Pricing configuration saved.'); }
    catch (e) { setPricingMsg(e.message); }
  }

  async function saveBusinessSettings(event) {
    event.preventDefault();
    setBusinessMessage('');
    try {
      const saved = await api('/admin/settings/business', { method: 'PUT', body: JSON.stringify(businessSettings) });
      const updatedSettings = { ...emptyBusinessSettings, ...saved };
      setBusinessSettings(updatedSettings);
      window.dispatchEvent(new CustomEvent('business-settings-updated', { detail: updatedSettings }));
      setBusinessMessage('Business details saved. Public contact links and location map update from these settings.');
    } catch (e) { setBusinessMessage(e.message); }
  }

  async function saveContent(event) {
    event.preventDefault();
    setContentMessage('');
    try {
      const path = `/admin/content/${contentKind}${editingId ? `/${editingId}` : ''}`;
      const item = await api(path, { method: editingId ? 'PUT' : 'POST', body: JSON.stringify(draft) });
      setContentItems(editingId ? contentItems.map((existing) => existing._id === editingId ? item : existing) : [item, ...contentItems]);
      setDraft(emptyDraft);
      setEditingId('');
      setContentMessage('Content saved.');
    } catch (e) { setContentMessage(e.message); }
  }

  async function uploadContentImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setContentMessage('Uploading image…');
    try {
      const response = await fetch('/api/admin/upload', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: formData });
      const result = await readJsonResponse(response);
      if (!response.ok) throw new Error(result?.error || 'Image upload failed.');
      setDraft((current) => ({ ...current, imageUrl: result.url }));
      setContentMessage('Image uploaded. Save the content item to keep the image link.');
    } catch (e) { setContentMessage(e.message); }
    event.target.value = '';
  }

  async function deleteContent(id) {
    if (!window.confirm('Delete this content item? This cannot be undone.')) return;
    try {
      await api(`/admin/content/${contentKind}/${id}`, { method: 'DELETE' });
      setContentItems(contentItems.filter((item) => item._id !== id));
      setContentMessage('Content deleted.');
      if (editingId === id) { setEditingId(''); setDraft(emptyDraft); }
    } catch (e) { setContentMessage(e.message); }
  }

  function editContent(item) {
    setEditingId(item._id);
    setDraft({ title: item.title, slug: item.slug, description: item.description || '', imageUrl: item.imageUrl || '', videoUrl: item.videoUrl || '', category: item.category || '', location: item.location || '', propertyType: item.propertyType || '', designStyle: item.designStyle || '', scope: item.scope || '', isDemo: Boolean(item.isDemo), published: Boolean(item.published) });
    document.getElementById('content-editor')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  if (!token) return (
    <section className="admin-login">
      <form onSubmit={login}>
        <Eyebrow>Studio administration</Eyebrow>
        <h1>Welcome <em>back.</em></h1>
        <p>Sign in to manage enquiries, studio content, and estimator pricing.</p>
        {error && <div className="form-alert form-error">{error}</div>}
        <label>Email address<input type="email" autoComplete="username" required value={credentials.email} onChange={(e) => setCredentials({ ...credentials, email: e.target.value })} /></label>
        <label>Password<input type="password" autoComplete="current-password" required value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} /></label>
        <button className="button button-dark">Sign in <ArrowUpRight size={16} /></button>
        <Link className="back-link" to="/">← Return to website</Link>
      </form>
    </section>
  );

  return (
    <section className="admin-page section-wrap">
      <div className="admin-top">
        <div><Eyebrow>Krishnahub Interior</Eyebrow><h1>Studio <em>dashboard.</em></h1></div>
        <button className="button button-outline-dark" onClick={() => { sessionStorage.removeItem('kh_admin_token'); setToken(''); }}>Sign out</button>
      </div>
      {error && <div className="form-alert form-error">{error}</div>}
      <div className="admin-tabs">
        <button className={tab === 'requests' ? 'active' : ''} onClick={() => setTab('requests')}>Project enquiries ({quotes.length})</button>
        <button className={tab === 'content' ? 'active' : ''} onClick={() => setTab('content')}>Content library</button>
        <button className={tab === 'pricing' ? 'active' : ''} onClick={() => setTab('pricing')}>Estimator pricing</button>
        <button className={tab === 'business' ? 'active' : ''} onClick={() => setTab('business')}>Business details</button>
      </div>

      {tab === 'requests' && <div className="admin-requests">
        {quotes.length ? quotes.map((quote) => (
          <article key={quote._id} className="admin-quote">
            <div className="admin-quote-header">
              <div><span className={`status-pill status-${quote.status}`}>{quote.status}</span><h3>{quote.name}</h3></div>
              <span>{new Date(quote.createdAt).toLocaleDateString()}</span>
            </div>
            <p>{quote.email} · {quote.phone} · {quote.location}</p>
            <p><strong>{quote.propertyType}</strong> {quote.size ? `· ${quote.size} sq. ft.` : ''} {quote.services ? `· ${quote.services}` : ''}</p>
            <p>{quote.description}</p>
            {quote.referenceImageUrl && <a href={quote.referenceImageUrl} target="_blank" rel="noreferrer">View reference image</a>}
            <label>Update status<select value={quote.status} onChange={(e) => updateQuote(quote._id, e.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="in-progress">In progress</option><option value="closed">Closed</option></select></label>
          </article>
        )) : <p className="empty-note">No project enquiries have been received yet.</p>}
      </div>}

      {tab === 'pricing' && <form className="pricing-form" onSubmit={savePricing}>
        <h2>Indicative pricing rates</h2>
        <p>Configure a per-square-foot range. These values power the public estimator and are not final customer quotations.</p>
        <label>Minimum rate (₹ / sq. ft.)<input type="number" min="1" required value={pricing.minRate} onChange={(e) => setPricing({ ...pricing, minRate: Number(e.target.value) })} /></label>
        <label>Maximum rate (₹ / sq. ft.)<input type="number" min="1" required value={pricing.maxRate} onChange={(e) => setPricing({ ...pricing, maxRate: Number(e.target.value) })} /></label>
        {pricingMsg && <p role="status">{pricingMsg}</p>}
        <button className="button button-dark">Save pricing <Check size={15} /></button>
      </form>}

      {tab === 'business' && <form className="pricing-form business-settings-form" onSubmit={saveBusinessSettings}>
        <h2>Verified business information</h2>
        <p>Only enter contact information, service location, and social links that Krishnahub Interior has confirmed. Empty fields stay hidden on the public site.</p>
        <label>Contact email<input type="email" maxLength="254" value={businessSettings.email} onChange={(e) => setBusinessSettings({ ...businessSettings, email: e.target.value })} /></label>
        <label>Contact phone<input type="tel" maxLength="40" value={businessSettings.phone} onChange={(e) => setBusinessSettings({ ...businessSettings, phone: e.target.value })} /></label>
        <label>WhatsApp number with country code<input type="tel" maxLength="20" placeholder="+91..." value={businessSettings.whatsapp} onChange={(e) => setBusinessSettings({ ...businessSettings, whatsapp: e.target.value })} /></label>
        <label>Business address<input maxLength="300" value={businessSettings.address} onChange={(e) => setBusinessSettings({ ...businessSettings, address: e.target.value })} /></label>
        <label>City / locality<input maxLength="120" value={businessSettings.city} onChange={(e) => setBusinessSettings({ ...businessSettings, city: e.target.value })} /></label>
        <label>Google Maps embed URL<input type="url" maxLength="2000" placeholder="https://www.google.com/maps/embed?..." value={businessSettings.googleMapsEmbedUrl} onChange={(e) => setBusinessSettings({ ...businessSettings, googleMapsEmbedUrl: e.target.value })} /></label>
        <label>Instagram profile URL<input type="url" maxLength="2000" value={businessSettings.instagramUrl} onChange={(e) => setBusinessSettings({ ...businessSettings, instagramUrl: e.target.value })} /></label>
        <label>Facebook profile URL<input type="url" maxLength="2000" value={businessSettings.facebookUrl} onChange={(e) => setBusinessSettings({ ...businessSettings, facebookUrl: e.target.value })} /></label>
        <label>Announcement bar text<input maxLength="180" value={businessSettings.announcementText} onChange={(e) => setBusinessSettings({ ...businessSettings, announcementText: e.target.value })} /></label>
        {businessMessage && <p role="status">{businessMessage}</p>}
        <button className="button button-dark">Save business details <Check size={15} /></button>
      </form>}

      {tab === 'content' && <div className="content-manager">
        <div className="content-manager-toolbar">
          <label>Collection<select value={contentKind} onChange={(e) => { setContentKind(e.target.value); setEditingId(''); setDraft(emptyDraft); }}>
            <option value="projects">Portfolio projects</option><option value="services">Services</option><option value="testimonials">Testimonials</option><option value="posts">Journal posts</option><option value="videos">Walkthrough videos</option>
          </select></label>
          <span>Published items appear on the public website. Add genuine media and verified details only.</span>
        </div>
        <div className="content-manager-grid">
          <form id="content-editor" className="pricing-form" onSubmit={saveContent}>
            <h2>{editingId ? 'Edit content' : 'Add content'}</h2>
            <label>{contentKind === 'testimonials' ? 'Customer name' : 'Title'}<input required maxLength="180" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
            <label>URL slug<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength="180" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} /></label>
            <label>Category<input maxLength="100" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /></label>
            <label>Image URL<input type="text" maxLength="2000" value={draft.imageUrl} onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })} /></label>
            <label>Or upload a project image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadContentImage} /><small className="upload-hint">JPG, PNG, or WebP · Max 5 MB</small></label>
            {contentKind === 'videos' && <label>YouTube or local video URL<input type="text" maxLength="2000" placeholder="https://youtu.be/... or /videos/walkthrough.mp4" value={draft.videoUrl} onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value })} /></label>}
            {contentKind === 'projects' && <>
              <label>Project location (verified only)<input maxLength="160" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} /></label>
              <label>Property type<input maxLength="100" value={draft.propertyType} onChange={(e) => setDraft({ ...draft, propertyType: e.target.value })} /></label>
              <label>Design style<input maxLength="100" value={draft.designStyle} onChange={(e) => setDraft({ ...draft, designStyle: e.target.value })} /></label>
              <label>Project scope<input maxLength="500" value={draft.scope} onChange={(e) => setDraft({ ...draft, scope: e.target.value })} /></label>
              <label className="publish-checkbox"><input type="checkbox" checked={draft.isDemo} onChange={(e) => setDraft({ ...draft, isDemo: e.target.checked })} /> Illustrative demo content</label>
            </>}
            <label>{contentKind === 'testimonials' ? 'Review text' : 'Description'}<textarea rows="5" maxLength="10000" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
            <label className="publish-checkbox"><input type="checkbox" checked={draft.published} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} /> Published</label>
            {contentMessage && <p role="status">{contentMessage}</p>}
            <div className="content-editor-actions">
              <button className="button button-dark">{editingId ? 'Save changes' : 'Add content'} <Check size={15} /></button>
              {editingId && <button className="button button-outline-dark" type="button" onClick={() => { setEditingId(''); setDraft(emptyDraft); }}>Cancel</button>}
            </div>
          </form>
          <div className="content-items">
            {contentItems.length ? contentItems.map((item) => (
              <article className="content-item" key={item._id}>
                <div><span className={`status-pill ${item.published ? 'status-closed' : 'status-new'}`}>{item.published ? 'Published' : 'Draft'}</span><h3>{item.title}</h3><span className="content-item-slug">/{item.slug}</span></div>
                <p>{item.description}</p>
                <div className="content-editor-actions">
                  <button className="button button-outline-dark" type="button" onClick={() => editContent(item)}>Edit</button>
                  <button className="button button-outline-dark" type="button" onClick={() => deleteContent(item._id)}>Delete</button>
                </div>
              </article>
            )) : <p className="empty-note">No content in this collection yet.</p>}
          </div>
        </div>
      </div>}
    </section>
  );
}

function NotFoundInline() {
  return <div className="not-found"><Eyebrow>Not found</Eyebrow><h1>This page is taking<br /><em>a different route.</em></h1><p>Let’s get you back to spaces that inspire.</p><Link className="button button-dark" to="/">Return home <ArrowRight size={15} /></Link></div>;
}
