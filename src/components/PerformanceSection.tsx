import React from 'react';
import { Target, Search, Rocket, BarChart2, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';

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
    <section id="approach" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
            <span>Our Approach to Results</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071A2F] tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Focused on Meaningful Growth
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Every business is different. That's why we focus on understanding your goals, audience
            and market before recommending a strategy.
          </p>
        </div>

        {/* Strategic Framework Flow:
            Business Goals ↓ Audience Insights ↓ Strategic Campaigns ↓ Performance Analysis ↓ Continuous Improvement
        */}
        <div className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {frameworkStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.num}
                  className="relative p-6 rounded-2xl bg-[#F7FAFC] border border-slate-200/90 flex flex-col justify-between hover:border-[#2EA8FF]/60 hover:bg-white transition-all shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {stage.num}
                      </span>
                      <Icon className="w-5 h-5 text-[#0070F3]" />
                    </div>

                    <h3
                      className="text-lg font-bold text-[#071A2F] mb-2"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {stage.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  {idx < frameworkStages.length - 1 && (
                    <div className="hidden md:flex justify-end mt-4 text-[#2EA8FF] font-bold text-sm">
                      ↓
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Commitment to Honest & Meaningful Partnerships */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#071A2F] shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#071A2F] mb-1">
                Zero Vanity Metrics
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We measure phone calls, verified lead forms, and direct revenue—not arbitrary vanity impressions that don't pay bills.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#071A2F] shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[#0070F3]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#071A2F] mb-1">
                Transparent Reporting
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                You retain 100% ownership of your ad accounts, pixel data, and assets with transparent cost-per-lead clarity.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#071A2F] shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[#2EA8FF]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#071A2F] mb-1">
                Agile Budget Allocation
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We proactively shift daily ad spend towards the campaigns that produce genuine conversations and qualified prospects.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
