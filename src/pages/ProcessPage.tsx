import React from 'react';
import { Link } from 'react-router-dom';
import { ProcessSection } from '../components/ProcessSection';
import { ScrollRevealHeading, ScrollRevealCard, LottieProcessAnimation } from '../components/animations';
import {
  ChevronRight,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileCheck,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';

interface ProcessPageProps {
  onOpenConsultation: () => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({ onOpenConsultation }) => {
  const roadmapMilestones = [
    {
      phase: 'Phase 01',
      stageName: 'Discover',
      title: 'Forensic Audit & Audience Intelligence',
      duration: 'Days 1 – 3',
      badge: 'Audience Forensics',
      description: 'We audit your historical ad accounts, analyze competitor bidding footprints, and build an avatar of your highest-margin buyers.',
      outputs: ['Competitor keyword tear-down', 'Audience persona matrix', 'Historical ad waste audit'],
    },
    {
      phase: 'Phase 02',
      stageName: 'Strategy',
      title: 'Conversion Asset & Tracking Infrastructure',
      duration: 'Days 4 – 7',
      badge: 'Telemetry & Asset Build',
      description: 'We build sub-second custom landing pages, deploy Meta Conversions API (CAPI), set up Google Tag Manager telemetry, and link CRM webhooks.',
      outputs: ['High-speed landing page deployment', 'Server-side tracking & attribution setup', 'Instant WhatsApp/SMS notification triggers'],
    },
    {
      phase: 'Phase 03',
      stageName: 'Launch',
      title: 'High-Velocity Campaign Launch',
      duration: 'Days 8 – 10',
      badge: 'Market Infiltration',
      description: 'We launch initial ad sets across search and social with multiple hook angles and structured negative keyword safety nets.',
      outputs: ['Search campaigns with Single-Theme Ad Groups', 'Creative testing sprints across Facebook & Instagram', 'Budget pacing calibration'],
    },
    {
      phase: 'Phase 04',
      stageName: 'Optimize',
      title: 'Attribution Audit & Cost-Per-Lead Reduction',
      duration: 'Days 11 – 21',
      badge: 'Efficiency Tuning',
      description: 'We review real inquiry quality with your sales team, prune non-performing keywords and ad creatives, and double down on winning hooks.',
      outputs: ['Negative keyword pruning', 'Creative hook refinement', 'Landing page A/B testing'],
    },
    {
      phase: 'Phase 05',
      stageName: 'Grow',
      title: 'Compounding Scale & Pipeline Domination',
      duration: 'Month 2 and Beyond',
      badge: 'Exponential Scaling',
      description: 'Once cost-per-acquisition is stabilized, we incrementally scale ad budgets to dominate market share while maintaining profitability.',
      outputs: ['Lookalike expansion and horizontal scaling', 'Omnichannel retargeting ecosystems', 'Executive monthly ROI performance audits'],
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* 1. Header Banner */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Our Process</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span>Systematic Execution Engine</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              How We Engineer Predictable Growth, Step-by-Step.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              Growth is not an accident. We follow a strict 5-stage engineering process that isolates failure points, cuts wasted ad budget, and scales profitable client acquisition.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Hostage Assets: You Own 100% of Accounts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2EA8FF]" />
                <span>Live Weekly Performance Syncs</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Interactive Process Section */}
      <ProcessSection />

      {/* 3. Detailed Client Onboarding Timeline */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealHeading
          badge="Deployment Roadmap"
          badgeIcon={FileCheck}
          title="What Happens When You Partner With Us"
          highlightWords={['Partner', 'Happen']}
          description="A transparent timeline of deliverables from your first strategy session to full-scale campaign deployment."
          align="center"
          threshold={0.2}
          showAccentLine={true}
        />

        <div className="space-y-6">
          {roadmapMilestones.map((milestone, idx) => (
            <ScrollRevealCard
              key={idx}
              index={idx}
              staggerStep={0.1}
              animation="slideUp"
              hoverLift={true}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm hover:border-[#2EA8FF]/50 hover:shadow-xl transition-all"
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-6">
                
                {/* Lottie Animation Visual Stage Container */}
                <div className="relative shrink-0 w-full sm:w-44 h-44 rounded-2xl bg-gradient-to-b from-[#071A2F] to-[#0A1F3D] border border-[#2EA8FF]/30 shadow-lg shadow-[#071A2F]/20 flex flex-col items-center justify-center p-3 overflow-hidden group">
                  <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#061426]/90 border border-[#2EA8FF]/40 text-[#48D8FF]">
                      Stage 0{idx + 1}
                    </span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 z-20">
                    <span className="text-[10px] font-mono text-slate-400">60 FPS</span>
                  </div>
                  
                  <LottieProcessAnimation
                    stageIndex={idx}
                    size="sm"
                    showControls={false}
                    interactiveHover={true}
                    stageName={milestone.stageName}
                    className="my-auto"
                  />

                  <div className="absolute bottom-2 inset-x-2 text-center z-20">
                    <span className="text-[11px] font-bold text-[#48D8FF] font-mono tracking-wider uppercase">
                      {milestone.stageName}
                    </span>
                  </div>
                </div>

                {/* Middle Content Column */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">{milestone.phase}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 font-mono bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {milestone.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#0070F3] font-mono bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                      <Sparkles className="w-3 h-3 text-[#0070F3]" />
                      {milestone.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#071A2F] mb-2">{milestone.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-1">
                    {milestone.description}
                  </p>
                </div>

                {/* Right Deliverables Column */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 lg:w-72 shrink-0 flex flex-col justify-center w-full">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
                    Deliverable Outputs:
                  </span>
                  <ul className="space-y-2">
                    {milestone.outputs.map((out, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </ScrollRevealCard>
          ))}
        </div>
      </section>

      {/* 4. Transparency Commitment Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-[#071A2F] to-[#0D2A4A] rounded-3xl p-8 sm:p-12 text-white border border-[#0D2A4A] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold text-[#2EA8FF] uppercase tracking-wider block mb-2">Guaranteed Transparency</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                No Black Boxes. You Retain 100% Ownership.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Many agencies build campaigns inside their own accounts and hold your pixel data hostage. At LogicSphere, we build everything directly inside your Google Ads and Meta Business Manager accounts. Your data and assets belong to you forever.
              </p>
            </div>
            <div className="lg:col-span-4 text-center lg:text-right">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-lg cursor-pointer"
              >
                <span>Initiate Phase 1 Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
