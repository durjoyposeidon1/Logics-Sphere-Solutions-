import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { TrustSection } from '../components/TrustSection';
import type { BlogPost } from '../services/blogService';
import {
  ArrowRight,
  Search,
  Share2,
  Code2,
  TrendingUp,
  Target,
  MessagesSquare,
  Globe,
  Cpu,
  ShieldCheck,
  BarChart3,
  UserCheck,
  Layers,
  Building2,
  Stethoscope,
  ShoppingBag,
  Store,
  Briefcase,
  GraduationCap,
  ChevronDown,
  MessageCircle,
  Mail,
  Phone,
  Clock,
} from 'lucide-react';

interface HomePageProps {
  onOpenConsultation: () => void;
}

interface HomeServiceItem {
  num: string;
  title: string;
  category: string;
  slug: string;
  icon: React.ElementType;
  description: string;
  ctaLabel: string;
}

const HOME_SERVICES: HomeServiceItem[] = [
  {
    num: '01',
    title: 'Digital Marketing',
    category: 'Full-Funnel Strategy',
    slug: 'digital-marketing',
    icon: Globe,
    description:
      'Synchronized digital marketing systems uniting paid search, paid social, conversion landing pages, and lead tracking around measurable revenue.',
    ctaLabel: 'Explore Digital Marketing',
  },
  {
    num: '02',
    title: 'Google Ads Management',
    category: 'Paid Search Acquisition',
    slug: 'google-ads',
    icon: Search,
    description:
      'Capture high-intent buyers actively searching for your products and services with negative keyword filtering, STAG ad groups, and clean GA4 telemetry.',
    ctaLabel: 'Explore Google Ads',
  },
  {
    num: '03',
    title: 'Meta Ads Management',
    category: 'Paid Social Scaling',
    slug: 'meta-ads',
    icon: Share2,
    description:
      'Generate qualified demand across Facebook and Instagram using audience segmentation, creative testing, and server-side Meta Conversions API.',
    ctaLabel: 'Explore Meta Ads',
  },
  {
    num: '04',
    title: 'SEO Services',
    category: 'Organic Visibility',
    slug: 'seo',
    icon: TrendingUp,
    description:
      'Improve organic search rankings and technical health through site speed optimization, Schema.org structured data, and on-page keyword architecture.',
    ctaLabel: 'Explore SEO Services',
  },
  {
    num: '05',
    title: 'Lead Generation',
    category: 'Qualification Funnels',
    slug: 'lead-generation',
    icon: Target,
    description:
      'Convert digital traffic into qualified sales conversations using multi-step inquiry forms and automated WhatsApp or CRM routing.',
    ctaLabel: 'Explore Lead Generation',
  },
  {
    num: '06',
    title: 'Social Media Marketing',
    category: 'Brand Presence',
    slug: 'social-media',
    icon: MessagesSquare,
    description:
      'Build consistent brand authority across social channels with structured content calendars, clear positioning, and buyer-focused communication.',
    ctaLabel: 'Explore Social Media',
  },
  {
    num: '07',
    title: 'Website Development',
    category: 'Business Website Design',
    slug: 'web-development',
    icon: Code2,
    description:
      'Fast, mobile-responsive business websites and conversion-focused landing pages engineered with clean code and Core Web Vitals performance.',
    ctaLabel: 'Explore Web Development',
  },
  {
    num: '08',
    title: 'Custom Software Development',
    category: 'Enterprise Systems',
    slug: 'software-development',
    icon: Cpu,
    description:
      'Tailored Business Management, POS & Billing, Inventory & Stock, Accounting, CRM/ERP, HR, and School or Hospital software built for daily operations.',
    ctaLabel: 'Explore Software Engineering',
  },
];

const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Week 1',
    description:
      'Audit your current website, ad accounts, buyer personas, and competitor positioning in your target regions.',
  },
  {
    step: '02',
    title: 'Strategy',
    duration: 'Week 1–2',
    description:
      'Map target channels, negative keywords, landing page structure, and conversion tracking before launching.',
  },
  {
    step: '03',
    title: 'Launch',
    duration: 'Week 2–3',
    description:
      'Deploy fast conversion pages, verified GA4/Meta CAPI events, and structured Google Ads or Meta Ads campaigns.',
  },
  {
    step: '04',
    title: 'Optimize',
    duration: 'Weekly',
    description:
      'Cut wasted ad spend, A/B test headlines and inquiry steps, and refine targeting based on lead quality.',
  },
  {
    step: '05',
    title: 'Grow',
    duration: 'Ongoing',
    description:
      'Expand profitable channels, compound organic SEO authority, and scale pipeline volume with clear cost controls.',
  },
];

const INDUSTRIES_SERVED = [
  {
    title: 'Real Estate & Property',
    icon: Building2,
    summary:
      'Budget-qualified property buyer and investor funnels pairing search intent with walkthrough video campaigns.',
  },
  {
    title: 'Healthcare & Clinics',
    icon: Stethoscope,
    summary:
      'Policy-compliant local search advertising, mobile appointment booking flows, and Google Business Profile authority.',
  },
  {
    title: 'E-Commerce Brands',
    icon: ShoppingBag,
    summary:
      'Server-side Meta CAPI attribution, Shopping feed optimization, and mobile checkout speed improvements.',
  },
  {
    title: 'Local Service Businesses',
    icon: Store,
    summary:
      'Geo-targeted Google Search campaigns and direct call or WhatsApp inquiry flows for high-intent local buyers.',
  },
  {
    title: 'B2B & Professional Services',
    icon: Briefcase,
    summary:
      'Credibility-driven business website design and consultation pipelines for legal, consulting, and technical firms.',
  },
  {
    title: 'Retail, Schools & Institutions',
    icon: GraduationCap,
    summary:
      'Multi-branch POS, inventory, accounting, and school or hospital management software unified with digital outreach.',
  },
];

const FEATURED_BLUEPRINTS = [
  {
    category: 'Real Estate Architecture',
    title: 'Budget-Gated Property Buyer Qualification Funnel',
    summary:
      'Replaces generic one-click ad forms with neighborhood exact-match Google Search, property walkthrough Reels, and a 4-step buyer qualification sequence routed directly to WhatsApp.',
    specs: '4-Step Qualification · GTM + Meta CAPI · Instant WhatsApp Routing',
    image: '/images/blog/real-estate.jpg',
    alt: 'Real estate lead generation funnel and property marketing blueprint by LogicSphere Solutions',
  },
  {
    category: 'Healthcare System',
    title: 'Policy-Safe Clinic Search & Mobile Booking Flow',
    summary:
      'Pairs healthcare-compliant educational creatives with fast mobile appointment landing pages, LocalBusiness Schema.org markup, and Google Business Profile optimization.',
    specs: 'Policy-Safe Ad Copy · Mobile-First Booking · LocalBusiness Schema',
    image: '/images/blog/healthcare-school.jpg',
    alt: 'Healthcare clinic digital marketing and appointment booking architecture',
  },
  {
    category: 'Custom Software & ERP',
    title: 'Multi-Branch POS, Inventory & Accounting Platform',
    summary:
      'Unifies live warehouse stock tracking, barcode POS billing counters, double-entry financial ledgers, and role-based access control into one web-accessible system.',
    specs: 'Multi-Branch Stock · Thermal POS Ready · Role-Based Security',
    image: '/images/blog/erp-pos.jpg',
    alt: 'Custom ERP, POS billing, and multi-branch inventory software system architecture',
  },
];

const HOMEPAGE_FAQS = [
  {
    q: 'What services does LogicSphere Solutions provide?',
    a: 'LogicSphere Solutions provides digital marketing, Google Ads management, Meta Ads management, technical SEO services, lead generation systems, social media marketing, responsive business website development, and custom ERP/POS business software.',
  },
  {
    q: 'Do you work with businesses in the USA, UK, Canada, and worldwide?',
    a: 'Yes. We partner with service companies, clinics, real estate developers, e-commerce stores, and B2B firms across the United States, United Kingdom, Canada, Bangladesh, and all over the world.',
  },
  {
    q: 'How quickly can Google Ads, Meta Ads, or a new website go live?',
    a: 'Focused Google Ads, Meta Ads, and dedicated conversion landing pages typically launch within 5 to 7 business days after discovery and conversion tracking setup. Full multi-page business websites and custom software are delivered on clear project milestones.',
  },
  {
    q: 'Do I keep ownership of my ad accounts, website code, and analytics?',
    a: 'Yes, 100%. You always retain administrative ownership of your Google Ads account, Meta Business Manager, Google Analytics 4 property, domain name, and contracted website or software assets.',
  },
  {
    q: 'How do you filter unqualified inquiries and improve lead quality?',
    a: 'We combine negative keyword sculpting, clear offer positioning on dedicated landing pages, and multi-step qualification questions (service type, location, timeline, and budget range) before routing leads to your sales team.',
  },
  {
    q: 'How can I schedule a free consultation or website audit?',
    a: 'Click "Get a Free Consultation" anywhere on this page, send an email to Shantonu.mitra9@gmail.com, or message +880 1618-921651 on WhatsApp to book a direct strategy review with Founder & CEO Shantono Mitra.',
  },
];

const INITIAL_HOMEPAGE_POSTS: Pick<
  BlogPost,
  'slug' | 'title' | 'excerpt' | 'category' | 'readingTime' | 'createdAt' | 'updatedAt' | 'coverImage' | 'published'
>[] = [
  {
    slug: 'google-ads-vs-meta-ads-for-small-businesses',
    title: 'Google Ads vs. Meta Ads: Which Is Better for Small Businesses?',
    excerpt:
      'An in-depth comparison of search intent versus social discovery, realistic budget allocation, and hybrid acquisition funnels.',
    category: 'Paid Advertising',
    readingTime: '11 min read',
    createdAt: '2026-03-15T09:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
    coverImage: '/images/blog/paid-search.jpg',
    published: true,
  },
  {
    slug: 'practical-seo-guide-for-small-business-websites',
    title: 'A Practical SEO Guide for Small Business Websites',
    excerpt:
      'Step-by-step technical SEO checklist covering semantic HTML, Schema.org JSON-LD markup, and Core Web Vitals optimization.',
    category: 'Search Engine Optimization',
    readingTime: '10 min read',
    createdAt: '2026-03-18T09:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
    coverImage: '/images/blog/seo-engineering.jpg',
    published: true,
  },
  {
    slug: 'how-custom-erp-pos-inventory-software-transforms-businesses',
    title: 'How Custom ERP, POS & Inventory Management Software Transforms Growing Businesses',
    excerpt:
      'Eliminate stock discrepancies and manual spreadsheets by unifying multi-branch inventory, barcode POS billing, and accounting.',
    category: 'Software & ERP',
    readingTime: '12 min read',
    createdAt: '2026-04-02T09:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
    coverImage: '/images/blog/erp-pos.jpg',
    published: true,
  },
];

function getSafeBlogCardImage(coverImage?: string): string {
  if (!coverImage || coverImage.includes('images.unsplash.com')) {
    return '/images/blog/paid-search.jpg';
  }
  return coverImage;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [latestPosts, setLatestPosts] = useState<
    Array<
      Pick<
        BlogPost,
        'slug' | 'title' | 'excerpt' | 'category' | 'readingTime' | 'createdAt' | 'updatedAt' | 'coverImage' | 'published'
      >
    >
  >(INITIAL_HOMEPAGE_POSTS);

  useEffect(() => {
    let isCancelled = false;
    let unsubscribe: (() => void) | undefined;

    const timer = window.setTimeout(() => {
      import('../services/blogService')
        .then(({ subscribeAllBlogs }) => {
          if (isCancelled) return;
          unsubscribe = subscribeAllBlogs((posts) => {
            if (isCancelled) return;
            const publishedPosts = posts.filter((p) => p.published).slice(0, 3);
            if (publishedPosts.length > 0) {
              setLatestPosts(publishedPosts);
            }
          });
        })
        .catch(() => {});
    }, 300);

    return () => {
      isCancelled = true;
      window.clearTimeout(timer);
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-clip">
      <div className="relative z-10 bg-transparent">
        {/* 1. Hero Section */}
        <HeroSection
          onOpenConsultation={onOpenConsultation}
          onExploreServices={() => navigate('/services')}
        />

        {/* 2. Trusted Business Solutions / Value Proposition */}
        <TrustSection />

        {/* 3. Our Services (All 8 Core Services With Canonical Internal Links) */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="py-16 sm:py-22 relative bg-transparent"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Our Services
                </p>
                <h2
                  id="services-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Digital Marketing, Web Development &amp; Growth Services
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                Every service integrates campaign execution with fast website engineering and clean
                conversion tracking.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOME_SERVICES.map((svc) => {
                const Icon = svc.icon;
                return (
                  <article
                    key={svc.slug}
                    className="p-6 rounded-2xl bg-white/95 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 hover:border-[#0066CC]/60 dark:hover:border-[#38A8FF]/55 transition-colors duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border border-[#0066CC]/20 dark:border-[#38A8FF]/30 flex items-center justify-center text-[#0066CC] dark:text-[#48D8FF]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                          {svc.num} <span aria-hidden="true">·</span> {svc.category}
                        </span>
                      </div>

                      <h3
                        className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2.5"
                        style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                      >
                        <Link
                          to={`/services/${svc.slug}`}
                          className="hover:text-[#0066CC] dark:hover:text-[#38A8FF] transition-colors"
                        >
                          {svc.title}
                        </Link>
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                        {svc.description}
                      </p>
                    </div>

                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-slate-200 dark:border-white/10 text-xs font-bold text-[#0066CC] dark:text-[#38A8FF] group-hover:text-[#0052A3] dark:group-hover:text-[#48D8FF] transition-colors min-h-[40px]"
                    >
                      <span>{svc.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-colors shadow-md whitespace-nowrap"
              >
                <span>Compare All 8 Services &amp; Deliverables</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-white/25 text-slate-800 dark:text-white hover:border-[#0066CC] dark:hover:border-[#38A8FF] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap bg-white/80 dark:bg-transparent"
              >
                <span>Request Custom Service Scope</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. Why Choose LogicSphere Solutions */}
        <section
          id="why-us"
          aria-labelledby="why-choose-heading"
          className="py-16 sm:py-20 bg-white/85 dark:bg-[#061426]/65 backdrop-blur-sm border-y border-slate-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Why Choose LogicSphere Solutions
                </p>
                <h2
                  id="why-choose-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Built on Accountability, Clean Code, and Measurable Lead Quality
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Founded by{' '}
                  <Link
                    to="/about"
                    className="font-semibold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                  >
                    Shantono Mitra
                  </Link>
                  , LogicSphere Solutions bridges performance media buying with full-stack website
                  development so every campaign dollar works harder.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline min-h-[40px]"
                  >
                    <span>Meet Our Leadership</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <span className="text-slate-400 self-center" aria-hidden="true">·</span>
                  <Link
                    to="/resources"
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-[#0066CC] dark:hover:text-[#38A8FF] hover:underline min-h-[40px]"
                  >
                    <span>Open ROAS &amp; CPA Calculator</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
                  <Target className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Qualified Inquiries Over Vanity Clicks
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Campaigns are structured around active buyer search intent, negative keyword
                    lists, and qualification questions rather than empty impressions.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
                  <ShieldCheck className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    100% Account &amp; Asset Ownership
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Your Google Ads, Meta Business Manager, GA4 analytics, domain, and custom code
                    stay permanently in your company&apos;s control.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
                  <BarChart3 className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Server-Side GA4 &amp; Meta CAPI Setup
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Accurate conversion measurement protects bidding algorithms from browser signal
                    loss and gives you clear weekly reporting.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15">
                  <UserCheck className="w-5 h-5 text-[#0066CC] dark:text-[#38A8FF] mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Cross-Border Market Experience
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    We tailor messaging, compliance, and landing experiences for audiences in the
                    USA, UK, Canada, Bangladesh, and all over the world.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Our Working Process */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="py-16 sm:py-20 bg-transparent"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  How We Work
                </p>
                <h2
                  id="process-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Our 5-Stage Working Process
                </h2>
              </div>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline shrink-0"
              >
                <span>Explore Full 5-Stage Methodology</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WORKING_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className="p-6 rounded-2xl bg-white/95 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4 tabular-nums">
                      <span className="text-[#0066CC] dark:text-[#38A8FF] font-bold">
                        Step {stage.step}
                      </span>
                      <span>{stage.duration}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Industries We Serve */}
        <section
          id="industries"
          aria-labelledby="industries-heading"
          className="py-16 sm:py-20 bg-white/85 dark:bg-[#061426]/65 backdrop-blur-sm border-y border-slate-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Industries We Serve
                </p>
                <h2
                  id="industries-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Tailored Growth Systems by Sector
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline shrink-0"
              >
                <span>View All Industry Playbooks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {INDUSTRIES_SERVED.map((ind) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={ind.title}
                    className="p-6 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border border-[#0066CC]/20 dark:border-[#38A8FF]/30 flex items-center justify-center text-[#0066CC] dark:text-[#38A8FF] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                        {ind.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ind.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Featured Solution Blueprints / Portfolio (Genuine Architectures Only) */}
        <section
          id="featured-work"
          aria-labelledby="featured-work-heading"
          className="py-16 sm:py-20 bg-transparent"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Implementation Blueprints
                </p>
                <h2
                  id="featured-work-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Featured Solution Architectures
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline shrink-0"
              >
                <span>Inspect All Solution Blueprints</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURED_BLUEPRINTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl overflow-hidden bg-white/95 dark:bg-[#0A1F3D]/75 border border-slate-200 dark:border-white/15 hover:border-[#0066CC]/55 dark:hover:border-[#38A8FF]/55 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-[#061426] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
                        <Link
                          to="/case-studies"
                          className="hover:text-[#0066CC] dark:hover:text-[#38A8FF] transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 truncate">
                      {item.specs}
                    </span>
                    <Link
                      to="/case-studies"
                      className="font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline shrink-0 whitespace-nowrap"
                    >
                      View Blueprint
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Latest Blog Articles (Dynamic from blogService) */}
        <section
          id="latest-articles"
          aria-labelledby="latest-articles-heading"
          className="py-16 sm:py-20 bg-white/85 dark:bg-[#061426]/65 backdrop-blur-sm border-y border-slate-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                  Editorial Resources
                </p>
                <h2
                  id="latest-articles-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
                >
                  Latest Digital Marketing, SEO &amp; Web Guides
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                >
                  <span>ROAS Calculator</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline whitespace-nowrap"
                >
                  <span>Browse All Articles</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-2xl overflow-hidden bg-slate-50/90 dark:bg-[#0A1F3D]/75 border border-slate-200 dark:border-white/15 hover:border-[#0066CC]/55 dark:hover:border-[#38A8FF]/55 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="block aspect-[16/9] w-full bg-slate-200 dark:bg-[#061426] overflow-hidden"
                    >
                      <img
                        src={getSafeBlogCardImage(article.coverImage)}
                        alt={`${article.title} — LogicSphere Solutions`}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                        <span className="font-semibold text-[#0066CC] dark:text-[#38A8FF]">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.updatedAt || article.createdAt}>
                          {(article.updatedAt || article.createdAt).slice(0, 10)}
                        </time>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
                        <Link
                          to={`/blog/${article.slug}`}
                          className="hover:text-[#0066CC] dark:hover:text-[#38A8FF] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-slate-200 dark:border-white/10">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="py-16 sm:py-20 bg-transparent"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
                Common Questions
              </p>
              <h2
                id="faq-heading"
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
              >
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {HOMEPAGE_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `home-faq-panel-${idx}`;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-white/95 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38A8FF]"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {item.q}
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
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Strong Final CTA & Direct Contact Information */}
        <section
          id="contact-cta"
          aria-labelledby="final-cta-heading"
          className="py-16 sm:py-24 bg-transparent"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl p-8 sm:p-12 bg-white/95 dark:bg-[#0A1F3D]/85 border border-slate-200 dark:border-white/20 shadow-xl text-center">
              <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-3">
                LogicSphere Solutions <span aria-hidden="true">·</span> Free Strategy Consultation
              </p>
              <h2
                id="final-cta-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
              >
                Ready to Attract Qualified Leads and Build a Faster Website?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
                Speak directly with Founder &amp; CEO Shantono Mitra about your Google Ads, Meta
                Ads, SEO, or business website goals in the USA, UK, Canada, or anywhere around the
                world.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm sm:text-base transition-colors shadow-lg shadow-[#0066CC]/25 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20digital%20marketing%20and%20web%20development."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl border border-emerald-600/35 dark:border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us (+880 1618-921651)</span>
                </a>
              </div>

              {/* Verified Direct Business Contact Details */}
              <div className="pt-6 border-t border-slate-200 dark:border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <a
                  href="mailto:Shantonu.mitra9@gmail.com"
                  className="flex items-center gap-2.5 hover:text-[#0066CC] dark:hover:text-[#38A8FF] transition-colors min-h-[40px]"
                >
                  <Mail className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0" aria-hidden="true" />
                  <span className="truncate">Shantonu.mitra9@gmail.com</span>
                </a>
                <a
                  href="tel:+8801618921651"
                  className="flex items-center gap-2.5 hover:text-[#0066CC] dark:hover:text-[#38A8FF] transition-colors min-h-[40px]"
                >
                  <Phone className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0" aria-hidden="true" />
                  <span>+880 1618-921651</span>
                </a>
                <div className="flex items-center gap-2.5 min-h-[40px]">
                  <Clock className="w-4 h-4 text-[#0066CC] dark:text-[#38A8FF] shrink-0" aria-hidden="true" />
                  <span>Mon–Sat · 9:00 AM – 8:00 PM (GMT+6)</span>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Prefer a full inquiry brief?{' '}
                <Link
                  to="/contact"
                  className="font-semibold text-[#0066CC] dark:text-[#38A8FF] hover:underline"
                >
                  Visit our dedicated Contact Page
                </Link>
                .
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
