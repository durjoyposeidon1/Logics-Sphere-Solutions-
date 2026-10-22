import React from 'react';
import { Target, Search, Rocket, BarChart2, RefreshCw, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollRevealHeading, ScrollRevealCard, ScrollRevealGrid } from './animations';

export const PerformanceSection: React.FC = () => {
  const frameworkStages = [
    {
      num: '01',
      title: 'Business Goals',
      icon: Target,
      desc: 'Defining commercial targets, profit margins, and ideal customer profiles before spending a single dollar.',
    },
    {
      num: '02',
      title: 'Audience Insights',
      icon: Search,
      desc: 'Understanding search intent, friction points, and customer decision triggers across digital channels.',
    },
    {
      num: '03',
      title: 'Strategic Campaigns',
      icon: Rocket,
      desc: 'Launching laser-focused search and social ads backed by dedicated high-converting landing pages.',
    },
    {
      num: '04',
      title: 'Performance Analysis',
      icon: BarChart2,
      desc: 'Tracking verified inquiries, conversion rates, and real acquisition costs with complete transparency.',
    },
    {
      num: '05',
      title: 'Continuous Improvement',
      icon: RefreshCw,
      desc: 'Double down on winning creatives, prune wasted spend, and scale campaigns profitably.',
    },
  ];

  return (
    <section id="approach" className="py-24 bg-transparent border-b border-white/10 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intersection-Observer Scroll Reveal Section Header */}
        <ScrollRevealHeading
          badge="Our Approach to Results"
          badgeIcon={Sparkles}
          title="Focused on Meaningful Growth"
          highlightWords={['Meaningful', 'Growth']}
          description="Every business is different. That's why we focus on understanding your goals, audience and market before recommending a strategy."
          threshold={0.2}
          showAccentLine={true}
        />

        {/* Strategic Framework Flow: 5 Cards (Transparent over Video) */}
        <div className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {frameworkStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <ScrollRevealCard
                  key={stage.num}
                  index={idx}
                  staggerStep={0.08}
                  animation="slideUp"
                  hoverLift={true}
                  className="relative p-6 rounded-2xl bg-transparent border border-white/15 flex flex-col justify-between hover:border-[#2EA8FF]/60 hover:bg-white/[0.04] transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-[#2EA8FF] bg-white/10 px-2 py-0.5 rounded border border-white/15">
                        {stage.num}
                      </span>
                      <Icon className="w-5 h-5 text-[#2EA8FF] group-hover:scale-110 transition-transform" />
                    </div>

                    <h3
                      className="text-lg font-bold text-white mb-2 group-hover:text-[#2EA8FF] transition-colors drop-shadow-sm"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {stage.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                      {stage.desc}
                    </p>
                  </div>

                  {idx < frameworkStages.length - 1 && (
                    <div className="hidden md:flex justify-end mt-4 text-[#2EA8FF] font-bold text-sm">
                      →
                    </div>
                  )}
                </ScrollRevealCard>
              );
            })}
          </div>
        </div>

        {/* Commitment to Honest & Meaningful Partnerships (Transparent over Video) */}
        <ScrollRevealCard
          animation="scaleIn"
          delay={0.1}
          hoverLift={false}
          className="p-8 sm:p-10 rounded-3xl bg-transparent border border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1 drop-shadow-sm">
                Zero Vanity Metrics
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                We measure phone calls, verified lead forms, and direct revenue—not arbitrary vanity impressions that don't pay bills.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[#2EA8FF]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1 drop-shadow-sm">
                Transparent Reporting
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                You retain 100% ownership of your ad accounts, pixel data, and assets with transparent cost-per-lead clarity.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1 drop-shadow-sm">
                Agile Budget Allocation
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                We proactively shift daily ad spend towards the campaigns that produce genuine conversations and qualified prospects.
              </p>
            </div>
          </div>
        </ScrollRevealCard>

      </div>
    </section>
  );
};
