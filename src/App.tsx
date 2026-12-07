import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { MediaProvider } from './contexts/MediaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { CursorLightEffect } from './components/CursorLightEffect';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { JsonLdSchema } from './components/JsonLdSchema';
import { MessageCircle } from 'lucide-react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { FixedBackgroundVideo } from './components/FixedBackgroundVideo';
import { PageTransitionLoader } from './components/PageTransitionLoader';
import { Analytics } from '@vercel/analytics/react';

// Eager HomePage for instant initial paint; lazy-load all secondary routes and modals
import { HomePage } from './pages/HomePage';

const ConsultationModal = lazy(() =>
  import('./components/ConsultationModal').then((m) => ({ default: m.ConsultationModal }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage }))
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const SitemapPage = lazy(() =>
  import('./pages/SitemapPage').then((m) => ({ default: m.SitemapPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const BlogDetailPage = lazy(() =>
  import('./pages/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage }))
);
const WebDevelopmentPage = lazy(() =>
  import('./pages/WebDevelopmentPage').then((m) => ({ default: m.WebDevelopmentPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/legal/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/legal/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/legal/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage }))
);

// Distinct SEO Metadata Definitions for Each Route
interface RouteSEO {
  title: string;
  description: string;
  image?: string;
}

const ROUTE_METADATA: Record<string, RouteSEO> = {
  '/': {
    title: 'Digital Marketing & Web Development Agency | LogicSphere Solutions',
    description: 'LogicSphere Solutions helps businesses grow with digital marketing, Google Ads, Meta Ads, SEO, lead generation, and professional web development services.',
  },
  '/services': {
    title: 'Digital Marketing & Web Development Services | LogicSphere Solutions',
    description: 'Explore comprehensive growth services: Google Ads management, Meta Ads campaigns, custom full-stack web engineering, SEO optimization, and analytics auditing.',
  },
  '/about': {
    title: 'About Us & Executive Leadership | Shantono Mitra — LogicSphere Solutions',
    description: 'Discover the story behind LogicSphere Solutions, founded by Shantono Mitra. Learn about our ROI-first execution protocol, values, and client acquisition philosophy.',
  },
  '/case-studies': {
    title: 'Growth Blueprints & Implementation Architectures | LogicSphere Solutions',
    description: 'Examine structured client acquisition blueprints, tracking architectures, conversion funnels, and custom ERP/POS software engineering frameworks.',
  },
  '/industries': {
    title: 'Tailored Industry Growth Solutions | LogicSphere Solutions',
    description: 'Specialized performance marketing and technology implementations for Healthcare, Real Estate, E-Commerce, B2B SaaS, and Professional Services.',
  },
  '/process': {
    title: 'Our 5-Stage Growth Methodology (Think to Grow) | LogicSphere Solutions',
    description: 'Learn how our systematic 5-stage framework—Think, Strategize, Execute, Optimize, and Grow—transforms ad spend into compounding enterprise revenue.',
  },
  '/contact': {
    title: 'Contact LogicSphere Solutions | Request a Free Strategic Audit',
    description: 'Connect with our digital marketing and engineering strategists. Schedule a 1-on-1 discovery call or request a comprehensive ad account audit.',
  },
  '/blog': {
    title: 'Growth Insights, Media Buying & Strategy Blog | LogicSphere Solutions',
    description: 'Explore 13 actionable long-form guides, Google Ads & Meta CAPI playbooks, conversion web engineering techniques, and ERP/POS architectures from Shantono Mitra.',
  },
  '/resources': {
    title: 'Marketing Economics Toolkit, Calculator & Playbooks | LogicSphere Solutions',
    description: 'Model Break-Even CPA and ROAS with our interactive unit economics calculator, explore structured study tracks, and review core technical definitions.',
  },
  '/services/digital-marketing': {
    title: 'Full-Funnel Digital Marketing Services | LogicSphere Solutions',
    description: 'Synchronized digital marketing combining paid search, performance social ads, conversion landing pages, and lead qualification funnels.',
  },
  '/services/google-ads': {
    title: 'Google Ads & Search Acquisition Management | LogicSphere Solutions',
    description: 'Capture active buyers with high-intent Google Search and Performance Max campaigns with negative keyword sculpting and server-side tracking.',
  },
  '/services/meta-ads': {
    title: 'Meta Ads (Facebook & Instagram) Management | LogicSphere Solutions',
    description: 'Scalable paid social advertising using custom lookalikes, hook-driven video creative frameworks, and server-side Meta Conversions API.',
  },
  '/services/lead-generation': {
    title: 'High-Converting Lead Generation Systems | LogicSphere Solutions',
    description: 'Automated client acquisition funnels that capture high-intent buyers, filter unqualified inquiries, and route booked calls to your team.',
  },
  '/services/social-media': {
    title: 'Strategic Social Media & Content Growth | LogicSphere Solutions',
    description: 'Build long-term brand authority and community trust with structured content pillars, founder thought leadership, and custom visual assets.',
  },
  '/services/seo': {
    title: 'Technical SEO & Search Engine Optimization | LogicSphere Solutions',
    description: 'Technical cleanliness, Schema.org JSON-LD structured data, on-page semantic architecture, and Google Business Profile local dominance.',
  },
  '/services/web-development': {
    title: 'Website Development Company | LogicSphere Solutions',
    description: 'LogicSphere Solutions is a trusted website development company offering custom, small business, and e-commerce website development services for USA, UK & Canada.',
    image: 'https://www.logicspheresolutions.online/images/services/custom-website-development-agency.webp',
  },
  '/services/software-development': {
    title: 'Custom Software Development, POS & ERP Systems | LogicSphere Solutions',
    description: 'Custom Business Management, Inventory & Stock, POS & Billing, Accounting Systems, ERP, CRM, and School/Hospital Management Software engineered by LogicSphere Solutions.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy & Google AdSense Disclosures | LogicSphere Solutions',
    description: 'Detailed privacy disclosures covering Google AdSense advertising cookies, Google Analytics 4, data collection practices, and GDPR/CCPA rights.',
  },
  '/terms-of-service': {
    title: 'Terms and Conditions | LogicSphere Solutions',
    description: 'Terms of service governing client engagements, digital marketing deliverables, intellectual property, and account ownership.',
  },
  '/terms': {
    title: 'Terms and Conditions | LogicSphere Solutions',
    description: 'Terms of service governing client engagements, digital marketing deliverables, intellectual property, and account ownership.',
  },
  '/disclaimer': {
    title: 'Website & Marketing Performance Disclaimer | LogicSphere Solutions',
    description: 'Transparency and regulatory disclosures regarding advertising performance, business projections, informational content, and Google AdSense.',
  },
  '/sitemap': {
    title: 'Visual HTML Sitemap & SEO Index | LogicSphere Solutions',
    description: 'Explore the complete sitemap directory for LogicSphere Solutions. Direct access to all services, case studies, industries, sitemap.xml, and crawler directives.',
  },
  '/admin': {
    title: 'Admin Leads & Inquiries Database | LogicSphere Solutions',
    description: 'Administrative portal for viewing, filtering, and managing incoming client inquiries and consultation bookings.',
  },
  '/dashboard': {
    title: 'Leads & Inquiries Dashboard | LogicSphere Solutions',
    description: 'Administrative portal for viewing, filtering, and managing incoming client inquiries and consultation bookings.',
  },
};

const DEFAULT_METADATA: RouteSEO = {
  title: 'LogicSphere Solutions — Digital Marketing & Technology Agency',
  description: 'Data-driven digital marketing, Google Ads, Meta Ads, conversion web engineering, and custom ERP/POS software solutions.',
};

const SITE_ORIGIN = 'https://www.logicspheresolutions.online';

// Component to dynamically update document title and meta tags on every route change
function RouteSEOManager() {
  const location = useLocation();

  useEffect(() => {
    let isCancelled = false;

    const normalizedPath =
      location.pathname.endsWith('/') && location.pathname.length > 1
        ? location.pathname.slice(0, -1)
        : location.pathname;

    const applyMeta = (resolvedMeta: RouteSEO) => {
      if (isCancelled) return;
      document.title = resolvedMeta.title;

      const updateOrCreateMetaTag = (
        attributeKey: 'name' | 'property',
        attributeValue: string,
        content: string
      ) => {
        let element = document.querySelector(
          `meta[${attributeKey}="${attributeValue}"]`
        ) as HTMLMetaElement | null;

        if (!element) {
          element = document.createElement('meta');
          element.setAttribute(attributeKey, attributeValue);
          document.head.appendChild(element);
        }
        element.setAttribute('content', content);
      };

      const updateOrCreateLinkTag = (rel: string, href: string) => {
        let element = document.querySelector(
          `link[rel="${rel}"]`
        ) as HTMLLinkElement | null;

        if (!element) {
          element = document.createElement('link');
          element.setAttribute('rel', rel);
          document.head.appendChild(element);
        }
        element.setAttribute('href', href);
      };

      let canonicalPath = normalizedPath === '/' ? '/' : normalizedPath;
      if (normalizedPath === '/terms') {
        canonicalPath = '/terms-of-service';
      } else if (normalizedPath.startsWith('/resources/')) {
        canonicalPath = `/blog/${normalizedPath.split('/')[2] || ''}`;
      }

      const currentUrl = `${SITE_ORIGIN}${canonicalPath}`;
      const isPrivateAdminRoute = normalizedPath === '/admin' || normalizedPath === '/dashboard';

      const ogImage = resolvedMeta.image || `${SITE_ORIGIN}/images/blog/paid-search.jpg`;

      updateOrCreateMetaTag('name', 'description', resolvedMeta.description);
      updateOrCreateMetaTag('name', 'robots', isPrivateAdminRoute ? 'noindex, nofollow' : 'index, follow');
      updateOrCreateMetaTag('property', 'og:title', resolvedMeta.title);
      updateOrCreateMetaTag('property', 'og:description', resolvedMeta.description);
      updateOrCreateMetaTag('property', 'og:url', currentUrl);
      updateOrCreateMetaTag('property', 'og:type', 'website');
      updateOrCreateMetaTag('property', 'og:site_name', 'LogicSphere Solutions');
      updateOrCreateMetaTag('property', 'og:image', ogImage);
      updateOrCreateMetaTag('name', 'twitter:card', 'summary_large_image');
      updateOrCreateMetaTag('name', 'twitter:title', resolvedMeta.title);
      updateOrCreateMetaTag('name', 'twitter:description', resolvedMeta.description);
      updateOrCreateMetaTag('name', 'twitter:image', ogImage);
      updateOrCreateLinkTag('canonical', currentUrl);

      if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
        (window as any).gtag('config', 'G-ZGBB4LVD4J', {
          page_path: location.pathname + location.search,
          page_title: resolvedMeta.title,
        });
      }
    };

    const directMeta = ROUTE_METADATA[normalizedPath];
    if (directMeta) {
      applyMeta(directMeta);
    } else if (normalizedPath.startsWith('/blog/') || normalizedPath.startsWith('/resources/')) {
      const slug = normalizedPath.split('/')[2];
      import('./data/blogArticlesData')
        .then(({ COMPREHENSIVE_BLOG_ARTICLES }) => {
          const matchedArticle = COMPREHENSIVE_BLOG_ARTICLES.find((a) => a.slug === slug);
          if (matchedArticle) {
            applyMeta({
              title: `${matchedArticle.title} | LogicSphere Solutions Resources`,
              description: matchedArticle.metaDescription || matchedArticle.excerpt,
            });
          } else {
            // Dynamic Firestore article: set canonical/url immediately without clobbering BlogDetailPage's title/description
            if (isCancelled) return;
            const canonicalUrl = `${SITE_ORIGIN}/blog/${slug || ''}`;
            let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
            if (!canonicalEl) {
              canonicalEl = document.createElement('link');
              canonicalEl.setAttribute('rel', 'canonical');
              document.head.appendChild(canonicalEl);
            }
            canonicalEl.setAttribute('href', canonicalUrl);
          }
        })
        .catch(() => applyMeta(DEFAULT_METADATA));
    } else {
      applyMeta(DEFAULT_METADATA);
    }

    return () => {
      isCancelled = true;
    };
  }, [location.pathname, location.search]);

  return null;
}

function AppLayout() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const location = useLocation();
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  // Global Keyboard Shortcut: Cmd+K / Ctrl+K opens the global search palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 relative overflow-x-clip ${
        isDark
          ? 'bg-[#061426] text-slate-100 selection:bg-[#38A8FF]/20 selection:text-white'
          : 'bg-[#F8FAFC] text-slate-900 selection:bg-[#0070F3]/20 selection:text-slate-900'
      }`}
    >
      {/* Route-Specific SEO Metadata & Structured Data Managers */}
      <RouteSEOManager />
      <JsonLdSchema />

      {/* Slim Fixed Scroll Progress Bar at very top of screen */}
      <ScrollProgressBar />

      <ScrollToTop />

      {/* Custom Interactive Framer-Motion Cursor Light Follow Effect */}
      <CursorLightEffect />

      {/* Fixed Fullscreen Background Video & Neural Plexus (Persists across ALL routes) */}
      <FixedBackgroundVideo />

      {/* High-Tech Animated Page Transition Loader ("Load niye then page open hok") */}
      <PageTransitionLoader />

      {/* Navigation Header */}
      <Navbar
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
      />

      {/* Main Multi-Page Routed Content */}
      <main className="flex-grow relative overflow-x-clip flex flex-col">
        <div className="flex-grow flex flex-col w-full">
          <Suspense fallback={<div className="min-h-[70vh]" aria-hidden="true" />}>
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <HomePage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/services"
                element={
                  <ServicesPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/case-studies"
                element={
                  <CaseStudiesPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/industries"
                element={
                  <IndustriesPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/process"
                element={
                  <ProcessPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/contact"
                element={
                  <ContactPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/blog"
                element={
                  <BlogPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/blog/:slug"
                element={
                  <BlogDetailPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/resources"
                element={
                  <ResourcesPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/resources/:slug"
                element={
                  <BlogDetailPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/services/web-development"
                element={
                  <WebDevelopmentPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route
                path="/services/:serviceId"
                element={
                  <ServiceDetailPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-service" element={<TermsPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route
                path="/sitemap"
                element={
                  <SitemapPage
                    onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  />
                }
              />
              <Route path="/seo-tools" element={<Navigate to="/services/seo" replace />} />
              <Route path="/seo-tools/*" element={<Navigate to="/services/seo" replace />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/dashboard" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
      </main>

      {/* Professional Footer */}
      <Footer onOpenSearch={() => setIsSearchModalOpen(true)} />

      {/* Lazy-mounted Global Search & Consultation Modals */}
      {isSearchModalOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            isOpen={isSearchModalOpen}
            onClose={() => setIsSearchModalOpen(false)}
            onOpenConsultation={() => {
              setIsSearchModalOpen(false);
              setIsConsultationModalOpen(true);
            }}
          />
        </Suspense>
      )}

      {isConsultationModalOpen && (
        <Suspense fallback={null}>
          <ConsultationModal
            isOpen={isConsultationModalOpen}
            onClose={() => setIsConsultationModalOpen(false)}
            onSuccessSubmit={() => {}}
          />
        </Suspense>
      )}

      {/* Floating WhatsApp Action Button */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20have%20an%20inquiry%20regarding%20digital%20marketing%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold w-13 h-13 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full shadow-[0_6px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.6)] transition-all duration-300 transform hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#25D366]/60 border border-emerald-300/30"
        aria-label="Chat on WhatsApp with LogicSphere Solutions"
      >
        <MessageCircle className="w-5 h-5 sm:w-5 sm:h-5 fill-white text-[#25D366] shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold tracking-wide whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* Vercel Web Analytics (Active only on Vercel/production hosts to avoid local preview 404 console errors) */}
      {typeof window !== 'undefined' &&
        (window.location.hostname.endsWith('logicspheresolutions.online') ||
          window.location.hostname.endsWith('.vercel.app')) && <Analytics />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <MediaProvider>
            <BrowserRouter>
              <AppLayout />
            </BrowserRouter>
          </MediaProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
