import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowRight,
  Code2,
  Building2,
  Smartphone,
  ShoppingBag,
  Target,
  Gauge,
  Wrench,
  ShieldCheck,
  Layers,
  ChevronDown,
  MessageCircle,
  Mail,
  Phone,
  BookOpen,
  Globe,
  CheckCircle2,
} from 'lucide-react';

import { WEB_DEVELOPMENT_FAQS } from '../data/webDevelopmentFaqs';

interface WebDevelopmentPageProps {
  onOpenConsultation: () => void;
}

export { WEB_DEVELOPMENT_FAQS };

const SERVICE_CAPABILITIES = [
  {
    title: 'Business Website Development',
    description:
      'Structured corporate and service-business websites designed to clearly communicate your value proposition, showcase capabilities, and convert visitors into qualified inquiries.',
    icon: Building2,
  },
  {
    title: 'Custom Website Development',
    description:
      'Tailor-made web applications and frontends built with React, TypeScript, and Tailwind CSS—free from heavy third-party theme bloat and rigid page-builder constraints.',
    icon: Code2,
  },
  {
    title: 'Responsive Website Design',
    description:
      'Mobile-first layouts tested across smartphones, tablets, and desktop monitors so prospects enjoy readable typography and effortless navigation on every screen size.',
    icon: Smartphone,
  },
  {
    title: 'E-commerce Website Development',
    description:
      'Clean product architecture, intuitive browsing, mobile-friendly checkout UX, and conversion tracking built to help online stores turn shoppers into customers.',
    icon: ShoppingBag,
  },
  {
    title: 'Landing Page Development',
    description:
      'Focused campaign landing pages aligned with Google Ads and Meta Ads messaging, complete with multi-step lead qualification forms and instant inquiry routing.',
    icon: Target,
  },
  {
    title: 'Website Speed Optimization',
    description:
      'Practical frontend optimization including modern WebP imagery, code splitting, lazy loading for below-the-fold media, and clean layout sizing to minimize visual shifting.',
    icon: Gauge,
  },
  {
    title: 'Website Maintenance and Support',
    description:
      'Ongoing content updates, security checks, dependency maintenance, and performance monitoring so your business website stays dependable as your company grows.',
    icon: Wrench,
  },
];

const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Scope Alignment',
    description:
      'Review your business goals, target buyers in the USA, UK, Canada, and all over the world, competitor positioning, and required pages.',
  },
  {
    step: '02',
    title: 'Sitemap, UX & Content Structure',
    description:
      'Organize clear navigation, semantic H1–H3 page hierarchy, and conversion-focused calls to action before coding begins.',
  },
  {
    step: '03',
    title: 'Custom Website Development',
    description:
      'Build modular, accessible components using React, TypeScript, and Tailwind CSS with responsive styling and clean form validation.',
  },
  {
    step: '04',
    title: 'Technical SEO & Speed Tuning',
    description:
      'Configure canonical URLs, JSON-LD structured data, Open Graph metadata, descriptive image alt text, WebP compression, and lazy loading.',
  },
  {
    step: '05',
    title: 'Launch, Analytics & Support',
    description:
      'Deploy to production hosting, verify GA4/GTM tracking and inquiry forms end-to-end, and provide ongoing maintenance support.',
  },
];

const RELATED_ARTICLES = [
  {
    title: 'Common Website Design Mistakes That Reduce Conversions',
    slug: 'common-website-design-mistakes-that-reduce-conversions',
    summary: 'Identify layout clutter, mobile friction, and unclear calls to action that hold back website inquiries.',
  },
  {
    title: 'How to Improve Website Speed and Mobile User Experience',
    slug: 'how-to-improve-website-speed-and-mobile-user-experience',
    summary: 'Practical ways to optimize image delivery, reduce script overhead, and stabilize mobile layouts.',
  },
  {
    title: "A Beginner's Guide to Landing Pages and Lead Generation",
    slug: 'beginners-guide-to-landing-pages-and-lead-generation',
    summary: 'Learn how dedicated landing pages improve lead relevance compared to sending paid clicks to generic pages.',
  },
  {
    title: 'E-Commerce Checkout Optimization & Unit Economics Guide',
    slug: 'ecommerce-checkout-cro-and-unit-economics-guide',
    summary: 'Reduce mobile checkout drop-offs and connect store usability to sustainable customer acquisition metrics.',
  },
];

export const WebDevelopmentPage: React.FC<WebDevelopmentPageProps> = ({ onOpenConsultation }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="pt-20 pb-20 bg-[#F8FAFC] dark:bg-[#061426] text-slate-900 dark:text-slate-100">
      {/* 1. Hero Section */}
      <section
        aria-labelledby="web-dev-hero-heading"
        className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-14 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-[#38A8FF] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <Link to="/services" className="hover:text-[#38A8FF] transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#38A8FF] font-semibold">Website Development</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#38A8FF] mb-3 tracking-wide">
                LogicSphere Solutions <span aria-hidden="true">·</span> Serving USA, UK, Canada &amp; Worldwide
              </p>

              <h1
                id="web-dev-hero-heading"
                className="font-extrabold text-white tracking-tight leading-[1.12] mb-5"
                style={{
                  fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(2.1rem, 4vw, 3.3rem)',
                  textWrap: 'balance',
                }}
              >
                Website Development Company for High-Converting Business Websites
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-7 max-w-2xl">
                LogicSphere Solutions builds fast, mobile-responsive, and SEO-ready websites for
                small businesses, startups, and e-commerce brands across the United States, United
                Kingdom, Canada, and all over the world. From custom website development to focused
                landing pages, we design web experiences engineered to turn visitors into real
                business inquiries.
              </p>

              {/* Primary & Secondary Conversion CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
                <button
                  id="webdev-request-quote-btn"
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#197FE6] text-white font-bold text-sm sm:text-base transition-colors shadow-lg shadow-[#0066CC]/30 cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base transition-colors border border-white/20 whitespace-nowrap"
                >
                  <span>Contact Us</span>
                </Link>

                <a
                  href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20request%20a%20quote%20for%20website%20development."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-semibold text-sm transition-colors border border-emerald-400/30 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 pt-4 border-t border-white/15">
                <span>100% Client Code &amp; Domain Ownership</span>
                <span aria-hidden="true">·</span>
                <span>Custom React, TypeScript &amp; Tailwind CSS</span>
                <span aria-hidden="true">·</span>
                <span>Built for Technical SEO &amp; Lead Capture</span>
              </div>
            </div>

            {/* Hero Image (Eager load for LCP, explicit dimensions for zero CLS) */}
            <div className="lg:col-span-5">
              <figure className="rounded-2xl overflow-hidden border border-white/15 bg-[#0A1F3D] shadow-2xl">
                <img
                  src="/images/services/custom-website-development-agency.webp"
                  alt="Custom website development company engineering responsive React and TypeScript business websites"
                  width={960}
                  height={540}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[16/9] object-cover block"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-300 border-t border-white/10">
                  Conversion-focused business website design and custom frontend architecture.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Website Development Services */}
      <section
        id="website-development-services"
        aria-labelledby="services-overview-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
            Capabilities &amp; Scope
          </p>
          <h2
            id="services-overview-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
          >
            Website Development Services
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Whether you are launching a new venture or replacing an outdated site that fails to
            convert visitors, our website development services align technical structure, visual
            clarity, and lead capture around measurable business objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border border-[#0066CC]/20 dark:border-[#38A8FF]/30 flex items-center justify-center text-[#0066CC] dark:text-[#38A8FF] mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Custom Website Development */}
      <section
        id="custom-website-development"
        aria-labelledby="custom-dev-heading"
        className="py-16 sm:py-20 bg-white dark:bg-[#0A1F3D]/40 border-y border-slate-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                Clean Engineering Without Bloat
              </p>
              <h2
                id="custom-dev-heading"
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
              >
                Custom Website Development
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Generic page-builder templates often pack dozens of unused scripts, conflicting
                plugins, and rigid layouts that slow down mobile browsing and frustrate prospective
                clients. As a dedicated website development company, we write clean, modular code
                using React, TypeScript, and Tailwind CSS tailored to your exact buyer journey.
              </p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Every custom website includes semantic HTML5 landmarks, logical internal linking,
                and clean analytics hooks so your site works seamlessly alongside our{' '}
                <Link
                  to="/services/seo"
                  className="font-semibold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                >
                  technical SEO services
                </Link>{' '}
                and{' '}
                <Link
                  to="/services/digital-marketing"
                  className="font-semibold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                >
                  full-funnel digital marketing services
                </Link>
                .
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Modular component architecture built for readability, accessibility, and future updates.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>GA4, Google Tag Manager, and WhatsApp or CRM webhook instrumentation built in.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pre-rendered crawlable metadata and Schema.org JSON-LD alignment.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-[#061426] shadow-md">
                <img
                  src="/images/services/website-speed-technical-seo-optimization.webp"
                  alt="Custom website development architecture focused on technical SEO and Core Web Vitals optimization"
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[16/9] object-cover block"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10">
                  Semantic code, structured metadata, and WebP asset optimization built from the ground up.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Small Business Website Development & 5. E-commerce Website Development */}
      <section
        aria-label="Small business and e-commerce solutions"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Small Business Website Development */}
          <article
            id="small-business-website-development"
            className="p-8 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                Startups &amp; Service Businesses
              </p>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                Small Business Website Development
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                When prospective customers in the USA, UK, Canada, or anywhere around the world
                evaluate a local business or emerging startup, your website is often the first proof
                of credibility. Our small business website development approach prioritizes clear
                service explanations, scannable layouts, visible contact information, and
                straightforward consultation forms.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Whether you run a clinic, real estate brokerage, B2B consultancy, or trade service,
                we structure service pages and conversion landing pages so paid search and organic
                visitors understand why they should contact you within seconds.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline cursor-pointer"
              >
                <span>Request Small Business Website Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/industries"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline"
              >
                See Industries We Serve
              </Link>
            </div>
          </article>

          {/* E-commerce Website Development */}
          <article
            id="ecommerce-website-development"
            className="rounded-2xl overflow-hidden bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-[#061426] overflow-hidden">
                <img
                  src="/images/services/ecommerce-small-business-website-design.webp"
                  alt="E-commerce and small business website development built for mobile shopping and inventory integration"
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="p-8">
                <p className="text-xs font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Online Stores &amp; Catalogs
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  E-commerce Website Development
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Online shoppers abandon stores with sluggish product pages, confusing mobile menus,
                  and clunky checkout forms. Our e-commerce website development focuses on fast
                  product discovery, clear shipping and trust signals, streamlined mobile checkout UX,
                  and accurate purchase event tracking.
                </p>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  For businesses requiring deeper operational workflows, we also connect custom{' '}
                  <Link
                    to="/services/software-development"
                    className="font-semibold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                  >
                    inventory, POS, and ERP software
                  </Link>{' '}
                  alongside your digital storefront.
                </p>
              </div>
            </div>
            <div className="px-8 pb-8 pt-4 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline cursor-pointer"
              >
                <span>Discuss Your E-commerce Build</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Website Development Process */}
      <section
        id="website-development-process"
        aria-labelledby="dev-process-heading"
        className="py-16 sm:py-20 bg-white dark:bg-[#0A1F3D]/40 border-y border-slate-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
              Transparent Delivery Workflow
            </p>
            <h2
              id="dev-process-heading"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
            >
              Website Development Process
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              A predictable five-step workflow that takes your project from initial planning to
              verified production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {DEVELOPMENT_PROCESS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#061426]/80 border border-slate-200 dark:border-white/15"
              >
                <span className="text-xs font-bold font-mono text-[#0066CC] dark:text-[#38A8FF] block mb-2 tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose LogicSphere Solutions? */}
      <section
        id="why-choose-logicsphere"
        aria-labelledby="why-choose-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
              Engineering &amp; Marketing Alignment
            </p>
            <h2
              id="why-choose-heading"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
            >
              Why Choose LogicSphere Solutions?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Led by Founder &amp; CEO Shantono Mitra, LogicSphere Solutions unites hands-on web
              engineering with practical customer acquisition experience. You work directly with
              the people building your site—never passed off to unvetted templates.
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-bold">
              <Link to="/" className="text-[#0066CC] dark:text-[#38A8FF] hover:underline">
                Return to Homepage
              </Link>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <Link to="/about" className="text-[#0066CC] dark:text-[#38A8FF] hover:underline">
                About LogicSphere Solutions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
              <ShieldCheck className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                100% Ownership &amp; Transparency
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                You keep administrative control over your domain name, hosting configuration,
                analytics properties, and custom website codebase.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
              <Globe className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Built for USA, UK, Canada &amp; Global Buyers
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Clear English copywriting, intuitive layouts, and fast global CDN delivery suited
                to international commercial audiences.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
              <Layers className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                SEO &amp; Paid Media Ready
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Clean heading hierarchy, Schema markup, and clear calls to action ensure your site
                supports both organic search and paid ad traffic.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
              <Wrench className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Direct Support &amp; Maintenance
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Reach us via email or WhatsApp whenever you need page additions, speed checks, or
                conversion refinements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Articles & Guides */}
      <section
        aria-labelledby="related-guides-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="p-8 rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF]" aria-hidden="true" />
              <h2
                id="related-guides-heading"
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
              >
                Recommended Web Design, Speed &amp; SEO Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-xs font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline whitespace-nowrap"
            >
              Browse All Articles
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RELATED_ARTICLES.map((art) => (
              <Link
                key={art.slug}
                to={`/blog/${art.slug}`}
                className="p-5 rounded-xl bg-slate-50 dark:bg-[#061426]/70 border border-slate-200 dark:border-white/10 hover:border-[#0066CC]/50 dark:hover:border-[#38A8FF]/50 transition-colors flex items-start justify-between gap-4 group"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-[#0066CC] dark:group-hover:text-[#38A8FF] transition-colors mb-1">
                    {art.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066CC] dark:group-hover:text-[#38A8FF] shrink-0 mt-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section
        id="faq"
        aria-labelledby="web-dev-faq-heading"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
            Frequently Asked Questions
          </p>
          <h2
            id="web-dev-faq-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Website Development FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {WEB_DEVELOPMENT_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            const panelId = `webdev-faq-panel-${idx}`;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38A8FF]"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 dark:text-slate-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0066CC] dark:text-[#38A8FF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-6 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/10"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Bottom Conversion CTA */}
      <section
        aria-labelledby="webdev-cta-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl p-8 sm:p-12 bg-[#071A2F] text-white text-center border border-white/15 shadow-xl">
          <p className="text-xs sm:text-sm font-semibold text-[#38A8FF] mb-2">
            Start Your Website Project
          </p>
          <h2
            id="webdev-cta-heading"
            className="text-2xl sm:text-4xl font-extrabold mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
          >
            Ready to Build a Fast, Conversion-Focused Business Website?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Request a custom project quote or schedule a free consultation with Shantono Mitra. We
            will review your current site, outline page structure, and recommend the right build
            scope for your goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#197FE6] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-colors border border-white/20 whitespace-nowrap"
            >
              <span>Contact Us</span>
            </Link>

            <a
              href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20website%20development%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-semibold text-sm transition-colors border border-emerald-400/30 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp (+880 1618-921651)</span>
            </a>
          </div>

          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <a href="mailto:Shantonu.mitra9@gmail.com" className="inline-flex items-center gap-2 hover:text-[#38A8FF]">
              <Mail className="w-4 h-4 text-[#38A8FF]" aria-hidden="true" />
              <span>Shantonu.mitra9@gmail.com</span>
            </a>
            <a href="tel:+8801618921651" className="inline-flex items-center gap-2 hover:text-[#38A8FF]">
              <Phone className="w-4 h-4 text-[#38A8FF]" aria-hidden="true" />
              <span>+880 1618-921651</span>
            </a>
            <span>Mon–Sat · 9:00 AM – 8:00 PM (GMT+6)</span>
          </div>
        </div>
      </section>
    </div>
  );
};
