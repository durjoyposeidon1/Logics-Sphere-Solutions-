import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IndustriesSection } from '../components/IndustriesSection';
import { ScrollRevealHeading, ScrollRevealCard } from '../components/animations';
import {
  ChevronRight,
  Building,
  Activity,
  ShoppingBag,
  Briefcase,
  Layers,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Target
} from 'lucide-react';

interface IndustriesPageProps {
  onOpenConsultation: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onOpenConsultation }) => {
  const navigate = useNavigate();

  const handleConsultIndustry = (industryName: string) => {
    navigate(`/contact?objective=${encodeURIComponent(`Growth Strategy for ${industryName}`)}`);
  };

  const industryPlaybooks = [
    {
      title: 'Real Estate & Property Developers',
      icon: Building,
      summary: 'Capture high-net-worth investors, first-time homebuyers, and commercial tenants with laser-targeted lead funnels.',
      painPoint: 'Tire-kickers with fake phone numbers and high cost-per-lead on generic portals.',
      solution: 'Qualification surveys filtering by budget and pre-approval status before property viewing appointments are scheduled.',
      keyChannels: ['Google Search (Luxury Apartments)', 'Meta Video Showcases', 'WhatsApp Chat Automation'],
      expectedCPL: '$18 - $35 per pre-qualified buyer',
    },
    {
      title: 'Healthcare, Dental & Specialized Clinics',
      icon: Activity,
      summary: 'Fill treatment calendars with patients seeking cosmetic dentistry, elective procedures, and specialized medical care.',
      painPoint: 'Strict ad policy compliance and unbooked inquiries dropping off without appointments.',
      solution: 'HIPAA-conscious messaging, single-theme local search campaigns, and one-tap WhatsApp instant booking.',
      keyChannels: ['Google Local Service Ads', 'Call-Only Search Ads', 'Patient Video Testimonials'],
      expectedCPL: '$25 - $45 per booked consultation',
    },
    {
      title: 'B2B & Professional Consultancies',
      icon: Briefcase,
      summary: 'Attract corporate executives, CTOs, and managing directors for high-ticket service contracts and software demos.',
      painPoint: 'Long sales cycles and difficulty reaching high-level corporate decision-makers online.',
      solution: 'Gated benchmark reports, high-intent Google Search for service terms, and dynamic retargeting sequences.',
      keyChannels: ['Google B2B Search', 'Executive LinkedIn Funnels', 'Automated Email CRM Sequences'],
      expectedCPL: '$45 - $95 per enterprise discovery call',
    },
    {
      title: 'E-Commerce & High-Growth D2C Brands',
      icon: ShoppingBag,
      summary: 'Scale customer acquisition with high blended ROAS across paid social and search shopping channels.',
      painPoint: 'High customer acquisition cost (CAC) and tracking blindness following privacy updates.',
      solution: 'Meta CAPI server-side tracking, aggressive weekly UGC hook testing sprints, and high-converting cart-recovery funnels.',
      keyChannels: ['Meta CAPI Video Ads', 'Google Shopping & PMax', 'Klaviyo Email Retargeting'],
      expectedCPL: '3.5x - 5.2x Blended ROAS',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* 1. Header Banner */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Industries We Serve</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Specialized Sector Growth</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Tailored Acquisition Playbooks for Your Exact Market.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              Marketing strategy is never one-size-fits-all. What works for an e-commerce brand fails for a luxury real estate brokerage. We build custom funnels engineered for your specific buyer psychology.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2EA8FF]" />
                <span>Sector-Specific Conversion Copywriting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Audience Intent Segmentation</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Industries Interactive Grid */}
      <IndustriesSection onConsultIndustry={handleConsultIndustry} />

      {/* 3. Deep-Dive Sector Playbooks */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealHeading
          badge="Specialized Blueprints"
          badgeIcon={Layers}
          title="Industry Benchmarks & Growth Architectures"
          highlightWords={['Benchmarks', 'Growth', 'Architectures']}
          description="See how we approach pain points, channels, and deliverable targets across specialized sectors."
          align="center"
          threshold={0.2}
          showAccentLine={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industryPlaybooks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollRevealCard
                key={idx}
                index={idx}
                staggerStep={0.12}
                animation="slideUp"
                hoverLift={true}
                className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:border-[#2EA8FF]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#071A2F]">{item.title}</h3>
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                        Target: {item.expectedCPL}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <div className="space-y-3 mb-6 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-100 text-slate-700">
                      <strong className="text-red-700 block mb-0.5">Common Market Pain Point:</strong>
                      {item.painPoint}
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-slate-700">
                      <strong className="text-[#0070F3] block mb-0.5">The LogicSphere Funnel:</strong>
                      {item.solution}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Primary Advertising Channels:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.keyChannels.map((ch) => (
                        <span key={ch} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleConsultIndustry(item.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#071A2F] hover:bg-[#0D2A4A] text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>Request Strategy for {item.title.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  </button>
                </div>

              </ScrollRevealCard>
            );
          })}
        </div>
      </section>

      {/* 4. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#071A2F] rounded-3xl p-8 sm:p-12 text-white text-center border border-[#0D2A4A] shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Don't See Your Specific Industry Listed?
          </h3>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8">
            Our data-driven customer acquisition methodology applies to any business with high-value transactions. Schedule a free discovery session to review your unit economics.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            <span>Book a Custom Sector Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
