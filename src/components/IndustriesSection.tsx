import React from 'react';
import { Home, Stethoscope, ShoppingBag, Store, Briefcase, ArrowRight, ShieldCheck, Layers } from 'lucide-react';
import { ScrollRevealHeading, ScrollRevealCard } from './animations';

interface IndustriesSectionProps {
  onConsultIndustry: (industryName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onConsultIndustry }) => {
  const industries = [
    {
      id: 'real-estate',
      title: 'Real Estate',
      icon: Home,
      emoji: '🏠',
      tagline: 'High-Value Property Inquiries',
      description: 'Lead generation and property marketing solutions designed to connect property developers and agents with serious buyers and investors.',
      focus: ['Targeted high-income demographic ads', 'Virtual tour & project landing pages', 'Pre-qualified lead capture questionnaires'],
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Diagnostic Centers',
      icon: Stethoscope,
      emoji: '🏥',
      tagline: 'Patient Trust & Local Discovery',
      description: 'Digital presence, patient-focused communication and local marketing that build medical authority and drive appointment bookings.',
      focus: ['Local Google search & Maps optimization', 'Patient awareness & informative content', 'Appointment & diagnostic booking funnels'],
    },
    {
      id: 'ecommerce',
      title: 'E-commerce',
      icon: ShoppingBag,
      emoji: '🛍️',
      tagline: 'Performance Scaling & Acquisition',
      description: 'Performance marketing and customer acquisition solutions focused on ROAS, cart recovery, and scaling order volume.',
      focus: ['Meta & Google Catalog shopping ads', 'Retargeting cart abandoners with dynamic offers', 'Conversion rate optimization (CRO)'],
    },
    {
      id: 'local-businesses',
      title: 'Local Businesses',
      icon: Store,
      emoji: '🏢',
      tagline: 'Local Visibility & Customer Walk-ins',
      description: 'Build visibility and generate local customer inquiries so nearby clients find you before your competitors.',
      focus: ['Geo-targeted Google & Meta ads', 'Google Business Profile ranking boosts', 'Direct call & WhatsApp click campaigns'],
    },
    {
      id: 'professional-services',
      title: 'Professional Services',
      icon: Briefcase,
      emoji: '💼',
      tagline: 'Client Authority & Pipeline',
      description: 'Strengthen your digital presence and attract qualified prospects for legal, accounting, consulting, and corporate services.',
      focus: ['B2B lead generation & search ads', 'Credibility-building website design', 'Consultation scheduling automations'],
    },
  ];

  return (
    <section id="industries" className="py-24 bg-[#071A2F]/65 backdrop-blur-md border-b border-white/10 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intersection-Observer Scroll Reveal Section Heading */}
        <ScrollRevealHeading
          badge="Industries We Serve"
          badgeIcon={Layers}
          title="Digital Solutions for Different Business Needs"
          highlightWords={['Solutions', 'Business', 'Needs']}
          description="Tailored acquisition architectures adapted to the exact buying cycle and decision points of your industry."
          threshold={0.2}
          showAccentLine={true}
        />

        {/* 5 Industry Cards with Intersection-Observer Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <ScrollRevealCard
                key={ind.id}
                index={index}
                staggerStep={0.09}
                animation="slideUp"
                hoverLift={true}
                className="group relative p-8 rounded-2xl bg-[#0D2A4A]/50 backdrop-blur-md border border-white/10 hover:border-[#2EA8FF]/50 transition-all duration-300 shadow-xl shadow-black/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-xl bg-[#071A2F]/80 border border-white/10 flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform">
                      <span>{ind.emoji}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                      Sector Focus
                    </span>
                  </div>

                  <h3
                    className="text-2xl font-bold text-white mb-1.5 group-hover:text-[#2EA8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {ind.title}
                  </h3>

                  <div className="text-xs font-semibold text-[#2EA8FF] uppercase tracking-wider mb-4">
                    {ind.tagline}
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {ind.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {ind.focus.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2EA8FF]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => onConsultIndustry(ind.title)}
                    className="w-full inline-flex items-center justify-between text-xs font-bold text-white group-hover:text-[#071A2F] bg-white/10 group-hover:bg-[#2EA8FF] px-3.5 py-2.5 rounded-lg border border-white/10 transition-colors"
                  >
                    <span>Discuss {ind.title} Strategy</span>
                    <ArrowRight className="w-4 h-4 text-[#2EA8FF] group-hover:text-[#071A2F]" />
                  </button>
                </div>
              </ScrollRevealCard>
            );
          })}

          {/* 6th Card: Other Industries with ScrollRevealCard */}
          <ScrollRevealCard
            index={5}
            staggerStep={0.09}
            animation="slideUp"
            hoverLift={true}
            className="p-8 rounded-2xl bg-gradient-to-br from-[#071A2F] to-[#0D2A4A] text-white flex flex-col justify-between border border-[#0D2A4A] hover:border-[#2EA8FF]/50 shadow-xl transition-all"
          >
            <div>
              <div className="w-14 h-14 rounded-xl bg-[#2EA8FF]/20 border border-[#2EA8FF]/30 flex items-center justify-center text-2xl mb-5">
                <span>🌐</span>
              </div>

              <span className="text-xs font-mono text-[#2EA8FF] uppercase tracking-wider block mb-2">
                Specialized Verticals
              </span>

              <h3
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                In a Different Industry?
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Our core principles—deep customer discovery, data-backed targeting, and clear conversion funnels—adapt seamlessly to any competitive business vertical.
              </p>
            </div>

            <button
              onClick={() => onConsultIndustry('General Business')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-[#071A2F] bg-white hover:bg-slate-100 transition-colors"
            >
              <span>Explore Custom Industry Fit</span>
              <ArrowRight className="w-4 h-4 text-[#0070F3]" />
            </button>
          </ScrollRevealCard>
        </div>

      </div>
    </section>
  );
};
