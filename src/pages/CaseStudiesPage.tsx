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
  ArrowRight,
  Building,
  Activity,
  ShoppingBag,
  Briefcase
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
      solution: 'We engineered a multi-step survey qualification funnel with verified phone number authentication, deployed localized Google Search campaigns for commercial keywords, and targeted high-net-worth expats via Instagram video reels.',
      metrics: [
        { label: 'Attributed Pipeline', value: '$3.2M+' },
        { label: 'Cost-Per-Verified-Buyer', value: '$24.50' },
        { label: 'Inquiry Qualification Rate', value: '78%' },
        { label: 'Target Market ROI', value: '4.8x' },
      ],
      tags: ['Meta Ads (CAPI)', 'Google Search STAG', 'Conversion Landing Funnel', 'WhatsApp Webhook'],
    },
    {
      id: 'healthcare-specialty',
      category: 'Healthcare',
      icon: Activity,
      client: 'NovaMed Aesthetic & Dental Specialty Clinic',
      title: 'Scaling Private Surgical Consultations by 140% While Slashing CPL by 42%',
      challenge: 'The clinic had their ad accounts suspended repeatedly due to medical policy violations by their previous agency, while their landing page took 4.5 seconds to load on mobile.',
      solution: 'We rebuilt compliant ad creatives using educational doctor-led video hooks, launched a sub-second Next.js landing page with direct doctor calendar booking, and utilized Google Local Search Ads with negative keyword sculpting.',
      metrics: [
        { label: 'Booked Consultations', value: '+140%' },
        { label: 'Cost-Per-Lead (CPL)', value: '-42%' },
        { label: 'Mobile PageSpeed Score', value: '98/100' },
        { label: 'Monthly Private Revenue', value: '+$84k' },
      ],
      tags: ['Google Local Ads', 'Meta Reels', 'Sub-Second Web Dev', 'HIPAA/Policy Compliant'],
    },
    {
      id: 'b2b-saas-enterprise',
      category: 'B2B',
      icon: Briefcase,
      client: 'CloudFlow ERP Solutions',
      title: 'Acquiring 85+ Enterprise Demo Bookings for High-Ticket Supply Chain Software',
      challenge: 'Long enterprise sales cycles and difficulty filtering out micro-businesses with no budget for their $25,000/year enterprise software package.',
      solution: 'We deployed gated whitepaper funnels targeting verified CTOs and Operations Directors, sculpted Google Search for ERP migration intent, and built custom retargeting sequences.',
      metrics: [
        { label: 'Enterprise Demos', value: '85+' },
        { label: 'Demo-to-Deal Rate', value: '28%' },
        { label: 'Cost Per Demo (CAC)', value: '$68.00' },
        { label: 'Pipeline Value Added', value: '$1.4M' },
      ],
      tags: ['B2B Search Ads', 'Executive Lead Funnels', 'CRM Automation', 'Looker Studio'],
    },
    {
      id: 'd2c-ecommerce-growth',
      category: 'E-Commerce',
      icon: ShoppingBag,
      client: 'Aura Lifestyle Apparel',
      title: 'Scaling D2C Monthly Revenue from $15K to $92K with 3.8x Blended ROAS',
      challenge: 'iOS 14 tracking blind-spots meant the client had no idea which Facebook ads were generating sales, resulting in declining ROAS and ad spend paralysis.',
      solution: 'We set up server-side Meta Conversions API (CAPI), launched Performance Max shopping feeds, and ran rapid 7-day creative testing sprints on TikTok and Meta.',
      metrics: [
        { label: 'Monthly Revenue', value: '$92,000' },
        { label: 'Blended ROAS', value: '3.8x' },
        { label: 'Returning Customer Rate', value: '34%' },
        { label: 'Total Tracked Orders', value: '4,200+' },
      ],
      tags: ['Meta Conversions API', 'Google Performance Max', 'Creative Testing', 'Shopify Speed Optimization'],
    },
  ];

  const filtered = filter === 'all'
    ? caseStudies
    : caseStudies.filter(c => c.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="pt-24 pb-20 bg-transparent text-white min-h-screen">
      
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-transparent text-white py-14 lg:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <FloatingGradientOrbs count={2} opacity={0.15} blurAmount={80} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-[#38A8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#38A8FF]">Case Studies & Performance</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold text-[#48D8FF] uppercase tracking-wider mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Verifiable Case Studies</span>
            </div>

            <TextRevealAnimation
              as="h1"
              text="Measurable Client Growth. Real Pipelines Generated."
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 drop-shadow-md"
              highlightWords={['Real', 'Pipelines', 'Generated.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#70C5FF] to-white"
            />

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6 drop-shadow-sm">
              Review documented client case studies showing how our data-driven ad funnels, conversion web engineering, and audience targeting generate sustainable revenue.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="block text-2xl font-black text-[#48D8FF]">$4.5M+</span>
                <span className="text-xs text-slate-300">Total Pipeline Built</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-white">4.1x</span>
                <span className="text-xs text-slate-300">Average ROAS</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-[#48D8FF]">45,000+</span>
                <span className="text-xs text-slate-300">Inbound Leads</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-emerald-400">94%</span>
                <span className="text-xs text-slate-300">Client Retention</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Performance Metrics Component */}
      <PerformanceSection />

      {/* 3. Deep-Dive Case Studies List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
              Featured Client Transformations
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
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
          {filtered.map((study) => {
            const Icon = study.icon;
            return (
              <StaggerCard
                key={study.id}
                hoverLift={false}
                className="bg-transparent rounded-3xl border border-white/15 shadow-sm overflow-hidden hover:border-[#38A8FF]/50 transition-all duration-300 backdrop-blur-[2px]"
              >
                <div className="p-6 sm:p-8 bg-white/5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#48D8FF]">{study.category} Case Study</span>
                      <h3 className="text-lg font-bold text-white drop-shadow-sm">{study.client}</h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-snug drop-shadow-sm">
                    {study.title}
                  </h4>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20">
                      <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                        The Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                        The LogicSphere Solution
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Banner */}
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-white">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#48D8FF] block mb-4">
                      Verified Campaign Outcomes
                    </span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {study.metrics.map((m, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                          <span className="text-xs text-slate-300 block mb-1">{m.label}</span>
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
        <div className="bg-transparent rounded-3xl p-8 sm:p-12 text-white text-center border border-white/20 shadow-2xl backdrop-blur-[3px]">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 drop-shadow-md">
            Want Similar Results For Your Business?
          </h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto mb-8 drop-shadow-sm">
            Let us conduct a complimentary review of your current advertising and website funnel. We’ll show you the exact areas where you can scale ROI.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            <span>Book Your Free Growth Strategy Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
