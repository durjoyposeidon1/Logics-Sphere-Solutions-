import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PerformanceSection } from '../components/PerformanceSection';
import { TestimonialSlider } from '../components/TestimonialSlider';
import {
  TextRevealAnimation,
  FloatingGradientOrbs,
  StaggerContainer,
  StaggerCard,
} from '../components/animations';
import {
  ChevronRight,
  TrendingUp,
  BarChart2,
  DollarSign,
  ArrowRight,
  Building,
  Activity,
  ShoppingBag,
  Briefcase,
  CheckCircle2,
  Award,
  Sparkles
} from 'lucide-react';

interface CaseStudiesPageProps {
  onOpenConsultation: () => void;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onOpenConsultation }) => {
  const [filter, setFilter] = useState<string>('all');

  const caseStudies = [
    {
      id: 'real-estate-luxury',
      category: 'Real Estate',
      icon: Building,
      client: 'Apex Horizon Properties (Dhaka & Dubai)',
      title: 'Generating $3.2M+ in Luxury Property Pipeline via High-Intent Meta & Google Ads',
      challenge: 'The client was spending over $4,500/month on generic agency boost campaigns that delivered low-intent clicks and fake phone numbers. No verified luxury buyers were walking into property showings.',
      solution: 'We engineered a two-stage qualification funnel: Google Search ads targeting high-net-worth real estate buyer keywords coupled with Meta VIP video carousels. Prospects completed a 4-step financial qualification survey before booking an in-person viewing.',
      metrics: [
        { label: 'Verified Pipeline', value: '$3,240,000+' },
        { label: 'Cost Per Qualified Lead', value: '$22.40 (Down 64%)' },
        { label: 'Site Showings Booked', value: '78 in 60 Days' },
        { label: 'Direct Deals Closed', value: '4 Luxury Units' },
      ],
      tags: ['Google Ads', 'Meta CAPI', 'Lead Funnel', 'High-Net-Worth Targeting'],
    },
    {
      id: 'healthcare-specialty',
      category: 'Healthcare',
      icon: Activity,
      client: 'NovaCare Dental & Aesthetic Institute',
      title: 'Scaling High-Ticket Cosmetic Dentistry Appointments by 310% in 90 Days',
      challenge: 'High cost-per-lead on Google Ads ($110+) due to broad keyword matching that targeted non-converting inquiries like free public clinics and insurance questions.',
      solution: 'Restructured the entire Google Ads account with exact and phrase match Single-Theme Ad Groups (STAGs) for dental implants and smile makeovers. Launched high-speed mobile landing pages with one-tap WhatsApp and online calendar scheduling.',
      metrics: [
        { label: 'Appointment Increase', value: '+310%' },
        { label: 'Cost Per Booking', value: '$34.50 (Down 68%)' },
        { label: 'Google Search ROAS', value: '4.8x' },
        { label: 'Patient Show Rate', value: '91%' },
      ],
      tags: ['Search Ads', 'Mobile Landing Pages', 'WhatsApp Automation', 'Local Map Pack'],
    },
    {
      id: 'b2b-corporate',
      category: 'B2B Services',
      icon: Briefcase,
      client: 'Strata Cloud Solutions & IT Consultancy',
      title: 'Attracting Enterprise IT Contracts with Full-Funnel LinkedIn & Search Funnels',
      challenge: 'Enterprise sales team lacked predictable inbound discovery calls, relying exclusively on cold emailing with diminishing open rates.',
      solution: 'Built an executive lead-generation funnel targeting CTOs and VPs of Engineering. Created an authoritative downloadable cloud security benchmark report to capture corporate emails, followed by automated email nurturing and retargeting ads.',
      metrics: [
        { label: 'Enterprise Demos', value: '42 Qualified Calls' },
        { label: 'Contract Pipeline', value: '$840,000' },
        { label: 'Email Opt-in Rate', value: '28.4%' },
        { label: 'Closed ARR Added', value: '$210,000' },
      ],
      tags: ['B2B Lead Gen', 'Whitepaper Funnel', 'Google Search', 'CRM Automation'],
    },
    {
      id: 'ecommerce-scaling',
      category: 'E-Commerce',
      icon: ShoppingBag,
      client: 'Aura Lifestyle & Apparel',
      title: 'Achieving 4.2x Blended ROAS & 185% Revenue Surge in Q4 E-Commerce Scale',
      challenge: 'Stagnant revenue and rising ad costs on Facebook after iOS 14 updates impaired standard pixel tracking.',
      solution: 'Implemented Meta Conversions API (CAPI) on a modern headless storefront. Introduced dynamic video UGC creative testing sprints (5 new hooks per week) and high-converting cart-abandonment retargeting sequences.',
      metrics: [
        { label: 'Blended ROAS', value: '4.2x' },
        { label: 'Quarterly Revenue Growth', value: '+185%' },
        { label: 'Cart Abandon Recovery', value: '22.3%' },
        { label: 'Repeat Customer Rate', value: '+34%' },
      ],
      tags: ['Meta CAPI', 'UGC Creative Sprints', 'Dynamic Retargeting', 'Storefront Speed'],
    },
  ];

  const filtered = filter === 'all'
    ? caseStudies
    : caseStudies.filter(c => c.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        {/* Floating Gradient Orbs in Banner */}
        <FloatingGradientOrbs count={2} opacity={0.3} blurAmount={80} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Case Studies & Performance</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Verifiable Case Studies</span>
            </div>

            <TextRevealAnimation
              as="h1"
              text="Measurable Client Growth. Real Pipelines Generated."
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              highlightWords={['Real', 'Pipelines', 'Generated.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              Review documented client case studies showing how our data-driven ad funnels, conversion web engineering, and audience targeting generate sustainable revenue.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
              <div>
                <span className="block text-2xl font-black text-[#2EA8FF]">$4.5M+</span>
                <span className="text-xs text-slate-400">Total Pipeline Built</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">4.1x</span>
                <span className="text-xs text-slate-400">Average ROAS</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-[#2EA8FF]">45,000+</span>
                <span className="text-xs text-slate-400">Inbound Leads</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">94%</span>
                <span className="text-xs text-slate-400">Client Retention</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Performance Metrics Component */}
      <PerformanceSection />

      {/* 3. Deep-Dive Case Studies List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight">
              Featured Client Transformations
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Select an industry to inspect targeted acquisition architectures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Industries' },
              { id: 'real estate', label: 'Real Estate' },
              { id: 'healthcare', label: 'Healthcare' },
              { id: 'b2b', label: 'B2B' },
              { id: 'ecommerce', label: 'E-Commerce' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#071A2F] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <StaggerContainer stagger={0.12} delay={0.05} className="space-y-12">
          {filtered.map((study) => {
            const Icon = study.icon;
            return (
              <StaggerCard
                key={study.id}
                hoverLift={false}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
              >
                <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0070F3]">{study.category} Case Study</span>
                      <h3 className="text-lg font-bold text-[#071A2F]">{study.client}</h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-medium text-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <h4 className="text-xl sm:text-2xl font-extrabold text-[#071A2F] leading-snug">
                    {study.title}
                  </h4>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-red-50/50 border border-red-100">
                      <span className="text-xs font-bold text-red-700 uppercase tracking-wider block mb-1">
                        The Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                      <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                        The LogicSphere Solution
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Banner */}
                  <div className="p-6 rounded-2xl bg-[#071A2F] text-white">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#2EA8FF] block mb-4">
                      Verified Campaign Outcomes
                    </span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {study.metrics.map((m, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                          <span className="text-xs text-slate-400 block mb-1">{m.label}</span>
                          <span className="text-xl sm:text-2xl font-black text-white">{m.value}</span>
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

      {/* 4. Client Testimonials & Social Proof Slider */}
      <TestimonialSlider
        onOpenConsultation={onOpenConsultation}
        title="Direct Perspectives from Partner Executives"
        subtitle="Hear directly from the business owners, clinical directors, and tech founders whose campaigns and results are detailed above."
      />

      {/* 5. Bottom Strategy CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#071A2F] rounded-3xl p-8 sm:p-12 text-white text-center border border-[#0D2A4A] shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Want Similar Results For Your Business?
          </h3>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8">
            Let us conduct a complimentary review of your current advertising and website funnel. We’ll show you the exact areas where you can scale ROI.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            <span>Book Your Free Growth Strategy Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
