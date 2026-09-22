import React from 'react';
import { Target, BarChart2, MessageSquare, Laptop, RefreshCw, Handshake } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const features = [
    {
      id: 'targeted-marketing',
      title: 'Targeted Marketing',
      emoji: '🎯',
      icon: Target,
      description: 'Reach the right audience with a strategy built around your business.',
      highlight: 'Precision Audience Reach',
    },
    {
      id: 'data-driven',
      title: 'Data-Driven Decisions',
      emoji: '📊',
      icon: BarChart2,
      description: 'Use campaign and audience insights to continuously improve performance.',
      highlight: 'Audience & ROI Insights',
    },
    {
      id: 'lead-gen',
      title: 'Lead Generation',
      emoji: '💬',
      icon: MessageSquare,
      description: 'Build campaigns designed to turn attention into meaningful conversations.',
      highlight: 'Qualified Inquiries',
    },
    {
      id: 'tech-solutions',
      title: 'Technology Solutions',
      emoji: '💻',
      icon: Laptop,
      description: 'Support your marketing with modern, responsive and conversion-focused websites.',
      highlight: 'Fast & High-Converting UI',
    },
    {
      id: 'continuous-opt',
      title: 'Continuous Optimization',
      emoji: '🔄',
      icon: RefreshCw,
      description: 'Analyze performance and refine campaigns based on real results.',
      highlight: 'Iterative Growth Cycle',
    },
    {
      id: 'business-focused',
      title: 'Business-Focused Approach',
      emoji: '🤝',
      icon: Handshake,
      description: 'Our solutions are structured around your goals, audience and market.',
      highlight: 'Custom Tailored Strategy',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
            <span>Why LogicSphere Solutions</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071A2F] tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            More Than Marketing. A Complete Digital Growth Approach.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            We bring together strategy, creativity, technology and data to create digital solutions
            that support real business objectives.
          </p>
        </div>

        {/* Feature Grid: 6 Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative p-8 rounded-2xl bg-[#F7FAFC] border border-slate-200/90 hover:border-[#2EA8FF]/60 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-slate-200/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#071A2F] group-hover:text-[#0070F3] group-hover:border-[#2EA8FF]/40 transition-colors shadow-sm text-2xl">
                      <span>{feature.emoji}</span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-500 bg-white px-2.5 py-0.5 rounded border border-slate-200">
                      {feature.highlight}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-[#071A2F] mb-2.5 group-hover:text-[#0070F3] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center gap-2 text-xs font-semibold text-[#071A2F]">
                  <Icon className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>LogicSphere Growth Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
