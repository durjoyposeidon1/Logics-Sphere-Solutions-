import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { 
  Search, 
  Compass, 
  Rocket, 
  LineChart, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Clock,
  Sparkles
} from 'lucide-react';
import { LottieProcessAnimation } from './animations/LottieProcessAnimation';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'Discover',
      tagline: 'Deep Business & Market Immersion',
      description: 'Understand your business, audience, market, and growth objectives.',
      icon: Search,
      duration: 'Week 1',
      actionItems: [
        'Stakeholder consultation & business goal alignment',
        'Target customer persona & intent mapping',
        'Competitor positioning and landscape audit',
        'Current digital assets and conversion audit',
      ],
      outcome: 'Clear baseline analysis and defined growth metrics',
    },
    {
      num: '02',
      title: 'Strategy',
      tagline: 'Custom Blueprint Development',
      description: 'Develop a customized marketing and technology roadmap.',
      icon: Compass,
      duration: 'Week 1-2',
      actionItems: [
        'Channel prioritization (Google Search, Meta, Web Funnels)',
        'Budget allocation & return on ad spend (ROAS) forecast',
        'Message architecture & compelling value proposition',
        'Conversion funnel flow and lead capture wireframe',
      ],
      outcome: 'A step-by-step actionable roadmap tailored to your market',
    },
    {
      num: '03',
      title: 'Launch',
      tagline: 'Execution & Deployment',
      description: 'Deploy campaigns, content, and conversion-optimized digital assets.',
      icon: Rocket,
      duration: 'Week 2-3',
      actionItems: [
        'Conversion-optimized landing pages or website updates',
        'Ad copy, visual creative production, and tracking setup',
        'Pixel & conversion event verification (Google Tag, Meta CAPI)',
        'Live campaign deployment across selected channels',
      ],
      outcome: 'Flawless live execution reaching high-intent prospects',
    },
    {
      num: '04',
      title: 'Optimize',
      tagline: 'Performance Tuning & Auditing',
      description: 'Monitor real-time performance, analyze data, and eliminate wasted spend.',
      icon: LineChart,
      duration: 'Ongoing Weekly',
      actionItems: [
        'Real-time conversion tracking and budget reallocation',
        'A/B testing of headlines, creatives, and form fields',
        'Elimination of low-converting keywords and audience segments',
        'Cost-per-acquisition (CPA) minimization reviews',
      ],
      outcome: 'Continuous efficiency gains and reduced waste in ad spend',
    },
    {
      num: '05',
      title: 'Grow',
      tagline: 'Sustainable Scaling & Compounding',
      description: 'Scale profitable channels and engineer predictable client pipelines.',
      icon: TrendingUp,
      duration: 'Ongoing Monthly',
      actionItems: [
        'Scaling ad budgets on proven, profitable campaign funnels',
        'Expanding into high-performing lookalike and remarketing segments',
        'Strengthening brand authority with ongoing content',
        'Long-term client acquisition pipeline compounding',
      ],
      outcome: 'Predictable, sustainable revenue and lead growth',
    },
  ];

  const current = steps[activeStep];
  const StepIcon = current.icon;

  // Stagger animation variants
  const timelineNavVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const navItemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="process" className="py-24 bg-transparent border-b border-white/10 text-white overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4">
            <span>Our Process</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-md"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            A Clear Process. A Smarter Way to Grow.
          </h2>

          <p className="text-base sm:text-lg text-slate-200 drop-shadow-sm">
            Click through our structured 5-step growth framework from initial discovery to measurable scaling.
          </p>
        </motion.div>

        {/* Interactive Timeline Navigation Bar (Transparent over Video) */}
        <div className="relative mb-12">
          {/* Connecting track line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 z-0" />
          <motion.div
            className="hidden md:block absolute top-1/2 left-0 h-1 bg-[#2EA8FF] -translate-y-1/2 z-0"
            initial={{ width: 0 }}
            animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
          />

          <motion.div 
            variants={timelineNavVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-5 gap-3 md:gap-4 relative z-10"
          >
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              const isPassed = activeStep > idx;
              const Icon = step.icon;

              return (
                <motion.button
                  key={step.num}
                  variants={navItemVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative p-4 rounded-xl text-left transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#2EA8FF] text-[#071A2F] shadow-xl shadow-[#2EA8FF]/20 ring-2 ring-white'
                      : isPassed
                      ? 'bg-transparent border border-[#2EA8FF]/50 text-white hover:bg-white/[0.04]'
                      : 'bg-transparent border border-white/15 text-slate-200 hover:border-[#2EA8FF]/40 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded transition-colors ${
                        isSelected
                          ? 'bg-[#071A2F] text-white'
                          : isPassed
                          ? 'bg-[#2EA8FF]/20 text-[#2EA8FF]'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {step.num}
                    </span>

                    <Icon
                      className={`w-5 h-5 transition-colors ${
                        isSelected ? 'text-[#071A2F]' : isPassed ? 'text-[#2EA8FF]' : 'text-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <div
                      className={`font-bold text-base md:text-lg tracking-tight transition-colors ${
                        isSelected ? 'text-[#071A2F]' : 'text-white'
                      }`}
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {step.title}
                    </div>
                    <div
                      className={`text-[11px] truncate mt-0.5 transition-colors ${
                        isSelected ? 'text-[#071A2F]/80' : 'text-slate-300'
                      }`}
                    >
                      {step.duration}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Detailed Interactive Step Card (Transparent over Background Video) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
          className="bg-transparent rounded-3xl border border-white/15 p-8 sm:p-12 relative overflow-hidden text-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Col: Step overview */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#2EA8FF] text-xs font-mono font-bold mb-4">
                  <span>PHASE {current.num}</span>
                  <span>•</span>
                  <Clock className="w-3.5 h-3.5 text-[#2EA8FF]" />
                  <span>{current.duration}</span>
                </div>

                <h3
                  className="text-2xl sm:text-4xl font-extrabold text-white mb-2"
                  style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {current.num} — {current.title}
                </h3>

                <div className="text-sm font-semibold text-[#2EA8FF] mb-4">
                  {current.tagline}
                </div>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                  {current.description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Activities & Execution
                  </h4>
                  {current.actionItems.map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="flex items-start gap-3 text-slate-200 text-sm sm:text-base"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#2EA8FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Col: Interactive Lottie Process Simulation & Outcome */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {/* Lottie Animation Display Card (Transparent over Video) */}
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 sm:p-7 rounded-3xl bg-transparent border border-white/15 relative overflow-hidden flex flex-col items-center justify-center text-center"
                >
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-mono font-bold text-[#48D8FF] uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 text-[#38A8FF]" />
                      <span>Stage {current.num} Simulation</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-300">
                      Step {activeStep + 1} of {steps.length}
                    </span>
                  </div>

                  {/* Lottie Canvas */}
                  <LottieProcessAnimation
                    stageIndex={activeStep}
                    size="hero"
                    showControls={true}
                    interactiveHover={true}
                    stageName={current.title}
                    className="my-1"
                  />

                  {/* Phase Outcome Box (Transparent over Video) */}
                  <div className="w-full mt-4 p-4 rounded-2xl bg-white/5 border border-white/15 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 rounded-lg bg-[#38A8FF]/20 flex items-center justify-center text-[#48D8FF]">
                        <StepIcon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-[#48D8FF] uppercase tracking-wider">
                        Tangible Phase Deliverable:
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed pl-8 drop-shadow-sm">
                      {current.outcome}
                    </p>
                  </div>

                  {/* Next / Previous Controls */}
                  <div className="w-full pt-4 mt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                        disabled={activeStep === 0}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 text-slate-200 hover:text-white hover:bg-white/20 border border-white/15 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer text-xs font-semibold"
                        aria-label="Previous step"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                        disabled={activeStep === steps.length - 1}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#38A8FF] text-[#061426] hover:bg-[#48D8FF] font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer text-xs"
                        aria-label="Next step"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Stage quick jump dots */}
                    <div className="flex items-center gap-1.5">
                      {steps.map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setActiveStep(dotIdx)}
                          className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                            activeStep === dotIdx
                              ? 'bg-[#48D8FF] w-5 shadow-[0_0_8px_#48D8FF]'
                              : 'bg-white/20 hover:bg-white/40'
                          }`}
                          aria-label={`Jump to step ${dotIdx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
