import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PerformanceSection } from '../components/PerformanceSection';
import {
  TextRevealAnimation,
  FloatingGradientOrbs,
  StaggerContainer,
  StaggerCard,
} from '../components/animations';
import {
  ChevronRight,
  Layers,
  ArrowRight,
  Building,
  Activity,
  ShoppingBag,
  Cpu,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

interface CaseStudiesPageProps {
  onOpenConsultation: () => void;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onOpenConsultation }) => {
  const [filter, setFilter] = useState<string>('all');

  const blueprints = [
    {
      id: 'real-estate-qualification-funnel',
      category: 'Real Estate',
      icon: Building,
      subtitle: 'High-Intent Local Search + Multi-Step Buyer Qualification',
      title: 'Eliminating Unqualified Real Estate Leads with Budget-Gated Funnels',
      challenge:
        'Property developers and brokers frequently lose budget on single-click native ad forms that deliver outdated contact details and browsers who have no financing readiness.',
      solution:
        'Our architecture pairs exact-match neighborhood Google Search campaigns and authentic property walkthrough Reels with a dedicated 4-step qualification landing page (intent, horizon, price tier, financing status) routed directly to WhatsApp Business and CRM pipelines.',
      architectureSpecs: [
        { label: 'Qualification Gate', value: '4-Step Survey' },
        { label: 'Lead Routing', value: 'Instant WhatsApp' },
        { label: 'Tracking Stack', value: 'GTM + Meta CAPI' },
        { label: 'Primary KPI', value: 'Cost / Qualified Tour' },
      ],
      tags: ['Meta Ads (CAPI)', 'Google Search STAG', 'Qualification Funnel', 'WhatsApp Webhook'],
    },
    {
      id: 'healthcare-appointment-engine',
      category: 'Healthcare',
      icon: Activity,
      subtitle: 'Policy-Compliant Local Search & Direct Clinic Scheduling',
      title: 'Building Policy-Safe Patient Acquisition & Sub-Second Clinic Booking Flows',
      challenge:
        'Medical and dental clinics regularly experience ad disapprovals from aggressive claims alongside high mobile drop-off rates caused by slow, bloated appointment forms.',
      solution:
        'We structure educational physician-led creative assets compliant with healthcare advertising guidelines, paired with lightweight React booking pages, LocalBusiness Schema.org markup, and automated Google Business Profile review workflows.',
      architectureSpecs: [
        { label: 'Ad Compliance', value: 'Policy-Safe Copy' },
        { label: 'Mobile Speed Target', value: '< 1.5s Load' },
        { label: 'Local Authority', value: 'Schema + GBP' },
        { label: 'Primary KPI', value: 'Cost / Booked Visit' },
      ],
      tags: ['Google Local Ads', 'Educational Video', 'Sub-Second Web Dev', 'LocalBusiness Schema'],
    },
    {
      id: 'enterprise-software-erp-pos',
      category: 'Software & ERP',
      icon: Cpu,
      subtitle: 'Custom Business Management, POS Billing, Inventory & Double-Entry Accounting',
      title: 'Replacing Fragmented Spreadsheets with Unified Multi-Branch ERP & POS Systems',
      challenge:
        'Growing wholesalers, retail chains, schools, and hospitals suffer from stock discrepancies, manual billing bottlenecks, and delayed financial reconciliation when relying on disconnected spreadsheets.',
      solution:
        'LogicSphere engineers custom web and offline-capable software connecting real-time barcode/QR stock tracking, fast thermal-printer POS counters, double-entry general ledgers, biometric HR payroll, and role-based audit trails into one centralized database.',
      architectureSpecs: [
        { label: 'Access Security', value: 'Role-Based RBAC' },
        { label: 'Inventory Sync', value: 'Multi-Branch Live' },
        { label: 'POS Checkout', value: 'Thermal + Barcode' },
        { label: 'Financial Core', value: 'Automated P&L / Tax' },
      ],
      tags: ['Inventory & Stock', 'POS & Billing', 'Double-Entry Accounting', 'Custom CRM / ERP'],
    },
    {
      id: 'd2c-ecommerce-attribution',
      category: 'E-Commerce',
      icon: ShoppingBag,
      subtitle: 'Server-Side Conversions API (CAPI) & Structured Creative Testing',
      title: 'Restoring Post-iOS Attribution & Scaling Online Storefronts Responsibly',
      challenge:
        'Client-side browser pixels routinely under-report 20–35% of online purchases due to ad blockers and browser privacy restrictions, starving bidding algorithms of accurate purchase signals.',
      solution:
        'We deploy server-side Google Tag Manager containers and deduplicated Meta Conversions API events alongside Shopping feed hygiene, fast mobile checkout engineering, and Blended MER financial tracking.',
      architectureSpecs: [
        { label: 'Attribution Model', value: 'Server-Side CAPI' },
        { label: 'Financial North Star', value: 'Blended MER' },
        { label: 'Creative Cadence', value: 'Weekly Hooks' },
        { label: 'Primary KPI', value: 'Net Margin ROAS' },
      ],
      tags: ['Meta Conversions API', 'Google Shopping', 'Server-Side GTM', 'Blended MER'],
    },
  ];

  const filtered =
    filter === 'all'
      ? blueprints
      : blueprints.filter((b) => b.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="pt-24 pb-20 bg-transparent text-white min-h-screen">
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-transparent text-white py-14 lg:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <FloatingGradientOrbs count={2} opacity={0.15} blurAmount={80} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-[#38A8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#38A8FF]">Solution Blueprints</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold text-[#48D8FF] uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Implementation Blueprints &amp; Architectures</span>
            </div>

            <TextRevealAnimation
              as="h1"
              text="Engineered Growth Systems & Software Blueprints."
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 drop-shadow-md"
              highlightWords={['Growth', 'Systems', 'Blueprints.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#70C5FF] to-white"
            />

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6 drop-shadow-sm">
              Examine how LogicSphere Solutions architects full-funnel paid acquisition, server-side attribution, and custom ERP/POS software tailored to distinct industry bottlenecks.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-[#48D8FF]">100%</span>
                <span className="text-xs text-slate-300">Client Account Ownership</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-white">Server-Side</span>
                <span className="text-xs text-slate-300">CAPI &amp; GA4 Telemetry</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-[#48D8FF]">8 Modules</span>
                <span className="text-xs text-slate-300">Marketing &amp; Custom Software</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-emerald-400">Direct</span>
                <span className="text-xs text-slate-300">Founder Strategy Oversight</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Embedded Methodology & Tracking Component */}
      <PerformanceSection />

      {/* 3. Solution Blueprints List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
              Industry Implementation Architectures
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Select a vertical to inspect our problem-diagnosis methodology, technical stack, and core KPIs tracked.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Blueprints' },
              { id: 'real estate', label: 'Real Estate' },
              { id: 'healthcare', label: 'Healthcare' },
              { id: 'software', label: 'Software & ERP' },
              { id: 'e-commerce', label: 'E-Commerce' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#38A8FF] text-[#061426] shadow-md font-extrabold'
                    : 'bg-white/5 text-slate-200 border border-white/15 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <StaggerContainer stagger={0.12} delay={0.05} className="space-y-12">
          {filtered.map((bp) => {
            const Icon = bp.icon;
            return (
              <StaggerCard
                key={bp.id}
                hoverLift={false}
                className="bg-transparent rounded-3xl border border-white/15 shadow-sm overflow-hidden hover:border-[#38A8FF]/50 transition-all duration-300 backdrop-blur-[2px]"
              >
                <div className="p-6 sm:p-8 bg-white/5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#48D8FF]">
                        {bp.category} Architecture
                      </span>
                      <h3 className="text-lg font-bold text-white drop-shadow-sm">{bp.subtitle}</h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {bp.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-snug drop-shadow-sm">
                    {bp.title}
                  </h4>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20">
                      <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                        Common Industry Bottleneck
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {bp.challenge}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                        LogicSphere System Architecture
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {bp.solution}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-white">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#48D8FF] block mb-4">
                      Core Technical Specifications &amp; Tracked KPIs
                    </span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {bp.architectureSpecs.map((spec, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                          <span className="text-xs text-slate-300 block mb-1">{spec.label}</span>
                          <span className="text-base sm:text-lg font-extrabold text-white">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerContainer>
      </section>

      {/* 4. Transparency & Educational Guides Link */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-6 sm:p-8 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-[2px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-[#48D8FF] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                Transparent Reporting Over Generic Promises
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Every business operates with distinct margins, seasonality, and closing cycles. Read our technical guides on measuring true Blended MER, Customer Acquisition Cost, and software ROI before launching any campaign.
              </p>
            </div>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all shrink-0"
          >
            <BookOpen className="w-4 h-4 text-[#48D8FF]" />
            <span>Read Strategy Guides</span>
          </Link>
        </div>
      </section>

      {/* 5. Bottom Strategy CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-transparent rounded-3xl p-8 sm:p-12 text-white text-center border border-white/20 shadow-2xl backdrop-blur-[3px]">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 drop-shadow-md">
            Need a Custom Acquisition or Software Blueprint?
          </h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto mb-8 drop-shadow-sm">
            Schedule a complimentary discovery call to review your existing campaigns, landing pages, or business software requirements with founder Shantono Mitra.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            <span>Book Your Free Architecture Review</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
