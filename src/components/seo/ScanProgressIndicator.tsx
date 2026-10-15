import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  FileSearch,
  Code2,
  FileCheck2,
  Network,
  Wrench,
  CheckCircle2,
  Loader2,
  Clock,
  Sparkles,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export interface ScanStepDefinition {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ScanProgressIndicatorProps {
  /** The live message streamed from the audit engine */
  currentStepMessage?: string;
  /** The target URL currently being analyzed */
  targetUrl: string;
  /** Maximum number of pages configured for crawl */
  crawlLimit?: number;
  /** Optional custom cancel callback */
  onCancel?: () => void;
  /** Optional container class */
  className?: string;
}

export const AUDIT_STEPS: ScanStepDefinition[] = [
  {
    id: 'fetch',
    label: 'Fetching URL',
    description: 'Resolving domain, checking SSL & measuring TTFB latency',
    icon: Globe,
  },
  {
    id: 'metadata',
    label: 'Parsing Metadata',
    description: 'Scanning title tags, meta descriptions, canonical & viewport',
    icon: FileSearch,
  },
  {
    id: 'structure',
    label: 'Analyzing Hierarchy',
    description: 'Inspecting H1-H6 heading hierarchy & image alt attributes',
    icon: Code2,
  },
  {
    id: 'schema',
    label: 'Validating Schema',
    description: 'Verifying Schema.org JSON-LD, Open Graph & Twitter Cards',
    icon: FileCheck2,
  },
  {
    id: 'crawl',
    label: 'Crawling & Sitemap',
    description: 'Discovering internal links, robots.txt & XML sitemaps',
    icon: Network,
  },
  {
    id: 'remediation',
    label: 'Compiling Code Fixes',
    description: 'Generating instant copy-paste code fixes & health scores',
    icon: Wrench,
  },
];

export const ScanProgressIndicator: React.FC<ScanProgressIndicatorProps> = ({
  currentStepMessage = '',
  targetUrl,
  crawlLimit = 3,
  onCancel,
  className = '',
}) => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  // Live timer state
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 0.1);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Determine active step index and computed progress percent based on incoming message
  const { activeStepIndex, targetProgressPercent, stepDetail } = useMemo(() => {
    const msg = (currentStepMessage || '').toLowerCase();

    // 0: Fetching URL
    if (
      msg.includes('ssrf') ||
      msg.includes('initializing') ||
      msg.includes('connecting') ||
      msg.includes('inspecting') ||
      msg.includes('fetching')
    ) {
      return {
        activeStepIndex: 0,
        targetProgressPercent: 16,
        stepDetail: 'Establishing secure connection & inspecting server headers...',
      };
    }

    // 1: Parsing Metadata
    if (
      msg.includes('metadata') ||
      msg.includes('title') ||
      msg.includes('description') ||
      msg.includes('viewport') ||
      msg.includes('canonical')
    ) {
      return {
        activeStepIndex: 1,
        targetProgressPercent: 35,
        stepDetail: 'Extracting <head> elements, meta description & indexability tags...',
      };
    }

    // 2: Analyzing Structure
    if (
      msg.includes('heading') ||
      msg.includes('h1') ||
      msg.includes('hierarchy') ||
      msg.includes('semantic') ||
      msg.includes('alt') ||
      msg.includes('image')
    ) {
      return {
        activeStepIndex: 2,
        targetProgressPercent: 52,
        stepDetail: 'Auditing document outline, heading levels & missing alt tags...',
      };
    }

    // 3: Validating Schema
    if (
      msg.includes('schema') ||
      msg.includes('json-ld') ||
      msg.includes('structured') ||
      msg.includes('open graph') ||
      msg.includes('social') ||
      msg.includes('twitter')
    ) {
      return {
        activeStepIndex: 3,
        targetProgressPercent: 68,
        stepDetail: 'Validating JSON-LD microdata syntax & social preview cards...',
      };
    }

    // 4: Crawling & Sitemap
    if (
      msg.includes('crawl') ||
      msg.includes('robots') ||
      msg.includes('sitemap') ||
      msg.includes('page') ||
      msg.includes('link')
    ) {
      return {
        activeStepIndex: 4,
        targetProgressPercent: 84,
        stepDetail: `Crawling discovered same-domain pages & verifying robots.txt...`,
      };
    }

    // 5: Compiling Code Fixes
    if (
      msg.includes('compil') ||
      msg.includes('fix') ||
      msg.includes('remediation') ||
      msg.includes('score') ||
      msg.includes('calculat')
    ) {
      return {
        activeStepIndex: 5,
        targetProgressPercent: 96,
        stepDetail: 'Synthesizing SEO health scores & automated remediation snippets...',
      };
    }

    // Default starting state
    return {
      activeStepIndex: 0,
      targetProgressPercent: 12,
      stepDetail: currentStepMessage || 'Preparing automated diagnostic engine...',
    };
  }, [currentStepMessage]);

  // Smoothly interpolated progress percentage
  const [animatedPercent, setAnimatedPercent] = useState(12);

  useEffect(() => {
    // Smooth progress interpolation
    const step = (targetProgressPercent - animatedPercent) * 0.25;
    if (Math.abs(step) > 0.5) {
      const timeout = setTimeout(() => {
        setAnimatedPercent((prev) => Math.min(99, Math.max(10, Math.round(prev + step))));
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      setAnimatedPercent(targetProgressPercent);
    }
  }, [targetProgressPercent, animatedPercent]);

  // Format elapsed time (e.g., 03.4s)
  const formattedTime = elapsedSeconds.toFixed(1) + 's';

  return (
    <div
      role="progressbar"
      aria-label="SEO Audit Scan Progress"
      aria-valuenow={animatedPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isDark
          ? 'bg-[#0D2A4A]/70 backdrop-blur-md border-[#38A8FF]/30 shadow-2xl shadow-[#38A8FF]/5'
          : 'bg-white border-blue-200 shadow-xl shadow-blue-500/5'
      } ${className}`}
    >
      {/* --- TOP BANNER / LIVE SCAN HEADER --- */}
      <div className="p-6 sm:p-7 border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38A8FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38A8FF]"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#38A8FF] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live SEO Audit In Progress
              </span>
            </div>

            <div className="flex items-center gap-2">
              <h2
                className={`text-xl sm:text-2xl font-black tracking-tight truncate ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Scanning <span className="text-[#38A8FF] font-mono">{targetUrl}</span>
              </h2>
            </div>

            <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Multi-factor inspection across technical performance, semantics, schema markup & robots directives.
            </p>
          </div>

          {/* Real-time metrics badges */}
          <div className="flex items-center gap-3 shrink-0 self-stretch md:self-auto justify-between md:justify-end">
            <div
              className={`px-3 py-2 rounded-xl border text-right ${
                isDark ? 'bg-[#061426] border-slate-700/60' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Elapsed</div>
              <div className="text-sm font-mono font-bold tabular-nums text-[#38A8FF] flex items-center gap-1 justify-end">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formattedTime}
              </div>
            </div>

            <div
              className={`px-3 py-2 rounded-xl border text-right ${
                isDark ? 'bg-[#061426] border-slate-700/60' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Crawl Scope</div>
              <div className={`text-sm font-bold font-mono ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Up to {crawlLimit} {crawlLimit === 1 ? 'Page' : 'Pages'}
              </div>
            </div>

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* --- DYNAMIC PROGRESS BAR --- */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                Step {activeStepIndex + 1} of {AUDIT_STEPS.length}:
              </span>
              <span className="text-[#38A8FF] font-bold">
                {AUDIT_STEPS[activeStepIndex]?.label || 'Analyzing'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-mono text-[11px]">Overall:</span>
              <span className="text-[#38A8FF] font-mono font-extrabold text-sm tabular-nums">
                {animatedPercent}%
              </span>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div
            className={`relative h-3 w-full rounded-full overflow-hidden border ${
              isDark ? 'bg-[#061426] border-slate-700/60' : 'bg-slate-100 border-slate-200'
            }`}
          >
            {/* Animated Gradient Bar */}
            <motion.div
              className="h-full rounded-full relative overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#38A8FF] to-[#00D2FF]"
              initial={{ width: '10%' }}
              animate={{ width: `${animatedPercent}%` }}
              transition={{ ease: 'easeOut', duration: 0.35 }}
            >
              {/* Shimmer light sweep animation */}
              <div
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent animate-[shimmer_2s_infinite]"
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* --- LIVE STATUS TICKER --- */}
        <div
          className={`mt-4 px-3.5 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs font-mono transition-colors ${
            isDark
              ? 'bg-[#061426]/80 border-[#38A8FF]/25 text-[#38A8FF]'
              : 'bg-blue-50/70 border-blue-200 text-blue-700'
          }`}
        >
          <Loader2 className="w-4 h-4 animate-spin shrink-0 text-[#38A8FF]" />
          <div className="truncate flex-1">
            <span className="text-slate-400 select-none mr-1.5">&gt;</span>
            <span className="font-semibold">{currentStepMessage || stepDetail}</span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#38A8FF]/15 text-[#38A8FF] shrink-0">
            Realtime
          </span>
        </div>
      </div>

      {/* --- STATUS STEPS GRID / STEPPER TIMELINE --- */}
      <div className="p-6 sm:p-7">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#38A8FF]" />
          Audit Pipeline Milestones
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {AUDIT_STEPS.map((step, idx) => {
            const isCompleted = idx < activeStepIndex;
            const isActive = idx === activeStepIndex;
            const isPending = idx > activeStepIndex;
            const IconComponent = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className={`p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 relative ${
                  isActive
                    ? isDark
                      ? 'bg-[#38A8FF]/10 border-[#38A8FF] shadow-lg shadow-[#38A8FF]/10 ring-1 ring-[#38A8FF]/40'
                      : 'bg-blue-50 border-blue-400 shadow-md ring-1 ring-blue-300'
                    : isCompleted
                      ? isDark
                        ? 'bg-[#061426]/60 border-emerald-500/30 text-slate-300'
                        : 'bg-emerald-50/40 border-emerald-200 text-slate-700'
                      : isDark
                        ? 'bg-[#061426]/30 border-slate-800 text-slate-500 opacity-60'
                        : 'bg-slate-50/60 border-slate-200 text-slate-400 opacity-60'
                }`}
              >
                {/* Step Icon Badge */}
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#38A8FF] text-white shadow-md shadow-[#38A8FF]/30'
                      : isCompleted
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isDark
                          ? 'bg-slate-800 text-slate-400 border border-slate-700'
                          : 'bg-slate-200 text-slate-500 border border-slate-300'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                  ) : (
                    <IconComponent className="w-4 h-4" />
                  )}
                </div>

                {/* Step Text Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-xs font-bold truncate ${
                        isActive
                          ? isDark
                            ? 'text-white'
                            : 'text-blue-900'
                          : isCompleted
                            ? isDark
                              ? 'text-slate-200'
                              : 'text-slate-800'
                            : isDark
                              ? 'text-slate-400'
                              : 'text-slate-500'
                      }`}
                    >
                      {step.label}
                    </span>

                    {/* Status Pill Badge */}
                    <span
                      className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-[#38A8FF] text-white animate-pulse'
                          : isCompleted
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-700/20 text-slate-500'
                      }`}
                    >
                      {isCompleted ? 'Passed' : isActive ? 'Running' : 'Queued'}
                    </span>
                  </div>

                  <p
                    className={`text-[11px] leading-relaxed mt-0.5 line-clamp-2 ${
                      isActive
                        ? isDark
                          ? 'text-slate-300'
                          : 'text-blue-700 font-medium'
                        : isDark
                          ? 'text-slate-400'
                          : 'text-slate-500'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Safety & Transparency Notice */}
        <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Read-only inspection · No modifications made to target servers</span>
          </div>
          <div className="font-mono text-slate-500">
            Powered by LogicSphere Solutions Deep Crawl Engine
          </div>
        </div>
      </div>
    </div>
  );
};
