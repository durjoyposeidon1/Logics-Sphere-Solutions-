import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AdEconomicsCalculator } from '../components/AdEconomicsCalculator';
import { FloatingTableOfContents } from '../components/FloatingTableOfContents';
import { COMPREHENSIVE_BLOG_ARTICLES } from '../data/blogArticlesData';
import {
  Compass,
  BookOpen,
  ArrowRight,
  Layers,
  ShieldCheck,
  FileText,
  Clock,
  CheckCircle2,
} from 'lucide-react';

interface ResourcesPageProps {
  onOpenConsultation: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onOpenConsultation }) => {
  const resourcesRootRef = useRef<HTMLDivElement>(null);

  const paidMediaSlugs = [
    'server-side-gtm-and-meta-capi-attribution-guide',
    'google-ads-vs-meta-ads-for-small-businesses',
    'how-to-measure-digital-marketing-campaign-performance',
    'how-to-generate-quality-real-estate-leads',
  ];

  const webCroSlugs = [
    'ecommerce-checkout-cro-and-unit-economics-guide',
    'practical-seo-guide-for-small-business-websites',
    'common-website-design-mistakes-that-reduce-conversions',
    'how-to-improve-website-speed-and-mobile-user-experience',
    'beginners-guide-to-landing-pages-and-lead-generation',
    'how-local-businesses-can-build-strong-online-presence',
  ];

  const softwareErpSlugs = [
    'b2b-crm-pipeline-and-pos-inventory-audit-checklist',
    'how-custom-erp-pos-inventory-software-transforms-businesses',
    'guide-to-school-hospital-hr-management-software',
  ];

  const pickArticles = (slugs: string[]) =>
    slugs
      .map((slug) => COMPREHENSIVE_BLOG_ARTICLES.find((a) => a.slug === slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const curriculumTracks = [
    {
      id: 'paid-media-track',
      label: 'Track 01',
      title: 'Paid Search, Meta CAPI & Attribution',
      description:
        'Master budget allocation, server-side GTM and Meta CAPI deduplication, negative keyword sculpting, and financial MER reporting.',
      articles: pickArticles(paidMediaSlugs),
    },
    {
      id: 'web-cro-track',
      label: 'Track 02',
      title: 'Conversion Engineering, SEO & Core Web Vitals',
      description:
        'Practical web optimization playbooks covering sub-second mobile performance, checkout UX friction removal, and clean technical SEO.',
      articles: pickArticles(webCroSlugs),
    },
    {
      id: 'software-erp-track',
      label: 'Track 03',
      title: 'Custom ERP, POS & Institutional Systems',
      description:
        'Operational architecture blueprints for multi-branch POS billing, inventory ledgers, CRM pipeline routing, and clinic or school software.',
      articles: pickArticles(softwareErpSlugs),
    },
  ];

  const glossaryTerms = [
    {
      term: 'Break-Even ROAS',
      definition:
        'Calculated as 1 divided by your Gross Margin Percentage. For example, a 50% gross margin business requires a 2.0x Return on Ad Spend simply to cover product cost and advertising expenditure.',
    },
    {
      term: 'Marketing Efficiency Ratio (MER)',
      definition:
        'Total company revenue divided by total paid advertising spend across all channels. Unlike isolated ad-platform ROAS claims, MER reflects true cash impact on your bottom line.',
    },
    {
      term: 'Server-Side Meta CAPI & GTM',
      definition:
        'First-party cloud tracking architecture that transmits verified purchase and lead events directly from your server to Google and Meta alongside browser pixels, preventing signal loss from iOS privacy restrictions and ad blockers.',
    },
    {
      term: 'Single-Theme Ad Groups (STAG)',
      definition:
        'A Google Search campaign structure grouping tightly related high-intent keywords under dedicated ad copy and matching landing pages to lift Quality Score and reduce Cost Per Click.',
    },
    {
      term: 'Core Web Vitals (LCP, INP, CLS)',
      definition:
        'Google page experience metrics measuring Largest Contentful Paint (loading speed), Interaction to Next Paint (input responsiveness), and Cumulative Layout Shift (visual stability).',
    },
    {
      term: 'Role-Based Access Control (RBAC)',
      definition:
        'Security architecture inside custom ERP, POS, and healthcare systems ensuring cashiers, inventory clerks, branch managers, and executives only access data and actions permitted for their role.',
    },
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-transparent text-white">
      {/* 1. Header Banner */}
      <section className="bg-transparent text-white py-14 sm:py-16 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#48D8FF] mb-3">
              <Compass className="w-4 h-4" />
              <span>Decision Calculators &amp; Field Playbooks</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Marketing Economics Toolkit &amp; Technical Resource Center
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed drop-shadow-sm">
              Model your allowable acquisition costs with our interactive Break-Even ROAS calculator, explore curated multi-guide tracks across paid media, conversion web engineering, and custom ERP software, or review key operational metrics.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Resources Body tracked by FloatingTableOfContents */}
      <div ref={resourcesRootRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        {/* Interactive Unit Economics Calculator */}
        <section>
          <AdEconomicsCalculator onOpenConsultation={onOpenConsultation} />
        </section>

        {/* Curated Study & Implementation Tracks */}
        <section>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#48D8FF] mb-2">
              <Layers className="w-4 h-4" />
              <span>13 Peer-Reviewed Editorial Playbooks</span>
            </div>
            <h2
              id="reading-tracks"
              className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-28"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Structured Knowledge &amp; Implementation Tracks
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl">
              Organized reading paths written from hands-on campaign audits and software deployments. Select any canonical guide to open the full long-form playbook.
            </p>
          </div>

          <div className="space-y-8">
            {curriculumTracks.map((track) => (
              <div
                key={track.id}
                className="rounded-3xl border border-white/15 bg-[#061426]/60 backdrop-blur-md p-6 sm:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/10 mb-6">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#48D8FF] uppercase tracking-wider block mb-1">
                      {track.label}
                    </span>
                    <h3
                      id={track.id}
                      className="text-xl font-bold text-white scroll-mt-28"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {track.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                      {track.description}
                    </p>
                  </div>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#48D8FF] hover:text-white shrink-0"
                  >
                    <span>Open Full Library</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {track.articles.map((article) => (
                    <Link
                      key={article.slug}
                      to={`/blog/${article.slug}`}
                      className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[#38A8FF]/50 hover:bg-white/[0.06] transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-2">
                          <span className="text-[#48D8FF] font-semibold">{article.category}</span>
                          <span>&middot;</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readingTime}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#48D8FF] transition-colors leading-snug mb-2">
                          {article.title}
                        </h4>
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#48D8FF] mt-4 pt-3 border-t border-white/10">
                        <span>Read Complete Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Performance Marketing & Software Engineering Glossary */}
        <section>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#48D8FF] mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Technical Reference</span>
            </div>
            <h2
              id="marketing-glossary"
              className="text-2xl sm:text-3xl font-extrabold text-white scroll-mt-28"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Acquisition &amp; Engineering Reference Glossary
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {glossaryTerms.map((item) => (
              <div
                key={item.term}
                className="p-6 rounded-2xl border border-white/15 bg-[#061426]/60 backdrop-blur-md"
              >
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>{item.term}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Standards & Authorship */}
        <section className="rounded-3xl border border-white/15 bg-[#061426]/70 backdrop-blur-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Editorial Verification Standard</span>
            </div>
            <h2
              id="editorial-standards"
              className="text-xl font-bold text-white mb-2 scroll-mt-28"
            >
              How We Publish and Maintain Our Resources
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
              Every guide, checklist, and calculation formula on LogicSphere Solutions is authored and periodically reviewed by Founder &amp; CEO Shantono Mitra using live ad platform specifications, GA4/CAPI engineering documentation, and production ERP/POS database standards.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Updated quarterly for platform policy shifts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#48D8FF]" />
                Zero AI-spun filler or fabricated case metrics
              </span>
            </div>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
          >
            <span>Browse All 13 Blog Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>

      {/* Floating Table of Contents */}
      <FloatingTableOfContents
        containerRef={resourcesRootRef}
        contentKey="resources-toolkit"
        mode="floating"
        surface="auto"
        title="Toolkit Contents"
      />
    </div>
  );
};
