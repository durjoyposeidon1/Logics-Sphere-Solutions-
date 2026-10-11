import React from 'react';
import { Target, Search, Rocket, BarChart2, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';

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
    <section id="approach" className="py-24 bg-[#071A2F]/70 backdrop-blur-md border-b border-white/10 text-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4"
          >
            <span>Our Approach to Results</span>
          </motion.div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 justify-center"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="Focused on Meaningful Growth"
              className="justify-center text-center"
              highlightWords={['Meaningful', 'Growth']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />
          </h2>

          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Every business is different. That's why we focus on understanding your goals, audience
              and market before recommending a strategy.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* Strategic Framework Flow */}
        <div className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {frameworkStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.num}
                  className="relative p-6 rounded-2xl bg-[#0D2A4A]/50 backdrop-blur-md border border-white/10 flex flex-col justify-between hover:border-[#2EA8FF]/60 hover:bg-[#0D2A4A]/70 transition-all shadow-xl shadow-black/15"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-[#2EA8FF] bg-white/10 px-2 py-0.5 rounded border border-white/10">
                        {stage.num}
                      </span>
                      <Icon className="w-5 h-5 text-[#2EA8FF]" />
                    </div>

                    <h3
                      className="text-lg font-bold text-white mb-2"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {stage.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  {idx < frameworkStages.length - 1 && (
                    <div className="hidden md:flex justify-end mt-4 text-[#2EA8FF] font-bold text-sm">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Commitment to Honest & Meaningful Partnerships */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0D2A4A]/60 backdrop-blur-md border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-2xl shadow-black/20">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#071A2F] border border-white/10 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Zero Vanity Metrics
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We measure phone calls, verified lead forms, and direct revenue—not arbitrary vanity impressions that don't pay bills.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#071A2F] border border-white/10 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[#2EA8FF]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Transparent Reporting
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                You retain 100% ownership of your ad accounts, pixel data, and assets with transparent cost-per-lead clarity.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#071A2F] border border-white/10 flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Agile Budget Allocation
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We proactively shift daily ad spend towards the campaigns that produce genuine conversations and qualified prospects.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
