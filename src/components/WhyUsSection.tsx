import React from 'react';
import { Target, BarChart2, MessageSquare, Laptop, RefreshCw, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';
import { StaggerContainer, StaggerCard } from './animations';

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
    <section id="why-us" className="relative z-10 py-24 bg-[#071A2F]/65 backdrop-blur-md border-b border-white/10 text-white">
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
            <span>Why LogicSphere Solutions</span>
          </motion.div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 justify-center"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="More Than Marketing. A Complete Digital Growth Approach."
              className="justify-center text-center"
              highlightWords={['Digital', 'Growth', 'Approach.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />
          </h2>

          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              We bring together strategy, creativity, technology and data to create digital solutions
              that support real business objectives.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 4. Staggered Card Animation: 6 Feature Items */}
        <StaggerContainer
          stagger={0.09}
          delay={0.1}
          viewportAmount={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <StaggerCard
                key={feature.id}
                hoverLift={true}
                className="group relative p-8 rounded-2xl bg-[#0D2A4A]/50 backdrop-blur-md border border-white/10 hover:border-[#2EA8FF]/50 transition-all duration-300 shadow-xl shadow-black/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#071A2F]/80 border border-white/10 flex items-center justify-center text-[#2EA8FF] group-hover:border-[#2EA8FF]/40 transition-colors shadow-sm text-2xl">
                      <span>{feature.emoji}</span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-300 bg-white/10 px-2.5 py-0.5 rounded border border-white/10">
                      {feature.highlight}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-2.5 group-hover:text-[#2EA8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {feature.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Icon className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>LogicSphere Growth Standard</span>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerContainer>


      </div>
    </section>
  );
};
