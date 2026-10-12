import React from 'react';
import { Compass, BarChart3, TrendingUp, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';
import { CinematicBackgroundSystem } from './CinematicBackgroundSystem';

export const TrustSection: React.FC = () => {
  const highlights = [
    {
      id: 'strategy',
      title: 'Strategy First',
      description: 'We understand your business economics and target buyer before launching campaigns.',
      icon: Compass,
      tag: 'Foundation',
    },
    {
      id: 'data',
      title: 'Data-Driven Intelligence',
      description: 'Every ad dollar is steered by conversion data, negative keyword audits, and buyer behavior.',
      icon: BarChart3,
      tag: 'Precision',
    },
    {
      id: 'growth',
      title: 'Compounding Revenue',
      description: 'Every funnel step is engineered around measurable return on investment and pipeline predictability.',
      icon: TrendingUp,
      tag: 'Outcome',
    },
  ];

  return (
    <section id="partner" className="relative z-10 py-24 bg-[#061426]/75 backdrop-blur-md border-b border-[#38A8FF]/15 text-white overflow-hidden">
      {/* Cinematic Background System */}
      <CinematicBackgroundSystem variant="section-b" showParticles={true} showTrails={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-xs font-mono font-bold tracking-widest text-[#38A8FF] uppercase mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#48D8FF] animate-pulse" />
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
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#48D8FF] to-[#F5F8FF]"
            />
          </h2>
          
          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              LogicSphere Solutions helps businesses establish market authority through
              strategic multi-channel marketing, precision lead capture, and conversion web technology.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 3 Pillars / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative p-8 rounded-3xl bg-[#0A1F3D]/60 backdrop-blur-xl border border-[#38A8FF]/15 hover:border-[#38A8FF]/50 transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(56,168,255,0.2)] hover:-translate-y-1.5 flex flex-col justify-between metallic-sheen"
              >
                {/* Luminous Top Accent */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#38A8FF]/30 to-transparent group-hover:via-[#48D8FF]/60 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#061426] to-[#0A1F3D] border border-[#38A8FF]/25 flex items-center justify-center text-[#38A8FF] group-hover:border-[#48D8FF]/50 group-hover:text-[#48D8FF] group-hover:shadow-[0_0_20px_rgba(72,216,255,0.3)] transition-all shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#48D8FF] uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-3 group-hover:text-[#F5F8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#38A8FF]/15 flex items-center text-xs font-semibold text-[#38A8FF] gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#48D8FF]" />
                  <span>Core Growth Methodology</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
