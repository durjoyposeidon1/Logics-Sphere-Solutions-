import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Search,
  Code2,
  Zap,
  FileText,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Layers,
  Activity,
  Globe
} from 'lucide-react';

interface SeoToolsHubPageProps {
  onOpenConsultation: () => void;
}

export const SeoToolsHubPage: React.FC<SeoToolsHubPageProps> = ({ onOpenConsultation }) => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  const tools = [
    {
      id: 'audit',
      title: 'Full Website SEO Auditor',
      description: 'Crawl and analyze up to 10 pages for 25+ on-page and technical ranking signals, broken links, canonical tags, and duplicate metadata.',
      href: '/seo-tools/audit',
      icon: Search,
      tag: 'Most Popular',
      color: 'from-blue-500/20 to-cyan-500/10',
      badgeColor: 'text-[#38A8FF] bg-[#38A8FF]/10 border-[#38A8FF]/30',
      features: ['Single & Bulk URL auditing', 'Multi-page crawler', 'Duplicate title detection', 'Instant code fixes', 'CSV & PDF export'],
    },
    {
      id: 'schema',
      title: 'Schema Markup Generator',
      description: 'Generate valid, error-free Schema.org JSON-LD structured data for Organizations, Local Businesses, Articles, Products, FAQs, and Breadcrumbs.',
      href: '/seo-tools/schema-generator',
      icon: Code2,
      tag: 'Rich Results',
      color: 'from-indigo-500/20 to-purple-500/10',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
      features: ['7 schema types supported', 'Live JSON-LD preview', 'JSON syntax validator', '1-click copy & download'],
    },
    {
      id: 'pagespeed',
      title: 'PageSpeed & Core Web Vitals',
      description: 'Inspect real Google PageSpeed Insights metrics, Core Web Vitals (LCP, INP, CLS, FCP), and prioritized Lighthouse performance optimizations.',
      href: '/seo-tools/page-speed',
      icon: Zap,
      tag: 'Google Powered',
      color: 'from-amber-500/20 to-yellow-500/10',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      features: ['Mobile & Desktop test', 'Core Web Vitals scores', 'Lighthouse diagnostics', 'Byte savings calculations'],
    },
    {
      id: 'reports',
      title: 'Saved Reports & Tracking',
      description: 'Access previous website audit reports, track resolved issues, view performance score history, and download structured CSV summaries.',
      href: '/seo-tools/reports',
      icon: FileText,
      tag: 'History',
      color: 'from-emerald-500/20 to-teal-500/10',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      features: ['No login required (local)', 'Firestore cloud sync', 'Issue resolution tracker', 'Historical comparison'],
    },
  ];

  return (
    <div
      className={`min-h-screen pt-28 pb-24 transition-colors duration-200 ${
        isDark ? 'bg-[#061426] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* --- HERO SECTION --- */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38A8FF]/10 text-[#38A8FF] border border-[#38A8FF]/25 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LogicSphere Free SEO Suite</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Free SEO Tools & <span className="text-[#38A8FF]">Performance Diagnostics</span>
          </h1>

          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Analyze your website, discover technical SEO issues, generate valid Schema.org markup, and evaluate Core Web Vitals to increase your Google search visibility. Completely free with zero signup required.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/seo-tools/audit"
              className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all shadow-lg hover:shadow-[#38A8FF]/20 flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Start Free SEO Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/seo-tools/audit?mode=bulk"
              className={`px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all flex items-center gap-2 cursor-pointer ${
                isDark
                  ? 'bg-[#0D2A4A]/60 border-[#38A8FF]/30 text-[#38A8FF] hover:text-white hover:border-[#38A8FF]'
                  : 'bg-white border-blue-200 text-[#0066CC] hover:bg-blue-50'
              }`}
            >
              <span>Bulk URLs Audit</span>
            </Link>

            <Link
              to="/seo-tools/schema-generator"
              className={`px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#0D2A4A]/60 border-slate-700 text-slate-200 hover:text-white hover:border-[#38A8FF]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Schema Generator</span>
            </Link>
          </div>
        </div>

        {/* --- 4 CORE SEO TOOLS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 group ${
                  isDark
                    ? 'bg-[#0D2A4A]/50 border-slate-800 hover:border-[#38A8FF]/50 hover:bg-[#0D2A4A]/70 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${tool.color} border border-[#38A8FF]/30 text-[#38A8FF]`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${tool.badgeColor}`}
                    >
                      {tool.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold group-hover:text-[#38A8FF] transition-colors">
                      {tool.title}
                    </h3>
                    <p className={`text-sm mt-2 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {tool.description}
                    </p>
                  </div>

                  {/* Feature Checkpoints */}
                  <ul className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    {tool.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-1.5 text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/80 mt-6">
                  <Link
                    to={tool.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors cursor-pointer"
                  >
                    <span>Launch {tool.title}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- COMPARISON: FREE TOOLS VS ENTERPRISE MANAGED SEO --- */}
        <div
          className={`rounded-3xl border p-8 sm:p-10 ${
            isDark
              ? 'bg-[#0D2A4A]/40 border-slate-800'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h2 className="text-2xl font-bold">Free Diagnostic Tools vs. Full-Funnel SEO Management</h2>
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Our free tools identify what needs fixing. LogicSphere Solutions engineers the execution so your business ranks and converts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* Free Tier Card */}
            <div
              className={`p-6 rounded-2xl border ${
                isDark ? 'bg-[#061426]/70 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-base">Free Self-Service Tools</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20">
                  Included Free
                </span>
              </div>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Crawl up to 10 pages per audit</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>On-page titles, descriptions & headings analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Instant copy-paste HTML code fixes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Schema.org JSON-LD code generation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Google PageSpeed Insights & Core Web Vitals</span>
                </li>
              </ul>
            </div>

            {/* Enterprise Managed Card */}
            <div
              className={`p-6 rounded-2xl border ${
                isDark
                  ? 'bg-gradient-to-br from-[#0D2A4A] to-[#061426] border-[#38A8FF]/40 shadow-lg'
                  : 'bg-gradient-to-br from-blue-50 to-white border-blue-200'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-base text-[#38A8FF]">LogicSphere Done-For-You SEO</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/40">
                  Client Growth Service
                </span>
              </div>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>Direct code implementation & server speed tuning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>High-intent commercial keyword clustering & content creation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>White-hat authoritative editorial link building</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>Full Google Search Console & GA4 revenue tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38A8FF] shrink-0" />
                  <span>Dedicated SEO strategist & weekly ROI performance reviews</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* --- LEAD GENERATION BANNER --- */}
        <div
          className={`rounded-3xl p-8 sm:p-12 border text-center space-y-6 ${
            isDark
              ? 'bg-gradient-to-r from-[#0D2A4A] via-[#061426] to-[#0D2A4A] border-[#38A8FF]/30 shadow-2xl'
              : 'bg-gradient-to-r from-blue-50 via-white to-blue-50 border-blue-200'
          }`}
        >
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/40">
            <ShieldCheck className="w-7 h-7" />
          </div>

          <div className="space-y-2 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need Help Fixing Your SEO Issues?
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Get expert help from LogicSphere Solutions to improve your website's technical SEO, performance, and search visibility. We fix the errors so you capture high-intent buyers.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all shadow-lg hover:shadow-[#38A8FF]/25 flex items-center gap-2 cursor-pointer"
            >
              <span>Get a Free SEO Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/seo-tools/audit"
              className={`px-8 py-3.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#061426] border-slate-700 text-slate-200 hover:text-white hover:border-[#38A8FF]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Request a Detailed SEO Audit</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
