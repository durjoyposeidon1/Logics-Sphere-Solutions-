import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Target,
  TrendingUp,
  Activity,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowUpRight,
} from 'lucide-react';

interface StageData {
  id: string;
  step: string;
  title: string;
  metric: string;
  metricLabel: string;
  desc: string;
  accent: string;
  icon: React.ElementType;
}

interface HeroCinematic3DVisualProps {
  activeStageIndex: number;
  onSelectStage: (index: number) => void;
  className?: string;
}

const STAGES: StageData[] = [
  {
    id: 'audience',
    step: '01',
    title: 'Audience Intent',
    metric: '94% Intent',
    metricLabel: 'Buyer Precision',
    desc: 'Targeted demographic & in-market search signals',
    accent: '#38A8FF',
    icon: Users,
  },
  {
    id: 'campaign',
    step: '02',
    title: 'Precision Ads',
    metric: 'Google + Meta',
    metricLabel: 'Cross-Network',
    desc: 'Algorithmic bid pacing and high-intent copy',
    accent: '#48D8FF',
    icon: Target,
  },
  {
    id: 'leads',
    step: '03',
    title: 'Conversion Funnel',
    metric: '+318% Yield',
    metricLabel: 'Pipeline Capture',
    desc: 'Direct WhatsApp inquiry and qualified form capture',
    accent: '#38A8FF',
    icon: TrendingUp,
  },
  {
    id: 'growth',
    step: '04',
    title: 'Compounding ROI',
    metric: '3.8x ROAS',
    metricLabel: 'Scale Velocity',
    desc: 'Continuous creative iteration & budget compounding',
    accent: '#10B981',
    icon: Activity,
  },
];

export const HeroCinematic3DVisual: React.FC<HeroCinematic3DVisualProps> = ({
  activeStageIndex,
  onSelectStage,
  className = '',
}) => {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const activeStage = STAGES[activeStageIndex] || STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <div
      className={`relative w-full max-w-[540px] mx-auto select-none ${className}`}
      style={{ perspective: 1200 }}
    >
      {/* Ambient Lighting Dome behind the 3D Visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full bg-gradient-to-tr from-[#38A8FF]/20 via-[#48D8FF]/15 to-transparent blur-[80px] pointer-events-none" />

      {/* Main Glassmorphic Housing */}
      <div className="relative rounded-3xl p-5 sm:p-7 bg-[#0A1F3D]/75 backdrop-blur-xl border border-[#38A8FF]/20 shadow-[0_25px_60px_-15px_rgba(6,20,38,0.95)] overflow-hidden">
        
        {/* Subtle Metallic Corner Sheen */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#48D8FF]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#38A8FF]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Header Row with Live Status Tag */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#38A8FF]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#38A8FF]/15 border border-[#38A8FF]/30 flex items-center justify-center text-[#38A8FF] shadow-[0_0_12px_rgba(56,168,255,0.3)]">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                Acquisition Engine
              </div>
              <div className="text-[11px] text-[#8DA0BC]">
                Real-Time Growth Nexus
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[11px] font-semibold text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Engine Active</span>
            </span>
          </div>
        </div>

        {/* 3D Isometric Orbital Visualizer Arena */}
        <div className="relative h-[220px] sm:h-[250px] w-full flex items-center justify-center my-2 overflow-hidden rounded-2xl bg-gradient-to-b from-[#061426]/90 to-[#0A1F3D]/90 border border-white/5">
          
          {/* Subtle Grid floor in 3D perspective */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(56,168,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,168,255,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              transform: 'perspective(300px) rotateX(65deg) scale(1.6)',
              transformOrigin: '50% 70%',
            }}
          />

          {/* Central Holographic 3D Spherical Core */}
          <div className="relative flex items-center justify-center">
            
            {/* Outer Slow Orbit Ring (Electric Blue) */}
            <motion.div
              className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-dashed border-[#38A8FF]/40 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            >
              {/* Micro-satellite node */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#38A8FF] shadow-[0_0_8px_#38A8FF]" />
            </motion.div>

            {/* Middle Tilted Counter-Orbit Ring (Cyan) */}
            <motion.div
              className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[#48D8FF]/35 pointer-events-none"
              style={{ transform: 'rotateX(55deg) rotateY(25deg)' }}
              animate={{ rotateZ: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute bottom-0 right-1/4 w-2 h-2 rounded-full bg-[#48D8FF] shadow-[0_0_10px_#48D8FF]" />
            </motion.div>

            {/* Inner Fast Orbit Ring */}
            <motion.div
              className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-white/20 pointer-events-none"
              style={{ transform: 'rotateX(70deg)' }}
              animate={{ rotateZ: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            />

            {/* Center Luminous Crystalline Core */}
            <motion.div
              className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#38A8FF]/40 via-[#0A1F3D] to-[#48D8FF]/30 border border-[#48D8FF]/60 flex flex-col items-center justify-center shadow-[0_0_35px_rgba(56,168,255,0.45)] cursor-pointer"
              whileHover={{ scale: 1.08 }}
              animate={{
                boxShadow: [
                  '0 0 25px rgba(56,168,255,0.35)',
                  '0 0 45px rgba(72,216,255,0.55)',
                  '0 0 25px rgba(56,168,255,0.35)',
                ],
              }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <ActiveIcon
                className="w-8 h-8 sm:w-9 sm:h-9 text-[#F5F8FF] drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              />
              <span className="text-[10px] font-mono font-bold text-[#48D8FF] mt-1 tracking-wider uppercase">
                {activeStage.step}
              </span>
            </motion.div>

            {/* Floating Live Telemetry Badge (Corner Overlay in 3D Arena) */}
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-xl bg-[#061426]/90 backdrop-blur-md border border-[#38A8FF]/30 shadow-lg text-right z-20"
            >
              <div className="text-[10px] text-[#8DA0BC] uppercase tracking-wider font-mono">
                {activeStage.metricLabel}
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[#48D8FF] font-heading">
                {activeStage.metric}
              </div>
            </motion.div>

            {/* Top-Left Stage Kicker */}
            <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#061426]/80 border border-white/10 text-left z-20">
              <span className="text-[10px] font-mono text-[#8DA0BC] block">Phase</span>
              <span className="text-xs font-bold text-white">{activeStage.title}</span>
            </div>

          </div>

        </div>

        {/* Interactive 4-Phase Stage Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5">
          {STAGES.map((stg, idx) => {
            const Icon = stg.icon;
            const isSelected = activeStageIndex === idx;

            return (
              <button
                key={stg.id}
                type="button"
                onClick={() => onSelectStage(idx)}
                onMouseEnter={() => setHoveredNode(idx)}
                onMouseLeave={() => setHoveredNode(null)}
                className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0A1F3D] border-[#38A8FF] shadow-[0_0_15px_rgba(56,168,255,0.25)] ring-1 ring-[#38A8FF]/40'
                    : 'bg-[#061426]/70 border-white/5 hover:border-[#38A8FF]/40 hover:bg-[#0A1F3D]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#38A8FF] text-[#061426]'
                        : 'bg-white/5 text-[#8DA0BC]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-semibold ${
                      isSelected ? 'text-[#48D8FF]' : 'text-slate-500'
                    }`}
                  >
                    {stg.step}
                  </span>
                </div>

                <div>
                  <div
                    className={`text-xs font-bold truncate ${
                      isSelected ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {stg.title}
                  </div>
                  <div className="text-[10px] text-[#8DA0BC] truncate">
                    {stg.metric}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Explanation Strip */}
        <div className="mt-3 p-3 rounded-xl bg-[#061426]/90 border border-[#38A8FF]/15 flex items-center justify-between text-xs">
          <p className="text-[#F5F8FF]/80 text-[11px] sm:text-xs leading-relaxed max-w-sm">
            {activeStage.desc}
          </p>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#48D8FF] shrink-0 ml-3">
            <span>High-Intent</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
    </div>
  );
};
