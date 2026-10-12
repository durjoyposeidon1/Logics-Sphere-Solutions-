import React from 'react';
import { Target, BarChart2, MessageSquare, Laptop, RefreshCw, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';
import { StaggerContainer, StaggerCard } from './animations';
import { CinematicBackgroundSystem } from './CinematicBackgroundSystem';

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
    <section id="why-us" className="relative z-10 py-24 bg-[#061426]/80 backdrop-blur-md border-b border-[#38A8FF]/15 text-white overflow-hidden">
      {/* Cinematic Ambient Background System */}
      <CinematicBackgroundSystem variant="section-a" showParticles={true} showTrails={false} />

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
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#38A8FF] via-[#48D8FF] to-[#F5F8FF]"
            />
          </h2>

          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
              We bring together strategy, creativity, technology and data to create digital solutions
              that support real business objectives.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 4. Staggered Card Animation: 6 Feature Items */}
        <StaggerContainer
          stagger={0.08}
          delay={0.1}
          viewportAmount={0.12}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <StaggerCard
                key={feature.id}
                hoverLift={true}
                className="group relative p-8 rounded-3xl bg-[#0A1F3D]/65 backdrop-blur-xl border border-[#38A8FF]/15 hover:border-[#38A8FF]/50 transition-all duration-300 shadow-[0_15px_35px_-10px_rgba(6,20,38,0.8)] hover:shadow-[0_20px_40px_-10px_rgba(56,168,255,0.2)] flex flex-col justify-between metallic-sheen"
              >
                {/* Luminous Top Accent */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#38A8FF]/30 to-transparent group-hover:via-[#48D8FF]/60 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#061426] to-[#0A1F3D] border border-[#38A8FF]/25 flex items-center justify-center text-[#38A8FF] group-hover:border-[#48D8FF]/50 group-hover:shadow-[0_0_20px_rgba(72,216,255,0.3)] transition-all shadow-md text-2xl">
                      <span>{feature.emoji}</span>
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#48D8FF] uppercase tracking-wider">
                      {feature.highlight}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-2.5 group-hover:text-[#F5F8FF] transition-colors"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {feature.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#38A8FF]/15 flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Icon className="w-3.5 h-3.5 text-[#38A8FF]" />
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
