import React from 'react';
import { Compass, BarChart3, TrendingUp, CheckCircle } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const highlights = [
    {
      id: 'strategy',
      title: 'Strategy First',
      description: 'We understand your business before building your marketing approach.',
      icon: Compass,
      tag: 'Foundation',
    },
    {
      id: 'data',
      title: 'Data Driven',
      description: 'Campaign decisions are guided by audience insights and performance data.',
      icon: BarChart3,
      tag: 'Intelligence',
    },
    {
      id: 'growth',
      title: 'Growth Focused',
      description: 'Every activity is designed around measurable business objectives.',
      icon: TrendingUp,
      tag: 'Outcome',
    },
  ];

  return (
    <section id="partner" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
            <span>Trusted Growth Partner</span>
          </div>
          
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#071A2F] tracking-tight leading-tight mb-5"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Your Business Has Potential.{' '}
            <span className="text-[#0070F3]">We Build the Strategy to Unlock It.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            LogicSphere Solutions helps businesses build a stronger digital presence through
            strategic marketing, creative communication, lead generation and technology solutions.
          </p>
        </div>

        {/* 3 Pillars / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative p-8 rounded-2xl bg-[#F7FAFC] border border-slate-200/80 hover:border-[#2EA8FF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#071A2F] group-hover:text-[#0070F3] group-hover:border-[#2EA8FF]/40 transition-colors shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-400 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                      {item.tag}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-[#071A2F] mb-3 group-hover:text-[#0070F3] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-[#0070F3] gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Core Methodology</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
