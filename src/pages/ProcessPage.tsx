import React from 'react';
import { Link } from 'react-router-dom';
import { ProcessSection } from '../components/ProcessSection';
import { ScrollRevealHeading, ScrollRevealCard } from '../components/animations';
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
      title: 'Forensic Audit & Audience Intelligence',
      duration: 'Days 1 – 3',
      description: 'We audit your historical ad accounts, analyze competitor bidding footprints, and build an avatar of your highest-margin buyers.',
      outputs: ['Competitor keyword tear-down', 'Audience persona matrix', 'Historical ad waste audit'],
    },
    {
      phase: 'Phase 02',
      title: 'Conversion Asset & Tracking Infrastructure',
      duration: 'Days 4 – 7',
      description: 'We build sub-second custom landing pages, deploy Meta Conversions API (CAPI), set up Google Tag Manager telemetry, and link CRM webhooks.',
      outputs: ['High-speed landing page deployment', 'Server-side tracking & attribution setup', 'Instant WhatsApp/SMS notification triggers'],
    },
    {
      phase: 'Phase 03',
      title: 'High-Velocity Campaign Launch',
      duration: 'Days 8 – 10',
      description: 'We launch initial ad sets across search and social with multiple hook angles and structured negative keyword safety nets.',
      outputs: ['Search campaigns with Single-Theme Ad Groups', 'Creative testing sprints across Facebook & Instagram', 'Budget pacing calibration'],
    },
    {
      phase: 'Phase 04',
      title: 'Attribution Audit & Cost-Per-Lead Reduction',
      duration: 'Days 11 – 21',
      description: 'We review real inquiry quality with your sales team, prune non-performing keywords and ad creatives, and double down on winning hooks.',
      outputs: ['Negative keyword pruning', 'Creative hook refinement', 'Landing page A/B testing'],
    },
    {
      phase: 'Phase 05',
      title: 'Compounding Scale & Pipeline Domination',
      duration: 'Month 2 and Beyond',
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
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:border-[#2EA8FF]/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center font-bold text-sm shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">{milestone.phase}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded-full">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {milestone.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#071A2F] mb-1.5">{milestone.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {milestone.description}
                  </p>
                </div>
              </div>

              {/* Deliverable outputs pill list */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 md:w-80 shrink-0">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Key Outputs:</span>
                <ul className="space-y-1.5">
                  {milestone.outputs.map((out, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0070F3]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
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
