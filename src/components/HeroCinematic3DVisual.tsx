import React from 'react';
import {
  Users,
  Target,
  Code2,
  Activity,
  ArrowUpRight,
  Layers,
} from 'lucide-react';

interface StageData {
  id: string;
  step: string;
  title: string;
  channel: string;
  channelLabel: string;
  desc: string;
  icon: React.ElementType;
}

interface HeroCinematic3DVisualProps {
  activeStageIndex: number;
  onSelectStage: (index: number) => void;
  className?: string;
}

const STAGES: StageData[] = [
  {
    id: 'intent',
    step: '01',
    title: 'Search & Intent',
    channel: 'Google Search + SEO',
    channelLabel: 'Demand Capture',
    desc: 'Reach active buyers searching for your exact services with negative keyword filtering and technical SEO.',
    icon: Users,
  },
  {
    id: 'media',
    step: '02',
    title: 'Paid Media',
    channel: 'Google + Meta Ads',
    channelLabel: 'Audience Reach',
    desc: 'Structured search and social campaigns designed for lead quality across the USA, UK, Canada, and all over the world.',
    icon: Target,
  },
  {
    id: 'web',
    step: '03',
    title: 'Web & Funnels',
    channel: 'Fast React Pages',
    channelLabel: 'Conversion Design',
    desc: 'Sub-second business websites and multi-step qualification forms routed straight to WhatsApp or CRM.',
    icon: Code2,
  },
  {
    id: 'tracking',
    step: '04',
    title: 'Tracking & Scale',
    channel: 'GA4 + Meta CAPI',
    channelLabel: 'Clean Attribution',
    desc: 'Server-side event tracking and weekly KPI reviews so budgets stay aligned with real revenue.',
    icon: Activity,
  },
];

export const HeroCinematic3DVisual: React.FC<HeroCinematic3DVisualProps> = ({
  activeStageIndex,
  onSelectStage,
  className = '',
}) => {
  const activeStage = STAGES[activeStageIndex] || STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <div className={`relative w-full max-w-[540px] mx-auto ${className}`}>
      <div className="relative rounded-2xl p-5 sm:p-6 bg-white/95 dark:bg-[#0A1F3D]/80 backdrop-blur-md border border-slate-200 dark:border-white/15 shadow-lg dark:shadow-2xl dark:shadow-black/40">
        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border border-[#0066CC]/25 dark:border-[#38A8FF]/35 flex items-center justify-center text-[#0066CC] dark:text-[#38A8FF]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white tracking-wide">
                Client Acquisition Architecture
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Marketing · Web · Tracking
              </div>
            </div>
          </div>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-300 tabular-nums">
            Step {activeStage.step} / 04
          </span>
        </div>

        {/* Interactive System Preview Arena */}
        <div className="relative h-[210px] sm:h-[235px] w-full flex items-center justify-center my-2 overflow-hidden rounded-xl bg-slate-50 dark:bg-[#061426]/85 border border-slate-200 dark:border-white/10">
          {/* Subtle architectural grid backdrop */}
          <div
            className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,168,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,168,255,0.16) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Orbital SVG rings (lightweight CSS transition, respects reduced motion) */}
          <div className="relative flex items-center justify-center">
            <div
              className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-dashed border-[#0066CC]/30 dark:border-[#38A8FF]/35 pointer-events-none animate-[spin_45s_linear_infinite]"
              aria-hidden="true"
            />
            <div
              className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-[#0066CC]/25 dark:border-[#48D8FF]/30 pointer-events-none"
              aria-hidden="true"
            />

            {/* Center Focal Emblem */}
            <div className="relative z-10 w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-[#0066CC] dark:bg-gradient-to-br dark:from-[#0066CC] dark:to-[#0A1F3D] border border-[#38A8FF]/50 flex flex-col items-center justify-center shadow-lg">
              <ActiveIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              <span className="text-[11px] font-mono font-bold text-sky-100 mt-1 tabular-nums">
                {activeStage.step}
              </span>
            </div>
          </div>

          {/* Top-Left Stage Kicker */}
          <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#0A1F3D]/90 border border-slate-200 dark:border-white/10 text-left z-20">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block leading-tight">
              Focus Area
            </span>
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              {activeStage.title}
            </span>
          </div>

          {/* Bottom-Right Channel Summary */}
          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#0A1F3D]/90 border border-slate-200 dark:border-[#38A8FF]/30 text-right z-20">
            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              {activeStage.channelLabel}
            </div>
            <div className="text-xs font-bold text-[#0066CC] dark:text-[#48D8FF]">
              {activeStage.channel}
            </div>
          </div>
        </div>

        {/* Interactive 4-Phase Selector Tabs */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5"
          role="tablist"
          aria-label="Growth architecture stages"
        >
          {STAGES.map((stg, idx) => {
            const Icon = stg.icon;
            const isSelected = activeStageIndex === idx;

            return (
              <button
                key={stg.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectStage(idx)}
                className={`p-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38A8FF] ${
                  isSelected
                    ? 'bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border-[#0066CC] dark:border-[#38A8FF]'
                    : 'bg-slate-50 dark:bg-[#061426]/60 border-slate-200 dark:border-white/10 hover:border-[#0066CC]/50 dark:hover:border-[#38A8FF]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#0066CC] dark:bg-[#38A8FF] text-white dark:text-[#061426]'
                        : 'bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span
                    className={`text-[11px] font-mono font-semibold tabular-nums ${
                      isSelected ? 'text-[#0066CC] dark:text-[#48D8FF]' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {stg.step}
                  </span>
                </div>

                <div>
                  <div
                    className={`text-xs font-bold truncate ${
                      isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {stg.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {stg.channelLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Description */}
        <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-[#061426]/70 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 text-xs">
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
            {activeStage.desc}
          </p>
          <ArrowUpRight className="w-4 h-4 text-[#0066CC] dark:text-[#48D8FF] shrink-0" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
