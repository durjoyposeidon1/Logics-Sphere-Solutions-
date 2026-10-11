import React from 'react';
import { Compass, BarChart3, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';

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
    <section id="partner" className="relative z-10 py-20 bg-[#071A2F]/65 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4"
          >
            <span>Trusted Growth Partner</span>
          </motion.div>
          
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-5 justify-center"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="Your Business Has Potential. We Build the Strategy to Unlock It."
              className="justify-center text-center"
              highlightWords={['Strategy', 'to', 'Unlock', 'It.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] to-[#70C5FF]"
            />
          </h2>
          
          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              LogicSphere Solutions helps businesses build a stronger digital presence through
              strategic marketing, creative communication, lead generation and technology solutions.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 3 Pillars / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative p-8 rounded-2xl bg-[#0D2A4A]/50 backdrop-blur-md border border-white/10 hover:border-[#2EA8FF]/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/25 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#071A2F]/80 border border-white/10 flex items-center justify-center text-[#2EA8FF] group-hover:border-[#2EA8FF]/40 transition-colors shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                      {item.tag}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-3 group-hover:text-[#2EA8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-xs font-semibold text-[#2EA8FF] gap-1">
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
