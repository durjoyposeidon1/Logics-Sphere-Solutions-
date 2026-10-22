import React, { useState } from 'react';
import { Target, Eye, Globe2, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';
import { ServiceId } from '../types';
import { StaggerContainer, StaggerCard } from './animations';

interface WhatWeAchieveSectionProps {
  onSelectObjective: (objectiveTitle: string, defaultService: ServiceId) => void;
}

export const WhatWeAchieveSection: React.FC<WhatWeAchieveSectionProps> = ({ onSelectObjective }) => {
  const [selectedGoal, setSelectedGoal] = useState<number>(0);

  const goals = [
    {
      id: 'leads',
      title: 'Generate More Leads',
      description: 'Build campaigns designed to attract potential customers.',
      icon: Target,
      tag: 'Customer Acquisition',
      defaultService: 'lead-generation' as ServiceId,
      deliverablePoint: 'High-intent lead capture funnels & qualified prospect filtering.',
    },
    {
      id: 'visibility',
      title: 'Increase Online Visibility',
      description: 'Reach the right audience across search and social platforms.',
      icon: Eye,
      tag: 'Brand & Reach',
      defaultService: 'google-ads' as ServiceId,
      deliverablePoint: 'Targeted Google search positioning and multi-platform presence.',
    },
    {
      id: 'presence',
      title: 'Build a Professional Online Presence',
      description: 'Create a website and digital identity that represents your business.',
      icon: Globe2,
      tag: 'Digital Asset',
      defaultService: 'web-development' as ServiceId,
      deliverablePoint: 'Fast, responsive, high-converting digital identity and web assets.',
    },
    {
      id: 'performance',
      title: 'Improve Marketing Performance',
      description: 'Analyze existing campaigns and identify opportunities for improvement.',
      icon: BarChart3,
      tag: 'Auditing & ROI',
      defaultService: 'meta-ads' as ServiceId,
      deliverablePoint: 'In-depth account audit to eliminate ad spend waste and lift conversions.',
    },
  ];

  const handleCtaClick = () => {
    const goal = goals[selectedGoal];
    onSelectObjective(goal.title, goal.defaultService);
  };

  return (
    <section id="achieve" className="py-24 bg-transparent text-white border-b border-white/10 relative overflow-hidden z-10">
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#2EA8FF] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4"
          >
            <span>Featured Solutions</span>
          </motion.div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 justify-center drop-shadow-md"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="What Are You Looking to Achieve?"
              className="justify-center text-center"
              highlightWords={['Looking', 'to', 'Achieve?']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />
          </h2>

          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-200 drop-shadow-sm">
              Select your primary objective below to map out the most direct strategy for your business.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 4. Staggered Card Animation: 4 Interactive Objective Cards (Transparent over Video) */}
        <StaggerContainer
          stagger={0.08}
          delay={0.1}
          viewportAmount={0.15}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {goals.map((goal, index) => {
            const isSelected = selectedGoal === index;
            const Icon = goal.icon;

            return (
              <StaggerCard
                key={goal.id}
                hoverLift={false}
                onClick={() => setSelectedGoal(index)}
                className={`relative p-7 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#2EA8FF]/15 border-2 border-[#2EA8FF] shadow-2xl shadow-[#2EA8FF]/20 translate-y-[-4px]'
                    : 'bg-transparent border border-white/15 hover:border-slate-400 hover:bg-white/[0.04]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#2EA8FF] text-[#071A2F]'
                          : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#2EA8FF]/20 text-[#2EA8FF] border border-[#2EA8FF]/30'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {goal.tag}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-white mb-2.5 drop-shadow-sm"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {goal.title}
                  </h3>

                  <p className="text-sm text-slate-200 leading-relaxed mb-4 drop-shadow-sm">
                    {goal.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-300">
                    {isSelected ? '✓ Selected Focus' : 'Click to select'}
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                      isSelected
                        ? 'bg-[#2EA8FF] text-[#071A2F]'
                        : 'border border-slate-500 text-transparent'
                    }`}
                  >
                    ✓
                  </div>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerContainer>

        {/* Selected Focus Detail & Primary CTA (Transparent over Video) */}
        <div className="p-8 rounded-2xl bg-transparent border border-[#2EA8FF]/40 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#2EA8FF]/20 text-[#2EA8FF] flex items-center justify-center shrink-0 mt-1">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#2EA8FF] uppercase tracking-wider mb-1 font-bold">
                Selected Focus: {goals[selectedGoal].title}
              </div>
              <div className="text-base text-slate-100 drop-shadow-sm">
                {goals[selectedGoal].deliverablePoint}
              </div>
            </div>
          </div>

          <button
            id="tell-us-about-business-btn"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-[#071A2F] bg-[#2EA8FF] hover:bg-[#5bbdff] shadow-lg shadow-[#2EA8FF]/20 transition-all shrink-0 active:scale-95 cursor-pointer"
          >
            <span>Tell Us About Your Business</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
