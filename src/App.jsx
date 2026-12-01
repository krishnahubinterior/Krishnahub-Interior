import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header, Footer, ConsultationCTA, WhatsAppButton } from './components/SiteLayout.jsx';
import { AdminPage, AboutPage, ArticlePage, HomeDetailPage, HomesPage, JournalPage, PortfolioPage, ProjectDetailPage, QuotePage, ServiceDetailPage, ServicesPage } from './pages/ContentPages.jsx';
import { Home } from './pages/Home.jsx';
import { useBusinessSettings } from './hooks/useBusinessSettings.js';

function PageMetadata() {
  const { pathname } = useLocation();
  const business = useBusinessSettings();
  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean);
    const label = segments.length ? segments[segments.length - 1].replaceAll('-', ' ') : 'Spaces That Feel Like You';
    const pageTitle = pathname === '/' ? 'Spaces That Feel Like You' : `${label.charAt(0).toUpperCase()}${label.slice(1)}`;
    const descriptions = {
      '/': 'Thoughtfully designed interiors that bring beauty, comfort, and functionality into everyday living. Explore the work of Krishnahub Interior.',
      '/about': 'Discover the design philosophy and thoughtful approach of Krishnahub Interior.',
      '/services': 'Explore personalized residential and commercial interior design services from Krishnahub Interior.',
      '/portfolio': 'Explore illustrative interior design concepts and ideas for your own space.',
      '/journal': 'Ideas, inspiration, and considered advice for thoughtfully designed interiors.',
      '/quote': 'Tell Krishnahub Interior about your space and request a project consultation.',
    };
    const description = descriptions[pathname] || `${pageTitle} — thoughtful interior design by Krishnahub Interior.`;
    document.title = `${pageTitle} | Krishnahub Interior`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;
    for (const [property, content] of [['og:title', document.title], ['og:description', description], ['og:url', `${window.location.origin}${pathname}`]]) {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${pathname}`;
    let schema = document.querySelector('script[data-business-schema]');
    if (!schema) {
      schema = document.createElement('script');
      schema.type = 'application/ld+json';
      schema.dataset.businessSchema = 'true';
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'InteriorDesigner',
      name: 'Krishnahub Interior',
      url: window.location.origin,
      description: descriptions['/'],
      ...(business.email ? { email: business.email } : {}),
      ...(business.phone ? { telephone: business.phone } : {}),
      ...(business.address || business.city ? {
        address: {
          '@type': 'PostalAddress',
          ...(business.address ? { streetAddress: business.address } : {}),
          ...(business.city ? { addressLocality: business.city } : {}),
        },
      } : {}),
    });
  }, [pathname, business]);
  return null;
}

function SiteFrame() {
  return <><Header /><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/services/:slug" element={<ServiceDetailPage />} />
    <Route path="/homes" element={<HomesPage />} />
    <Route path="/homes/:type" element={<HomeDetailPage />} />
    <Route path="/portfolio" element={<PortfolioPage />} />
    <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
    <Route path="/journal" element={<JournalPage />} />
    <Route path="/journal/:slug" element={<ArticlePage />} />
    <Route path="/contact" element={<QuotePage />} />
    <Route path="/quote" element={<QuotePage />} />
    <Route path="/admin" element={<AdminPage />} />
    <Route path="*" element={<div className="not-found"><h1>Page not found.</h1><a href="/">Return home</a></div>} />
  </Routes></main><ConsultationCTA /><Footer /><WhatsAppButton /><a className="back-top" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Back to top">↑</a></>;
}

export default function App() {
  return <><PageMetadata /><SiteFrame /></>;
}
