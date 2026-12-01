import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IndustriesSection } from '../components/IndustriesSection';
import { ScrollRevealHeading, ScrollRevealCard } from '../components/animations';
import {
  ChevronRight,
  Layers,
  CheckCircle2,
  ArrowRight,
  Building,
  Heart,
  Briefcase,
  ShoppingBag
} from 'lucide-react';

interface IndustriesPageProps {
  onOpenConsultation: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onOpenConsultation }) => {
  const navigate = useNavigate();

  const handleConsultIndustry = (industryName: string) => {
    navigate(`/contact?industry=${encodeURIComponent(industryName)}`);
  };

  const industryPlaybooks = [
    {
      title: 'Luxury & Commercial Real Estate',
      icon: Building,
      summary: 'Generate high-intent prospective buyers and qualified investors for residential developments, penthouses, and commercial plots.',
      painPoint: 'Generic lead forms produce 80% invalid contact numbers and tire-kickers who cannot afford the property.',
      solution: 'Multi-step qualification surveys, localized radius geo-fencing, and immediate WhatsApp CRM routing with verified income checks.',
      keyChannels: ['Meta CAPI Video Reels', 'Google High-Intent Search', 'Retargeting Carousels'],
      expectedCPL: 'KPI Focus: Cost Per Qualified Buyer Inquiry',
    },
    {
      title: 'Healthcare Clinics & Specialized Medical',
      icon: Heart,
      summary: 'Fill surgical and clinic schedules with private-pay patients seeking dental implants, aesthetic surgery, and cardiology.',
      painPoint: 'Strict medical advertising policy restrictions, high ad account ban rates, and high cost-per-click on broad keywords.',
      solution: 'Policy-compliant landing funnels, symptom-based educational video hooks, and single-click appointment scheduling.',
      keyChannels: ['Google Local Service Ads', 'Meta Educational Reels', 'Google Search STAG'],
      expectedCPL: 'KPI Focus: Cost Per Booked Patient Consultation',
    },
    {
      title: 'B2B & Professional Consultancies',
      icon: Briefcase,
      summary: 'Attract corporate executives, CTOs, and managing directors for high-ticket service contracts and software demos.',
      painPoint: 'Long sales cycles and difficulty reaching high-level corporate decision-makers online.',
      solution: 'Gated technical playbooks, high-intent Google Search for service terms, and dynamic retargeting sequences.',
      keyChannels: ['Google B2B Search', 'Executive LinkedIn Funnels', 'Automated Email CRM Sequences'],
      expectedCPL: 'KPI Focus: Cost Per Sales-Qualified Discovery Call',
    },
    {
      title: 'E-Commerce & High-Growth D2C Brands',
      icon: ShoppingBag,
      summary: 'Scale customer acquisition with net-margin Blended MER discipline across paid social and search shopping channels.',
      painPoint: 'High customer acquisition cost (CAC) and tracking blindness following browser privacy updates.',
      solution: 'Meta CAPI server-side tracking, structured weekly creative testing sprints, and streamlined checkout funnels.',
      keyChannels: ['Meta CAPI Video Ads', 'Google Shopping & PMax', 'Email Cart-Recovery Flows'],
      expectedCPL: 'KPI Focus: Contribution Margin & Blended MER',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-transparent text-white min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="bg-transparent text-white py-14 lg:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#38A8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-[#38A8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#38A8FF]">Industries We Serve</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold text-[#48D8FF] uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Specialized Sector Growth</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Tailored Acquisition Playbooks for Your Exact Market.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6 drop-shadow-sm">
              Marketing strategy is never one-size-fits-all. What works for an e-commerce brand fails for a luxury real estate brokerage. We build custom funnels engineered for your specific buyer psychology.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38A8FF]" />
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
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          {industryPlaybooks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollRevealCard
                key={idx}
                index={idx}
                staggerStep={0.12}
                animation="slideUp"
                hoverLift={true}
                className="bg-transparent rounded-3xl border border-white/15 p-7 shadow-sm hover:border-[#38A8FF]/60 transition-all flex flex-col justify-between backdrop-blur-[2px]"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white drop-shadow-sm">{item.title}</h3>
                      <span className="text-xs text-[#48D8FF] font-semibold">
                        {item.expectedCPL}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <div className="space-y-3 mb-6 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-slate-200">
                      <strong className="text-red-400 block mb-0.5">Common Market Pain Point:</strong>
                      {item.painPoint}
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#38A8FF]/10 border border-[#38A8FF]/20 text-slate-200">
                      <strong className="text-[#48D8FF] block mb-0.5">The LogicSphere Funnel:</strong>
                      {item.solution}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Primary Advertising Channels:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.keyChannels.map((ch) => (
                        <span key={ch} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-xs font-medium">
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleConsultIndustry(item.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>Request Strategy for {item.title.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#48D8FF]" />
                  </button>
                </div>

              </ScrollRevealCard>
            );
          })}
        </div>
      </section>

      {/* 4. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-transparent rounded-3xl p-8 sm:p-12 text-white text-center border border-white/20 shadow-2xl backdrop-blur-[3px]">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 drop-shadow-md">
            Don't See Your Specific Industry Listed?
          </h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto mb-8 drop-shadow-sm">
            Every sector has unique auction CPCs, closing rates, and gross margins. Estimate your allowable acquisition budget using our{' '}
            <Link to="/resources" className="text-[#48D8FF] underline font-semibold">
              Break-Even ROAS Calculator
            </Link>{' '}
            or schedule a complimentary discovery session to review your unit economics.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            <span>Book a Custom Sector Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
