import React, { useState } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import { ArrowRight, CheckCircle2, Lightbulb, Compass, Zap, BarChart2, TrendingUp, Info } from 'lucide-react';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  const [showDetailedStory, setShowDetailedStory] = useState(false);

  const approachPillars = [
    { label: 'Think', icon: Lightbulb, desc: 'Analyze market dynamics and root customer motivations' },
    { label: 'Strategize', icon: Compass, desc: 'Formulate an ROI-focused acquisition roadmap' },
    { label: 'Execute', icon: Zap, desc: 'Deploy high-converting landing pages and targeted ad funnels' },
    { label: 'Optimize', icon: BarChart2, desc: 'Audit performance metrics to minimize cost per lead' },
    { label: 'Grow', icon: TrendingUp, desc: 'Scale profitable channels into long-term compounding pipelines' },
  ];

  return (
    <section id="about" className="py-24 bg-[#F7FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Brand Story Card with LogicSphere Emblem */}
          <div className="lg:col-span-5">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#071A2F] text-white border border-[#0D2A4A] shadow-2xl relative overflow-hidden">
              {/* Subtle mesh background */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#2EA8FF]/15 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6">
                  <LogicSphereLogo variant="light" size="lg" align="vertical" />
                </div>

                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#2EA8FF] mb-2">
                  Agency Philosophy
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  Where Strategy Meets Digital Growth
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Founded with a singular commitment: eliminating disconnected marketing tactics and replacing them with synchronized, conversion-engineered digital ecosystems.
                </p>

                <div className="w-full pt-4 border-t border-slate-800 flex justify-around text-center">
                  <div>
                    <div className="text-xl font-bold text-white">Full-Stack</div>
                    <div className="text-[11px] text-slate-400">Marketing & Tech</div>
                  </div>
                  <div className="w-px h-8 bg-slate-800" />
                  <div>
                    <div className="text-xl font-bold text-[#2EA8FF]">Agile</div>
                    <div className="text-[11px] text-slate-400">Campaign Refinement</div>
                  </div>
                  <div className="w-px h-8 bg-slate-800" />
                  <div>
                    <div className="text-xl font-bold text-emerald-400">Transparent</div>
                    <div className="text-[11px] text-slate-400">Verified Pipeline</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Narrative & Our Approach Flow */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-4">
              <span>About LogicSphere Solutions</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071A2F] tracking-tight mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Built Around Strategy. Driven by Growth.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              LogicSphere Solutions is a digital marketing and technology solutions agency focused on
              helping businesses strengthen their online presence, reach relevant audiences and create
              sustainable growth opportunities.
            </p>

            {/* Approach Progression: Think → Strategize → Execute → Optimize → Grow */}
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Our Strategic Framework
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {approachPillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#071A2F]/5 flex items-center justify-center text-[#071A2F] mb-2">
                        <Icon className="w-4 h-4 text-[#0070F3]" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#071A2F] block">
                          {pillar.label}
                        </span>
                        <span className="text-[10px] text-slate-500 leading-tight block mt-0.5 line-clamp-2">
                          {pillar.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowDetailedStory(!showDetailedStory)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#071A2F] hover:bg-[#0D2A4A] transition-all shadow-md active:scale-98 cursor-pointer"
              >
                <span>{showDetailedStory ? 'Hide Detailed Background' : 'Learn More About Us'}</span>
                <ArrowRight className="w-4 h-4 text-[#2EA8FF]" />
              </button>

              <button
                onClick={onLearnMoreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <span>Schedule a Consultation</span>
              </button>
            </div>

            {/* Expandable Story Detail */}
            {showDetailedStory && (
              <div className="mt-6 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-sm text-slate-600 space-y-3 animate-in fade-in duration-200">
                <p>
                  <strong>Why we exist:</strong> Many business owners spend money on fragmented ad campaigns that generate clicks without paying clients, or build expensive websites that don't convert traffic. LogicSphere bridges the gap between marketing science and technical execution.
                </p>
                <p>
                  <strong>Our standard:</strong> Whether setting up hyper-targeted Google search ads for emergency medical or real estate inquiries, running Meta retargeting campaigns, or engineering responsive landing pages, we treat your ad budget with the discipline of an investment portfolio.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
