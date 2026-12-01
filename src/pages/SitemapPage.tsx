import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCode,
  Globe,
  ExternalLink,
  Copy,
  Check,
  Download,
  Search,
  Compass,
  Layers,
  Briefcase,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Share2,
  Code,
  CheckCircle2,
} from 'lucide-react';
import {
  TextRevealAnimation,
  AnimatedGradientText,
  FloatingGradientOrbs,
  StaggerContainer,
  StaggerCard,
} from '../components/animations';

interface SitemapItem {
  path: string;
  url: string;
  title: string;
  description: string;
  category: 'core' | 'services' | 'industries' | 'insights' | 'legal' | 'technical';
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  lastmod: string;
  badge?: string;
}

const SITEMAP_DATA: SitemapItem[] = [
  // 1. Core Pages
  {
    path: '/',
    url: 'https://www.logicspheresolutions.online/',
    title: 'Home — Where Strategy Meets Digital Growth',
    description: 'Data-driven performance media buying (Google Ads & Meta Ads), custom web development, and client acquisition funnels.',
    category: 'core',
    priority: '1.0',
    changefreq: 'daily',
    lastmod: '2026-10-22',
    badge: 'Primary Landing',
  },
  {
    path: '/about',
    url: 'https://www.logicspheresolutions.online/about',
    title: 'About Us & Executive Leadership | Shantono Mitra',
    description: 'The story, values, executive leadership, and ROI-first methodology behind LogicSphere Solutions.',
    category: 'core',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },
  {
    path: '/process',
    url: 'https://www.logicspheresolutions.online/process',
    title: '5-Stage Growth Methodology (Think to Grow)',
    description: 'Detailed breakdown of our proprietary growth engine: Think, Strategize, Execute, Optimize, and Compounding Scale.',
    category: 'core',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },
  {
    path: '/contact',
    url: 'https://www.logicspheresolutions.online/contact',
    title: 'Contact LogicSphere & Strategic Audit',
    description: 'Schedule a 1-on-1 discovery call or request a comprehensive performance marketing and web architecture audit.',
    category: 'core',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },

  // 2. Services & Dedicated Detail Pages
  {
    path: '/services',
    url: 'https://www.logicspheresolutions.online/services',
    title: 'Full-Funnel Services & Growth Offerings Hub',
    description: 'Comprehensive overview of paid search, paid social, conversion engineering, and full-stack development.',
    category: 'services',
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'Core Services',
  },
  {
    path: '/services/digital-marketing',
    url: 'https://www.logicspheresolutions.online/services/digital-marketing',
    title: 'Full-Funnel Digital Marketing Solutions',
    description: 'Synchronized digital marketing systems combining paid search, social ads, and qualification funnels.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'Holistic Growth',
  },
  {
    path: '/services/google-ads',
    url: 'https://www.logicspheresolutions.online/services/google-ads',
    title: 'Google Ads & High-Intent Search Management',
    description: 'High-intent search keyword harvesting, Performance Max asset optimization, and conversion value bidding.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'PPC Engine',
  },
  {
    path: '/services/meta-ads',
    url: 'https://www.logicspheresolutions.online/services/meta-ads',
    title: 'Meta & Instagram Direct-Response Ads',
    description: 'Creative testing matrix, Advantage+ audience scaling, and ROAS-focused retargeting funnels.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'Paid Social',
  },
  {
    path: '/services/lead-generation',
    url: 'https://www.logicspheresolutions.online/services/lead-generation',
    title: 'High-Converting Lead Generation Systems',
    description: 'Targeted B2B and B2C lead pipelines engineered with validated lead qualification and CRM integrations.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'Most Popular',
  },
  {
    path: '/services/seo',
    url: 'https://www.logicspheresolutions.online/services/seo',
    title: 'Technical Search Engine Optimization (SEO)',
    description: 'Technical cleanliness, Schema.org JSON-LD structured data, on-page semantic architecture, and Google Business Profile local dominance.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'Organic Growth',
  },
  {
    path: '/services/web-development',
    url: 'https://www.logicspheresolutions.online/services/web-development',
    title: 'Conversion Web Engineering & High-Speed Landing Pages',
    description: 'Sub-second load speeds, modern React/TypeScript architectures, and high-conversion landing page UX.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-11-15',
    badge: 'Web Assets',
  },
  {
    path: '/services/software-development',
    url: 'https://www.logicspheresolutions.online/services/software-development',
    title: 'Custom Software Development & ERP/POS Systems',
    description: 'Bespoke Business Management, Inventory & Stock, POS & Billing, Accounting, Custom CRM/ERP, HR & Payroll, and School/Hospital software.',
    category: 'services',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-11-15',
    badge: 'Enterprise Software',
  },
  {
    path: '/services/social-media',
    url: 'https://www.logicspheresolutions.online/services/social-media',
    title: 'Organic Social Media & Brand Growth',
    description: 'Authority positioning, community cultivation, and strategic distribution across LinkedIn, Meta, and X.',
    category: 'services',
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: '2026-11-15',
  },

  // 3. Industries
  {
    path: '/industries',
    url: 'https://www.logicspheresolutions.online/industries',
    title: 'Industry-Specific Growth Solutions',
    description: 'Tailored acquisition systems for Healthcare, Real Estate, E-Commerce, B2B SaaS, and Professional Services.',
    category: 'industries',
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
  },

  // 4. Solution Blueprints & Resources
  {
    path: '/case-studies',
    url: 'https://www.logicspheresolutions.online/case-studies',
    title: 'Solution Blueprints & Architecture Frameworks',
    description: 'Detailed acquisition funnels, server-side attribution setups, and custom ERP/POS software engineering blueprints across core industries.',
    category: 'insights',
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: '2026-11-15',
    badge: 'Blueprints',
  },
  {
    path: '/blog',
    url: 'https://www.logicspheresolutions.online/blog',
    title: 'Growth Insights & Strategy Articles Hub',
    description: '13 original in-depth guides covering media buying, server-side attribution, conversion web design, and ERP/POS software from Shantono Mitra.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'daily',
    lastmod: '2026-12-01',
  },
  {
    path: '/resources',
    url: 'https://www.logicspheresolutions.online/resources',
    title: 'Marketing Economics Toolkit & ROAS Calculator',
    description: 'Interactive Break-Even CPA & ROAS calculator, structured implementation tracks, and technical marketing glossary.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-12-01',
    badge: 'Interactive Tool',
  },
  {
    path: '/blog/google-ads-vs-meta-ads-for-small-businesses',
    url: 'https://www.logicspheresolutions.online/blog/google-ads-vs-meta-ads-for-small-businesses',
    title: 'Google Ads vs. Meta Ads: Which Is Better for Small Businesses?',
    description: 'Tactical comparison of intent search vs. interest discovery, CPA benchmarks, and small business hybrid models.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/how-to-generate-quality-real-estate-leads',
    url: 'https://www.logicspheresolutions.online/blog/how-to-generate-quality-real-estate-leads',
    title: 'How to Generate Quality Real Estate Leads Through Digital Marketing',
    description: 'Complete digital marketing blueprint for real estate developers and brokers to eliminate tire-kickers.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/practical-seo-guide-for-small-business-websites',
    url: 'https://www.logicspheresolutions.online/blog/practical-seo-guide-for-small-business-websites',
    title: 'A Practical SEO Guide for Small Business Websites',
    description: 'Actionable technical SEO, semantic heading structure, Schema JSON-LD, and Google Business Profile optimization.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/common-website-design-mistakes-that-reduce-conversions',
    url: 'https://www.logicspheresolutions.online/blog/common-website-design-mistakes-that-reduce-conversions',
    title: '8 Common Website Design Mistakes That Reduce Conversions',
    description: 'Diagnosing why commercial websites leak leads and how conversion web engineering fixes UX friction.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/how-local-businesses-can-build-strong-online-presence',
    url: 'https://www.logicspheresolutions.online/blog/how-local-businesses-can-build-strong-online-presence',
    title: 'How Local Businesses Can Build a Strong Online Presence in 2026',
    description: 'Hyper-local SEO, Google Map Pack dominance, customer review systems, and geo-targeted ad campaigns.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/how-to-measure-digital-marketing-campaign-performance',
    url: 'https://www.logicspheresolutions.online/blog/how-to-measure-digital-marketing-campaign-performance',
    title: 'How to Measure Digital Marketing Campaign Performance',
    description: 'Moving past vanity metrics to Cost-per-Acquisition, Customer Lifetime Value, and Blended MER tracking.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/beginners-guide-to-landing-pages-and-lead-generation',
    url: 'https://www.logicspheresolutions.online/blog/beginners-guide-to-landing-pages-and-lead-generation',
    title: "A Beginner's Guide to Landing Pages and Lead Generation",
    description: 'Wireframing, value propositions, form psychology, and speed optimization for 30%+ conversion rates.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'Article',
  },
  {
    path: '/blog/how-to-improve-website-speed-and-mobile-user-experience',
    url: 'https://www.logicspheresolutions.online/blog/how-to-improve-website-speed-and-mobile-user-experience',
    title: 'How to Improve Website Speed and Mobile UX for Higher Rankings',
    description: 'Mastering Google Core Web Vitals (LCP, INP, CLS), edge caching, responsive architecture, and touch UX.',
    category: 'insights',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: '2026-11-15',
    badge: 'Article',
  },
  {
    path: '/blog/how-custom-erp-pos-inventory-software-transforms-businesses',
    url: 'https://www.logicspheresolutions.online/blog/how-custom-erp-pos-inventory-software-transforms-businesses',
    title: 'How Custom ERP, POS & Inventory Management Software Transforms Growing Businesses',
    description: 'Unifying multi-branch POS billing, real-time inventory stock ledgers, automated accounting, and RBAC governance.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-11-15',
    badge: 'Article',
  },
  {
    path: '/blog/guide-to-school-hospital-hr-management-software',
    url: 'https://www.logicspheresolutions.online/blog/guide-to-school-hospital-hr-management-software',
    title: 'A Practical Guide to School, Hospital & HR Management Software Architecture',
    description: 'Architectural modules for Hospital HMS/EHR, School Academic & Fee Portals, and Biometric HR & Payroll systems.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-11-29',
    badge: 'Article',
  },
  {
    path: '/blog/server-side-gtm-and-meta-capi-attribution-guide',
    url: 'https://www.logicspheresolutions.online/blog/server-side-gtm-and-meta-capi-attribution-guide',
    title: 'Server-Side Google Tag Manager & Meta Conversions API (CAPI) Attribution Guide',
    description: 'Complete blueprint for event deduplication, first-party custom subdomains, Match Quality tuning, and Enhanced Conversions.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-12-01',
    badge: 'Article',
  },
  {
    path: '/blog/ecommerce-checkout-cro-and-unit-economics-guide',
    url: 'https://www.logicspheresolutions.online/blog/ecommerce-checkout-cro-and-unit-economics-guide',
    title: 'E-Commerce Checkout Optimization & Unit Economics Guide for Profitable Ad Scaling',
    description: 'Improve checkout completion rates while governing ad spend using Break-Even ROAS, gross margin targets, and Blended MER.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-12-01',
    badge: 'Article',
  },
  {
    path: '/blog/b2b-crm-pipeline-and-pos-inventory-audit-checklist',
    url: 'https://www.logicspheresolutions.online/blog/b2b-crm-pipeline-and-pos-inventory-audit-checklist',
    title: 'B2B CRM Pipeline & Multi-Branch POS Inventory Audit Checklist',
    description: 'A 24-point operational diagnostic covering lead SLA latency, multi-branch stock reconciliation, and RBAC permission hygiene.',
    category: 'insights',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-12-01',
    badge: 'Article',
  },

  // 6. Essential Trust & Compliance Pages
  {
    path: '/privacy-policy',
    url: 'https://www.logicspheresolutions.online/privacy-policy',
    title: 'Privacy Policy & Google AdSense Compliance',
    description: 'Full disclosures covering Google AdSense cookies, DART cookie opt-outs, GA4 tracking, and GDPR/CCPA rights.',
    category: 'legal',
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
    badge: 'AdSense Compliant',
  },
  {
    path: '/terms-of-service',
    url: 'https://www.logicspheresolutions.online/terms-of-service',
    title: 'Terms and Conditions',
    description: 'Terms governing agency engagements, intellectual property, account ownership, and client deliverables.',
    category: 'legal',
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },
  {
    path: '/disclaimer',
    url: 'https://www.logicspheresolutions.online/disclaimer',
    title: 'Website & Performance Disclaimer',
    description: 'Transparency statements regarding advertising benchmarks, informational content, and Google AdSense units.',
    category: 'legal',
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },

  // 7. Technical & Machine Feeds
  {
    path: '/sitemap.xml',
    url: 'https://www.logicspheresolutions.online/sitemap.xml',
    title: 'XML Sitemap Protocol Document',
    description: 'Standard XML format compliant with sitemaps.org for automated Googlebot and Bingbot indexing.',
    category: 'technical',
    priority: '0.7',
    changefreq: 'weekly',
    lastmod: '2026-10-22',
    badge: 'XML Machine File',
  },
  {
    path: '/robots.txt',
    url: 'https://www.logicspheresolutions.online/robots.txt',
    title: 'Robots.txt Crawler Directives',
    description: 'Directives and access permissions for global search web crawlers and Mediapartners-Google.',
    category: 'technical',
    priority: '0.5',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },
  {
    path: '/sitemap',
    url: 'https://www.logicspheresolutions.online/sitemap',
    title: 'HTML Visual Sitemap Directory',
    description: 'Human-navigable directory and search engine crawl bridge for all LogicSphere Solutions pages.',
    category: 'technical',
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: '2026-10-22',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Pages', icon: Globe },
  { id: 'core', label: 'Core Pages', icon: Compass },
  { id: 'services', label: 'Services & Funnels', icon: Briefcase },
  { id: 'industries', label: 'Industries', icon: Layers },
  { id: 'insights', label: 'Articles & Insights', icon: BookOpen },
  { id: 'legal', label: 'Legal & Compliance', icon: ShieldCheck },
  { id: 'technical', label: 'Robots & Feeds', icon: FileCode },
];

interface SitemapPageProps {
  onOpenConsultation?: () => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({ onOpenConsultation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [showXmlModal, setShowXmlModal] = useState(false);

  const filteredItems = SITEMAP_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedUrl(identifier);
    setTimeout(() => {
      setCopiedUrl(null);
    }, 2000);
  };

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_DATA.map(
  (item) => `  <url>
    <loc>${item.url}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
).join('\n')}
</urlset>`;

  const handleDownloadXml = () => {
    const blob = new Blob([xmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#071A2F] text-slate-100 relative overflow-hidden">
      {/* Background Ambient Aura */}
      <FloatingGradientOrbs count={3} opacity={0.35} blurAmount={90} />

      {/* Hero Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#0D2A4A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Sitemap Directory</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D2A4A] border border-[#2EA8FF]/30 text-xs font-semibold text-[#2EA8FF] mb-4">
              <FileCode className="w-3.5 h-3.5" />
              <span>SEO Architecture & Sitemap Index</span>
            </div>

            <TextRevealAnimation
              as="h1"
              text="Complete Website Sitemap & SEO Index"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4"
              highlightWords={['Sitemap', 'SEO']}
              highlightClass="text-[#2EA8FF]"
            />

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              Explore the structured architecture of{' '}
              <strong className="text-white">LogicSphere Solutions</strong>. This page serves
              as both an accessible HTML directory for human visitors and an index reference
              matching our machine-readable{' '}
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2EA8FF] underline hover:text-[#58BAFF] inline-flex items-center gap-1 font-semibold"
              >
                sitemap.xml <ExternalLink className="w-3.5 h-3.5 inline" />
              </a>{' '}
              for Googlebot, Bingbot, and other search engine crawlers.
            </p>

            {/* Quick Action Badges / Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2EA8FF] hover:bg-[#1f96eb] text-[#071A2F] font-bold text-xs transition-colors shadow-lg shadow-[#2EA8FF]/20"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open sitemap.xml</span>
              </a>

              <button
                onClick={() =>
                  handleCopy(
                    'https://www.logicspheresolutions.online/sitemap.xml',
                    'header-sitemap-copy'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white border border-[#2EA8FF]/30 font-semibold text-xs transition-colors"
              >
                {copiedUrl === 'header-sitemap-copy' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">URL Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#2EA8FF]" />
                    <span>Copy Sitemap URL</span>
                  </>
                )}
              </button>

              <button
                onClick={handleDownloadXml}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-colors"
              >
                <Download className="w-4 h-4 text-slate-300" />
                <span>Download XML</span>
              </button>

              <button
                onClick={() => setShowXmlModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-colors"
              >
                <Code className="w-4 h-4 text-cyan-400" />
                <span>View Raw XML Markup</span>
              </button>

              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-slate-400 hover:text-[#2EA8FF] transition-colors"
              >
                <span>robots.txt</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Metrics & Quick Stats */}
      <section className="py-8 bg-[#051424] border-b border-[#0D2A4A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#071A2F]/80 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Indexed URLs
              </span>
              <div className="text-2xl font-black text-white flex items-center gap-2">
                <span>{SITEMAP_DATA.length}</span>
                <span className="text-xs font-normal text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  100% Crawlable
                </span>
              </div>
            </div>

            <div className="bg-[#071A2F]/80 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Protocol Standard
              </span>
              <div className="text-2xl font-black text-[#2EA8FF]">
                Sitemap 0.9
              </div>
            </div>

            <div className="bg-[#071A2F]/80 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Last Updated
              </span>
              <div className="text-2xl font-black text-white">
                Dec 2026
              </div>
            </div>

            <div className="bg-[#071A2F]/80 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Googlebot Status
              </span>
              <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Ready for Search Console</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, Search & Directory Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
            {/* Search Input */}
            <div className="relative flex-grow max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search pages by name, route, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0D2A4A]/70 border border-slate-700/80 focus:border-[#2EA8FF] focus:outline-none text-sm text-white placeholder-slate-400 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#2EA8FF] text-[#071A2F] shadow-md shadow-[#2EA8FF]/20 font-bold'
                        : 'bg-[#0D2A4A] text-slate-300 hover:text-white hover:bg-[#153e6b] border border-slate-700/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-xs text-slate-400 mb-6 flex items-center justify-between">
            <span>
              Showing <strong>{filteredItems.length}</strong> of{' '}
              <strong>{SITEMAP_DATA.length}</strong> pages
            </span>
            {searchQuery && (
              <span>
                Filtered by: &ldquo;<strong className="text-white">{searchQuery}</strong>&rdquo;
              </span>
            )}
          </div>

          {/* Staggered Card Grid */}
          <StaggerContainer
            stagger={0.05}
            delay={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item) => {
              const isExternal = item.path.endsWith('.xml') || item.path.endsWith('.txt');
              return (
                <StaggerCard
                  key={item.path}
                  hoverLift
                  className="bg-[#0A223D]/90 rounded-2xl border border-slate-800/80 hover:border-[#2EA8FF]/50 p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-[#2EA8FF]/10 group"
                >
                  <div>
                    {/* Top Row: Path & Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <code className="text-xs font-mono font-bold text-[#2EA8FF] bg-[#071A2F] px-2.5 py-1 rounded-md border border-[#2EA8FF]/20">
                        {item.path}
                      </code>

                      <div className="flex items-center gap-1.5">
                        {item.badge && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                          P: {item.priority}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-white group-hover:text-[#2EA8FF] transition-colors mb-2 leading-snug">
                      {isExternal ? (
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5"
                        >
                          <span>{item.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        </a>
                      ) : (
                        <Link to={item.path} className="hover:underline">
                          {item.title}
                        </Link>
                      )}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      <span>
                        Freq: <strong className="text-slate-200 capitalize">{item.changefreq}</strong>
                      </span>
                      <span>•</span>
                      <span>
                        Mod: <strong className="text-slate-200">{item.lastmod}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(item.url, item.path)}
                        title="Copy full canonical URL"
                        className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                      >
                        {copiedUrl === item.path ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {isExternal ? (
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#2EA8FF] font-semibold hover:underline"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          to={item.path}
                          className="inline-flex items-center gap-1 text-[#2EA8FF] font-semibold hover:underline"
                        >
                          <span>Visit</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerContainer>

          {filteredItems.length === 0 && (
            <div className="text-center py-16 bg-[#0A223D]/50 rounded-2xl border border-slate-800">
              <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">No pages found</h3>
              <p className="text-sm text-slate-400 mb-4">
                No sitemap items matched &ldquo;{searchQuery}&rdquo;. Try another search keyword.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#2EA8FF] text-[#071A2F] text-xs font-bold hover:bg-[#1f96eb]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Webmaster & Google Search Console Integration Guide */}
      <section className="py-16 bg-[#051424] border-t border-[#0D2A4A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Google Search Console & Webmasters</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
                How to Submit This Sitemap to Google
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Submitting your sitemap directly to search engines ensures instant discovery of new
                case studies, blog articles, and service funnels. Follow these 3 easy steps:
              </p>

              <ol className="space-y-4 text-xs sm:text-sm text-slate-300 mb-8">
                <li className="flex items-start gap-3 bg-[#071A2F] p-3.5 rounded-xl border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-[#2EA8FF]/20 text-[#2EA8FF] font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </span>
                  <div>
                    <strong className="text-white block">Log in to Google Search Console</strong>
                    <span>Navigate to your verified domain property (https://www.logicspheresolutions.online).</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-[#071A2F] p-3.5 rounded-xl border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-[#2EA8FF]/20 text-[#2EA8FF] font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </span>
                  <div>
                    <strong className="text-white block">Open the &ldquo;Sitemaps&rdquo; Menu</strong>
                    <span>Under the &ldquo;Index&rdquo; sidebar, click on Sitemaps.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-[#071A2F] p-3.5 rounded-xl border border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-[#2EA8FF]/20 text-[#2EA8FF] font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </span>
                  <div>
                    <strong className="text-white block">Add new sitemap: sitemap.xml</strong>
                    <span>Enter <code className="text-[#2EA8FF] font-mono">sitemap.xml</code> and press <strong>Submit</strong>. Googlebot will queue and crawl all URLs within 24-48 hours.</span>
                  </div>
                </li>
              </ol>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://search.google.com/search-console"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2EA8FF] hover:bg-[#1f96eb] text-[#071A2F] text-xs font-bold transition-colors"
                >
                  <span>Open Google Search Console</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://www.bing.com/webmasters"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
                >
                  <span>Bing Webmaster Tools</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* XML Snippet Code Box */}
            <div className="bg-[#071A2F] rounded-2xl border border-slate-800 p-6 relative">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs text-slate-400">
                <div className="flex items-center gap-2 font-mono">
                  <FileCode className="w-4 h-4 text-[#2EA8FF]" />
                  <span>public/sitemap.xml preview</span>
                </div>
                <button
                  onClick={() => handleCopy(xmlContent, 'code-box-copy')}
                  className="inline-flex items-center gap-1.5 text-xs text-[#2EA8FF] hover:text-white transition-colors"
                >
                  {copiedUrl === 'code-box-copy' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied XML</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy All XML</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto max-h-80 scrollbar-thin p-3 rounded-lg bg-[#040E1A] leading-relaxed border border-slate-900">
                {xmlContent}
              </pre>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Canonical Endpoint:</span>
                <code className="text-[#2EA8FF] font-mono text-[11px]">
                  https://www.logicspheresolutions.online/sitemap.xml
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 border-t border-[#0D2A4A] bg-gradient-to-b from-[#071A2F] to-[#0A223D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#2EA8FF]/20 flex items-center justify-center text-[#2EA8FF] mx-auto mb-4 border border-[#2EA8FF]/30">
            <Sparkles className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Want to Scale Your Search & Paid Performance?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8">
            Book a complimentary 30-minute growth consultation with Shantono Mitra to audit
            your ad accounts, technical SEO, and conversion pipelines.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#1f96eb] text-[#071A2F] font-bold text-sm shadow-xl shadow-[#2EA8FF]/20 transition-all transform hover:-translate-y-0.5"
            >
              Request Free Strategic Audit
            </button>
            <Link
              to="/case-studies"
              className="px-6 py-3.5 rounded-xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white border border-slate-700 font-semibold text-sm transition-colors"
            >
              Explore Client Results
            </Link>
          </div>
        </div>
      </section>

      {/* XML Preview Modal */}
      {showXmlModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#071A2F] border border-[#2EA8FF]/40 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#0D2A4A] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-5 h-5 text-[#2EA8FF]" />
                <h3 className="font-bold text-white text-base">
                  Standard sitemap.xml Schema Source
                </h3>
              </div>
              <button
                onClick={() => setShowXmlModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm font-semibold"
              >
                Close ✕
              </button>
            </div>

            <div className="p-4 flex-grow overflow-auto">
              <pre className="text-xs font-mono text-slate-200 bg-[#040E1A] p-4 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
                {xmlContent}
              </pre>
            </div>

            <div className="p-4 border-t border-[#0D2A4A] flex items-center justify-between bg-[#051424]">
              <span className="text-xs text-slate-400">
                Compliant with Sitemaps.org XML 0.9 Protocol
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleCopy(xmlContent, 'modal-copy')}
                  className="px-4 py-2 rounded-xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white text-xs font-semibold border border-slate-700 flex items-center gap-1.5"
                >
                  {copiedUrl === 'modal-copy' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#2EA8FF]" />
                      <span>Copy XML</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownloadXml}
                  className="px-4 py-2 rounded-xl bg-[#2EA8FF] hover:bg-[#1f96eb] text-[#071A2F] text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .xml</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
