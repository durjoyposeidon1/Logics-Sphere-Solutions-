import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ServiceId } from '../types';
import {
  Search,
  Share2,
  Target,
  MessagesSquare,
  Code2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Zap,
  BarChart3,
  Layers,
  Check,
  PhoneCall,
  ChevronRight,
  Globe,
  Cpu
} from 'lucide-react';

interface ServicesPageProps {
  onOpenConsultation: () => void;
}

interface ServiceDetail {
  id: ServiceId;
  title: string;
  category: string;
  tagline: string;
  icon: React.ElementType;
  description: string;
  badge: string;
  idealFor: string;
  keyDeliverables: string[];
  strategyHighlights: string[];
  techStack: string[];
  timeline: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenConsultation }) => {
  const [searchParams] = useSearchParams();
  const initialService = (searchParams.get('service') as ServiceId) || 'all';
  const [activeTab, setActiveTab] = useState<string>(initialService);

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setActiveTab(serviceParam);
      const element = document.getElementById(serviceParam);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [searchParams]);

  const allServices: ServiceDetail[] = [
    {
      id: 'digital-marketing',
      title: 'Full-Funnel Digital Marketing',
      category: 'Holistic Growth',
      tagline: 'Synchronized Acquisition Architecture That Converts',
      icon: Globe,
      badge: 'Comprehensive',
      description: 'We architect and execute synchronized digital marketing systems combining paid search, performance social ads, conversion landing pages, and lead qualification funnels into one predictable revenue engine.',
      idealFor: 'Growth-minded small to midsize businesses, clinics, and B2B firms looking to replace disjointed marketing tasks with a unified acquisition strategy.',
      keyDeliverables: [
        'Multi-channel inbound lead funnels (Search + Social)',
        'Comprehensive market and competitor intelligence mapping',
        'Lead qualification survey forms & CRM synchronization',
        'Server-side Google Tag Manager (GTM) telemetry & Meta CAPI',
        'Weekly transparent pipeline reporting with founder Shantono Mitra',
      ],
      strategyHighlights: [
        'Cross-platform intent matching (Google Search + Meta Retargeting)',
        'Full-funnel attribution tracking with zero data leaks',
        'Direct founder collaboration and weekly executive reviews',
      ],
      techStack: ['Google Ads', 'Meta Ads', 'GA4', 'GTM', 'Looker Studio', 'React'],
      timeline: 'Deployment in 5-7 business days',
    },
    {
      id: 'lead-generation',
      title: 'High-Converting Lead Generation',
      category: 'Full-Funnel Acquisition',
      tagline: 'Predictable Inbound Client Pipelines',
      icon: Target,
      badge: 'Most Popular',
      description: 'We architect and manage automated client acquisition funnels that capture high-intent buyers, filter unqualified tire-kickers, and route booked meetings directly to your sales team.',
      idealFor: 'Real estate brokers, medical clinics, luxury services, and B2B firms requiring high-ticket leads.',
      keyDeliverables: [
        'Multi-channel inbound lead funnels (Search + Social)',
        'Conversion-optimized custom lead capture landing pages',
        'Lead qualification survey forms & CRM synchronization',
        'Instant SMS & WhatsApp alert triggers for new inquiries',
        'Weekly pipeline value and cost-per-acquisition reporting',
      ],
      strategyHighlights: [
        'Audience intent mapping before spending a single dollar',
        'Multi-stage qualification to filter out tire-kickers',
        'Automated calendar scheduling integration (Calendly/HubSpot)',
      ],
      techStack: ['Meta Ads API', 'Google Ads', 'Zapier', 'Make', 'Webhooks', 'GA4'],
      timeline: 'Deployment in 5-7 business days',
    },
    {
      id: 'google-ads',
      title: 'Google Ads & High-Intent Search',
      category: 'Paid Search Marketing',
      tagline: 'Capture Active Buyers at the Exact Moment of Intent',
      icon: Search,
      badge: 'Intent Driven',
      description: 'Stop burning budget on irrelevant keywords. We build search, performance max, and remarketing campaigns engineered to convert active searches into paying customers.',
      idealFor: 'Businesses where prospects actively search for solutions with immediate purchase urgency.',
      keyDeliverables: [
        'Exhaustive high-intent keyword research and search query structuring',
        'High-converting, persuasive ad copy written by conversion copywriters',
        'Aggressive negative keyword list maintenance to cut ad waste',
        'Server-side conversion tracking & automated Smart Bidding calibration',
        'Competitor search auction intelligence and weekly transparent reports',
      ],
      strategyHighlights: [
        'Zero ad waste: rigorous negative keyword filtering',
        'Single-Theme Ad Groups (STAG) for maximum Quality Score',
        'Landing page message matching to maximize conversion rate',
      ],
      techStack: ['Google Ads', 'Google Tag Manager', 'Google Analytics 4', 'Looker Studio'],
      timeline: 'Campaign live within 4-6 business days',
    },
    {
      id: 'meta-ads',
      title: 'Meta Ads (Facebook & Instagram)',
      category: 'Paid Social Performance',
      tagline: 'Scalable Brand Awareness & Dynamic Retargeting',
      icon: Share2,
      badge: 'Scale Engine',
      description: 'Generate qualified demand through laser-focused Facebook and Instagram campaigns using hook-focused creative assets, lookalike audiences, and high-converting lead funnels.',
      idealFor: 'Brands that need visual storytelling, luxury appeal, and hyper-targeted demographic reach.',
      keyDeliverables: [
        'Custom Audience curation and Lookalike modeling based on your best buyers',
        'Multi-format creative execution (Reels, Carousels, Instant Experiences)',
        'Meta Conversions API (CAPI) server-side tracking setup',
        'Multi-stage retargeting to capture abandoned inquiries',
        'Continuous creative A/B testing and algorithmic scaling',
      ],
      strategyHighlights: [
        'Conversions API (CAPI) implementation to bypass iOS tracking loss',
        'Hook-retain-convert video & visual ad creative frameworks',
        'Granular local radius targeting for physical clinics and developments',
      ],
      techStack: ['Meta Business Manager', 'Meta CAPI', 'Canva Pro', 'Figma', 'Zapier'],
      timeline: 'Campaign launch in 5 business days',
    },
    {
      id: 'web-development',
      title: 'Conversion Web & Landing Page Engineering',
      category: 'Technical Solutions',
      tagline: 'Lightning-Fast, Conversion-Engineered Digital Assets',
      icon: Code2,
      badge: 'Core Asset',
      description: 'A great ad campaign fails if the landing page is slow, confusing, or broken. We build bespoke, lightning-fast landing pages engineered specifically to maximize conversion rates.',
      idealFor: 'Companies experiencing low landing page conversion rates or launching new premium campaigns.',
      keyDeliverables: [
        'Custom responsive landing page design optimized for mobile and desktop',
        'Sub-second page load times with 95+ Google PageSpeed score',
        'Clean form flows with instant client verification',
        'Direct CRM, email, and WhatsApp integration',
        'Full tracking telemetry (Google Tag Manager, Meta Pixel, Hotjar)',
      ],
      strategyHighlights: [
        'Zero-clutter, conversion-focused wireframing and copywriting',
        'Mobile-first responsive architecture designed for speed',
        'Heatmap tracking and post-launch A/B split-testing',
      ],
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare', 'GTM'],
      timeline: 'Turnaround in 7-10 business days',
    },
    {
      id: 'social-media',
      title: 'Strategic Social Media & Content Growth',
      category: 'Organic Authority',
      tagline: 'Build Long-Term Digital Brand Equity & Community Trust',
      icon: MessagesSquare,
      badge: 'Brand Authority',
      description: 'Position your business as the recognized market authority. We establish structured content calendars, executive thought leadership, and trust-building social touchpoints.',
      idealFor: 'Businesses wanting to build authority, nurture prospects, and create organic referral loops.',
      keyDeliverables: [
        'Editorial content calendar strategy tailored to your target demographic',
        'Executive branding and LinkedIn/Facebook company page management',
        'Visual asset production (infographics, carousels, video reels)',
        'Engagement monitoring and proactive community interaction',
        'Monthly reach, engagement, and follower sentiment analysis',
      ],
      strategyHighlights: [
        'Consistent aesthetic and high-value educational content pillars',
        'Founder thought leadership highlighting real-world expertise',
        'Strategic conversion calls-to-action seamlessly woven into posts',
      ],
      techStack: ['Meta Suite', 'Buffer', 'Figma', 'Notion', 'Canva Pro'],
      timeline: 'Monthly ongoing retainer (bi-weekly sprints)',
    },
    {
      id: 'seo',
      title: 'Search Engine Optimization (SEO)',
      category: 'Organic Growth',
      tagline: 'Technical Cleanliness, Topical Authority & Sustainable Rankings',
      icon: TrendingUp,
      badge: 'Long-Term ROI',
      description: 'We implement rigorous technical SEO, semantic Schema.org structured data, on-page content architecture, and local citation optimization to earn sustainable top rankings on Google without risky shortcuts.',
      idealFor: 'Companies seeking sustainable organic traffic, local market dominance, and long-term search engine visibility.',
      keyDeliverables: [
        'Comprehensive technical site audit diagnosing 25+ ranking signals',
        'Schema.org JSON-LD structured data for rich search results',
        'Semantic on-page heading structure and keyword silo mapping',
        'Google Business Profile and Name, Address, Phone (NAP) citation tuning',
        'Core Web Vitals speed optimization and mobile usability enhancements',
      ],
      strategyHighlights: [
        '100% Google Search Central compliant white-hat optimization',
        'Zero spam backlinks or artificial manipulation',
        'Transparent bi-weekly technical health reviews and Search Console reporting',
      ],
      techStack: ['Search Console', 'Schema.org', 'Lighthouse', 'Looker Studio', 'GTM'],
      timeline: 'Technical fixes in 7 days; compounding rankings in 60-90 days',
    },
    {
      id: 'software-development',
      title: 'Custom Software Development & ERP/POS Systems',
      category: 'Enterprise Engineering',
      tagline: 'Tailor-Made Business Management, Inventory, POS, ERP & Automation Systems',
      icon: Cpu,
      badge: 'High Value Architecture',
      description: 'End-to-end custom software solutions built to digitize, streamline, and scale modern organizations. From intuitive POS & billing systems to multi-branch ERPs, automated accounting, and specialized institutional management suites.',
      idealFor: 'Enterprises, retail chains, wholesalers, healthcare clinics, educational institutions, and fast-growing businesses needing custom software tailored to their exact workflows.',
      keyDeliverables: [
        'Business Management Software: Centralized operational workflows, KPI analytics & team oversight',
        'Inventory & Stock Management: Multi-warehouse tracking, barcode/QR, real-time alerts & supplier requisitions',
        'POS & Billing Software: Ultra-fast offline-first checkout, thermal printing, multi-counter & split payments',
        'Accounting Management System: Double-entry ledgers, automated P&L, balance sheets, VAT/tax filing & bank reconciliation',
        'Custom CRM & ERP Solutions: End-to-end sales pipelines, procurement, manufacturing & enterprise resources',
        'HR & Employee Management: Biometric attendance integration, automated payroll calculation, leave & performance',
        'School & Hospital Management Software: Student admissions/fees/exams & clinical OPD/IPD/prescriptions/billing',
      ],
      strategyHighlights: [
        'Secure multi-tier role-based access control (RBAC) with complete audit logging',
        'Automated local & cloud database backups with 99.9% high-availability guarantees',
        'Responsive web, desktop, and tablet interfaces with seamless hardware integration (printers, barcode scanners)',
      ],
      techStack: ['React', 'Node.js / Express', 'PostgreSQL / Cloud SQL', 'TypeScript', 'Docker', 'REST / GraphQL'],
      timeline: 'Modular deployments in 3–6 weeks; custom enterprise phases in 6–10 weeks',
    },
  ];

  const filteredServices = activeTab === 'all'
    ? allServices
    : allServices.filter(s => s.id === activeTab);

  return (
    <div className="pt-24 pb-20 bg-transparent text-white min-h-screen">
      
      {/* 1. Page Header & Value Proposition */}
      <section className="bg-transparent text-white py-14 lg:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Services & Capabilities</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Stack Growth Engineering</span>
            </div>
            
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Engineered for High-Intent Lead Acquisition & Scalable ROI.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              We don't sell random marketing tasks or vanity metrics. Every service we deliver is an engineered component of a repeatable client acquisition engine designed to drive verified revenue.
            </p>

            {/* Operational Standards Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
              <div>
                <span className="block text-2xl font-black text-[#2EA8FF]">100%</span>
                <span className="text-xs text-slate-400">Ad Account Ownership</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">Server-Side</span>
                <span className="text-xs text-slate-400">CAPI &amp; GA4 Tracking</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-[#2EA8FF]">5–7 Days</span>
                <span className="text-xs text-slate-400">Onboarding Sprint</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">Direct</span>
                <span className="text-xs text-slate-400">Founder-Led Strategy</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Interactive Service Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-transparent border border-white/15 backdrop-blur-md rounded-2xl p-2.5 shadow-xl flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#38A8FF] text-[#061426] shadow-md font-extrabold'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            All Capabilities ({allServices.length})
          </button>
          {allServices.map((service) => {
            const Icon = service.icon;
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0066CC] text-white shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{service.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Detailed Services Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-transparent">
        <div className="space-y-12">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="bg-transparent rounded-3xl border border-white/15 shadow-sm overflow-hidden hover:border-[#38A8FF]/60 transition-all duration-300 backdrop-blur-[2px]"
              >
                {/* Header Strip */}
                <div className="p-6 sm:p-8 bg-white/5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-[#0070F3] uppercase tracking-wider">{service.category}</span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[11px] font-bold text-[#0070F3] border border-blue-200">
                          {service.badge}
                        </span>
                      </div>
                      <h2 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-sm">{service.title}</h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-300 font-mono hidden md:inline">Speed: {service.timeline}</span>
                    <button
                      onClick={onOpenConsultation}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      <span>Inquire for This Service</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#48D8FF]" />
                    </button>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Column: Description & Strategic Pillars */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Service Overview</h4>
                      <p className="text-base text-slate-200 leading-relaxed">{service.description}</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-xs font-bold text-[#48D8FF] block mb-1">🎯 Ideal Match For:</span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{service.idealFor}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Core Strategy Highlights</h4>
                      <ul className="space-y-2">
                        {service.strategyHighlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                            <Zap className="w-4 h-4 text-[#38A8FF] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Chips */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Technology & Platforms</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key Deliverables Card */}
                  <div className="lg:col-span-5 bg-white/5 p-6 rounded-2xl border border-white/15 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contract Deliverables</h4>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {service.keyDeliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                              ✓
                            </span>
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <Link
                        to={`/services/${service.id}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-all border border-white/15"
                      >
                        <span>View Dedicated Specifications</span>
                        <ChevronRight className="w-4 h-4 text-[#38A8FF]" />
                      </Link>

                      <Link
                        to={`/contact?service=${service.id}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-xs sm:text-sm transition-all shadow-md"
                      >
                        <span>Start With {service.title.split(' ')[0]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Agency Comparison Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-transparent">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold uppercase tracking-wider text-[#48D8FF] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#38A8FF]" />
            <span>The LogicSphere Difference</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white tracking-tight mb-3 drop-shadow-md">
            How We Compare to Generic Agencies
          </h3>
          <p className="text-sm text-slate-200">
            Compare our engineered, revenue-aligned methodology with typical outsourced marketing providers.
          </p>
        </div>

        <div className="bg-transparent rounded-3xl border border-white/15 shadow-sm overflow-hidden backdrop-blur-[2px]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-white/10 text-white border-b border-white/10">
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider">Evaluation Pillar</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-[#48D8FF] bg-[#38A8FF]/10">
                    LogicSphere Solutions
                  </th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-slate-300">
                    Typical Marketing Agency
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  {
                    pillar: 'Primary Focus',
                    us: 'Cost-per-Acquisition (CPA), qualified leads & verified revenue',
                    others: 'Vanity impressions, raw clicks, and meaningless views',
                  },
                  {
                    pillar: 'Tracking & Attribution',
                    us: 'Server-side CAPI + GTM telemetry + CRM lead handshake',
                    others: 'Basic pixel setup with broken post-iOS14 attribution',
                  },
                  {
                    pillar: 'Landing Page Execution',
                    us: 'Custom high-speed React/TS conversion pages included',
                    others: 'Points traffic to your existing, unoptimized home page',
                  },
                  {
                    pillar: 'Leadership & Accountability',
                    us: 'Direct access to founder Shantono Mitra & senior strategist',
                    others: 'Handed off to inexperienced junior account managers',
                  },
                  {
                    pillar: 'Contracts & Lock-ins',
                    us: 'Performance-driven transparent deliverables with no hostage assets',
                    others: 'Inflexible 6–12 month lock-ins with high cancellation fees',
                  },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-bold text-white">{row.pillar}</td>
                    <td className="py-4 px-6 font-medium text-[#48D8FF] bg-[#38A8FF]/5">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{row.us}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-300">
                      <span>{row.others}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Direct CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-transparent rounded-3xl p-8 sm:p-12 text-white text-center border border-white/20 shadow-2xl backdrop-blur-[3px]">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 drop-shadow-md">
            Ready to Build a Predictable Acquisition Channel?
          </h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mb-8 drop-shadow-sm">
            Schedule a free 30-minute growth roadmap session with founder Shantono Mitra. We will audit your current ads and show you exactly where leads are being lost.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-extrabold text-sm transition-all shadow-lg cursor-pointer"
            >
              <span>Schedule Free Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/15"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Us Directly</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
