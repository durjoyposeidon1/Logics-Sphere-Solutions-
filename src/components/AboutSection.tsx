import React, { useState } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import {
  Compass,
  Lightbulb,
  Zap,
  BarChart2,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Mail,
  Phone,
  Building2,
  Award,
  Sparkles,
  ArrowRight,
  Target
} from 'lucide-react';

import { useMedia } from '../contexts/MediaContext';
import { motion } from 'framer-motion';
import { AnimatedWordReveal, AnimatedFadeUp } from './AnimatedText';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  const [showDetailedStory, setShowDetailedStory] = useState(false);
  const { settings } = useMedia();
  const founderPhoto = settings.customImages.founderPhoto;

  const approachPillars = [
    { label: 'Think', icon: Lightbulb, desc: 'Analyze market dynamics and root customer motivations' },
    { label: 'Strategize', icon: Compass, desc: 'Formulate an ROI-focused acquisition roadmap' },
    { label: 'Execute', icon: Zap, desc: 'Deploy high-converting landing pages and targeted ad funnels' },
    { label: 'Optimize', icon: BarChart2, desc: 'Audit performance metrics to minimize cost per lead' },
    { label: 'Grow', icon: TrendingUp, desc: 'Scale profitable channels into long-term compounding pipelines' },
  ];

  return (
    <section id="about" className="py-24 bg-transparent border-b border-white/10 relative text-white z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold uppercase tracking-wider text-[#2EA8FF] mb-4"
          >
            <Building2 className="w-3.5 h-3.5 text-[#2EA8FF]" />
            <span>Leadership & Agency Profile</span>
          </motion.div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 justify-center drop-shadow-md"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <AnimatedWordReveal
              text="Built Around Strategy. Driven by Growth."
              className="justify-center text-center"
              highlightWords={['Strategy.', 'Growth.']}
              highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#2EA8FF] via-[#70C5FF] to-white"
            />
          </h2>
          <AnimatedFadeUp delay={0.2}>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed drop-shadow-sm">
              LogicSphere Solutions is a premier digital marketing and technology solutions agency engineered to help ambitious businesses capture high-intent leads and build scalable revenue engines.
            </p>
          </AnimatedFadeUp>
        </div>

        {/* 2-Column Grid: Left = Founder & CEO Executive Leadership Card, Right = Agency Narrative & Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          
          {/* Left Column: Founder & CEO Corporate Executive Card (Transparent over Video) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-transparent text-white border border-white/15 overflow-hidden relative">
              {/* Top ambient glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#0070F3]/05 rounded-full blur-2xl pointer-events-none" />

              {/* Executive Header Banner */}
              <div className="p-7 sm:p-8 border-b border-white/10 relative z-10">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-semibold text-[#2EA8FF]">
                    <ShieldCheck className="w-4 h-4 text-[#2EA8FF]" />
                    <span>Executive Leadership</span>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                    <LogicSphereLogo variant="light" size="sm" showText={false} />
                  </div>
                </div>

                {/* Identity Block */}
                <div>
                  {founderPhoto && (
                    <div className="mb-5 relative rounded-2xl overflow-hidden border border-[#2EA8FF]/40 shadow-xl max-h-64 group bg-black/40">
                      <img
                        src={founderPhoto}
                        alt="Shantono Mitra - Founder & CEO"
                        width={600}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071A2F]/90 via-transparent to-transparent opacity-70" />
                      <div className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-lg bg-[#071A2F]/90 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 shadow">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2EA8FF]" />
                        <span>Official Leadership Portrait</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 mb-1">
                    <h3
                      className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                      style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      Shantono Mitra
                    </h3>
                    <CheckCircle2 className="w-5 h-5 text-[#2EA8FF] shrink-0" />
                  </div>
                  
                  <div className="text-sm font-semibold text-[#2EA8FF] tracking-wide mb-1">
                    Founder & Chief Executive Officer
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    LogicSphere Solutions &bull; Est. Dhaka, Bangladesh
                  </div>
                </div>
              </div>

              {/* Executive Commitment & Vision */}
              <div className="p-7 sm:p-8 relative z-10 space-y-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-[#2EA8FF]" />
                    <span>Founder's Mandate</span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed italic pl-3.5 border-l-2 border-[#2EA8FF] bg-white/[0.02] py-2 rounded-r-xl">
                    &ldquo;We don't sell generic traffic or vanity metrics. At LogicSphere Solutions, we engineer scalable client acquisition systems where every marketing dollar is tied directly to verified revenue and measurable business growth.&rdquo;
                  </blockquote>
                </div>

                {/* Core Executive Focus & Philosophy Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2EA8FF]/40 transition-colors">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Target className="w-3.5 h-3.5 text-[#2EA8FF]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Focus</span>
                    </div>
                    <span className="font-bold text-white text-sm">Full-Funnel Growth</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Media buying & web conversion</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2EA8FF]/40 transition-colors">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Standard</span>
                    </div>
                    <span className="font-bold text-emerald-400 text-sm">ROI-First Protocol</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Strict profit attribution</p>
                  </div>
                </div>

                {/* Direct Executive Contact Channels */}
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Direct Leadership Inquiries
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href="mailto:Shantonu.mitra9@gmail.com"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0D2A4A] hover:bg-[#13375e] text-xs font-semibold text-slate-100 hover:text-white border border-slate-700/60 transition-colors flex-1"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#2EA8FF]" />
                      <span>Shantonu.mitra9@gmail.com</span>
                    </a>
                    <a
                      href="https://wa.me/8801618921651"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/60 text-xs font-semibold text-emerald-300 hover:text-white border border-emerald-800/50 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </div>

                {/* Action CTA */}
                <div>
                  <button
                    type="button"
                    onClick={onLearnMoreClick}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    <span>Request Executive Strategy Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: About Narrative & Strategic Framework */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Where Analytical Marketing Meets Modern Engineering
              </h3>
              <p className="text-base text-slate-300 leading-relaxed mb-4">
                Founded by Shantono Mitra, <strong>LogicSphere Solutions</strong> was established to eliminate disconnected marketing tactics and replace them with conversion-engineered digital ecosystems.
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                Too many companies invest heavily in websites that don't convert or run ad campaigns that drive unqualified clicks. We bridge that gap by aligning performance media buying (Google Ads & Meta Ads) with bespoke web engineering, CRM integration, and rigorous conversion rate optimization.
              </p>
            </div>

            {/* Approach Progression: Think → Strategize → Execute → Optimize → Grow */}
            <div className="mb-8 bg-transparent p-6 rounded-2xl border border-white/15">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Our 5-Stage Growth Framework
                </h4>
                <span className="text-[11px] font-semibold text-[#2EA8FF] bg-[#2EA8FF]/15 px-2 py-0.5 rounded-full border border-[#2EA8FF]/30">
                  Systematic Execution
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {approachPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between hover:border-[#2EA8FF]/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#2EA8FF] mb-2">
                        <Icon className="w-4 h-4 text-[#2EA8FF]" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block drop-shadow-sm">
                          {pillar.label}
                        </span>
                        <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Toggle for In-Depth Background Story */}
            <div className="bg-transparent rounded-2xl p-6 border border-white/15 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-base font-bold text-white drop-shadow-sm">
                    Our Origin & Core Methodology
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 drop-shadow-sm">
                    Discover how Shantono Mitra structured LogicSphere Solutions into an agile growth partner.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDetailedStory(!showDetailedStory)}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0 ml-4"
                >
                  {showDetailedStory ? 'Hide Narrative' : 'Read Full Story'}
                </button>
              </div>

              {showDetailedStory && (
                <div className="mt-5 pt-5 border-t border-white/10 text-sm text-slate-200 leading-relaxed space-y-3 animate-in fade-in duration-300">
                  <p>
                    Having audited dozens of client ad accounts, our leadership team recognized an alarming pattern: businesses were consistently losing 40% to 60% of their ad spend due to leaky funnels, poorly configured conversion pixels, and untracked offline conversions.
                  </p>
                  <p>
                    LogicSphere Solutions was founded on a strict <strong>Revenue-First</strong> protocol. Every engagement begins with end-to-end data telemetry, followed by custom-designed landing experiences that speak directly to the target buyer's highest-priority friction points.
                  </p>
                  <p>
                    Today, we collaborate directly with founders and marketing directors across healthcare, real estate, professional services, and high-growth B2B brands to build sustainable, scalable growth infrastructure.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
