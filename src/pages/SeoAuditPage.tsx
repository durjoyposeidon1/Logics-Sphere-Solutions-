import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  Download,
  Share2,
  RefreshCw,
  ExternalLink,
  Code2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  FileCode,
  Layers,
  Cpu
} from 'lucide-react';
import {
  auditWebsite,
  AuditResult,
  AuditIssue,
  AuditSeverity,
  AuditCategory,
  normalizeUrl
} from '../utils/seoAuditEngine';
import { SeoAuditCharts } from '../components/seo/SeoAuditCharts';
import { ScanProgressIndicator } from '../components/seo/ScanProgressIndicator';
import { AutoFixStudioModal } from '../components/seo/AutoFixStudioModal';

interface SeoAuditPageProps {
  onOpenConsultation: () => void;
}

export const SeoAuditPage: React.FC<SeoAuditPageProps> = ({ onOpenConsultation }) => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  const [inputUrl, setInputUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressStep, setProgressStep] = useState('');
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<'all' | AuditSeverity>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | AuditCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedIssueId, setExpandedIssueId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // 1-Click Auto-Fix Studio States
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [isAutoFixModalOpen, setIsAutoFixModalOpen] = useState(false);
  const [autoFixFocusedIssue, setAutoFixFocusedIssue] = useState<AuditIssue | null>(null);

  const handleApplyAutoFix = (issueIds: string[]) => {
    setResolvedIds((prev) => Array.from(new Set([...prev, ...issueIds])));
  };

  // Sample quick presets
  const presets = [
    { label: 'Current Website', url: window.location.origin },
    { label: 'Growth Agency Demo', url: 'https://logicspheresolutions.com' },
    { label: 'E-Commerce Store', url: 'https://demo-shop.example.com' },
  ];

  const handleRunAudit = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;

    setLoading(true);
    setAuditResult(null);

    // Simulated scanner progress sequence for real-time engagement
    setProgressStep('Connecting to target host & evaluating headers...');
    await new Promise((r) => setTimeout(r, 350));

    setProgressStep('Inspecting <title>, meta descriptions, and viewport...');
    await new Promise((r) => setTimeout(r, 400));

    setProgressStep('Analyzing semantic headings (H1-H6) & document hierarchy...');
    await new Promise((r) => setTimeout(r, 350));

    setProgressStep('Validating Schema.org JSON-LD & Open Graph social cards...');
    await new Promise((r) => setTimeout(r, 350));

    setProgressStep('Compiling automated code fixes & remediation plan...');

    try {
      const result = await auditWebsite(targetUrl);
      setAuditResult(result);
      // Auto-expand first critical issue if present
      const firstCritical = result.issues.find((i) => i.severity === 'critical');
      if (firstCritical) {
        setExpandedIssueId(firstCritical.id);
      }
    } catch (err) {
      console.error('Audit failed:', err);
    } finally {
      setLoading(false);
      setProgressStep('');
    }
  };

  // Initial audit of current site on mount
  useEffect(() => {
    setInputUrl(window.location.origin);
    handleRunAudit(window.location.origin);
  }, []);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleExportJson = () => {
    if (!auditResult) return;
    const blob = new Blob([JSON.stringify(auditResult, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seo-audit-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintSummary = () => {
    window.print();
  };

  // Filter issues
  const filteredIssues = (auditResult?.issues || []).filter((issue) => {
    if (filterSeverity !== 'all' && issue.severity !== filterSeverity) return false;
    if (filterCategory !== 'all' && issue.category !== filterCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        issue.title.toLowerCase().includes(q) ||
        issue.description.toLowerCase().includes(q) ||
        (issue.currentValue && issue.currentValue.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const criticalCount = (auditResult?.issues || []).filter((i) => i.severity === 'critical').length;
  const warningCount = (auditResult?.issues || []).filter((i) => i.severity === 'warning').length;
  const passedCount = (auditResult?.issues || []).filter((i) => i.severity === 'passed').length;

  const liveOverallScore = React.useMemo(() => {
    if (!auditResult) return 0;
    if (resolvedIds.length === 0) return auditResult.overallScore;
    const fixableCount = auditResult.issues.filter((i) => i.severity !== 'passed').length;
    if (fixableCount === 0) return 100;
    const resolvedFixable = auditResult.issues.filter(
      (i) => i.severity !== 'passed' && resolvedIds.includes(i.id)
    ).length;
    const maxGain = 100 - auditResult.overallScore;
    const gain = Math.round((resolvedFixable / fixableCount) * maxGain);
    return Math.min(100, auditResult.overallScore + gain);
  }, [auditResult, resolvedIds]);

  return (
    <div
      className={`min-h-screen pt-28 pb-24 transition-colors duration-200 ${
        isDark ? 'bg-[#061426] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- HERO HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#38A8FF] uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Real-Time On-Page & Technical SEO Auditor</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Audit Any URL & Generate <span className="text-[#38A8FF]">Instant Code Fixes</span>
          </h1>

          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Enter your website URL below to run an instant 25-point audit covering meta tags, schema markup, mobile readiness, and heading architecture. Get clean, copy-paste HTML code fixes ready to paste into your website.
          </p>
        </div>

        {/* --- URL INPUT BAR & PRESETS --- */}
        <div
          className={`p-4 sm:p-6 rounded-2xl border mb-10 ${
            isDark
              ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRunAudit(inputUrl);
            }}
            className="flex flex-col sm:flex-row items-stretch gap-3"
          >
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Globe className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Enter URL (e.g. https://yourwebsite.com)"
                className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all outline-none border ${
                  isDark
                    ? 'bg-[#061426] border-[#38A8FF]/30 text-white placeholder-slate-500 focus:border-[#38A8FF] focus:ring-2 focus:ring-[#38A8FF]/20'
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !inputUrl.trim()}
              className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer shrink-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Audit Website</span>
                </>
              )}
            </button>
          </form>

          {/* Quick preset chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Quick presets:</span>
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setInputUrl(preset.url);
                  handleRunAudit(preset.url);
                }}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#061426]/70 hover:bg-[#38A8FF]/15 text-slate-300 hover:text-white border border-slate-700/50'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- LOADING SCANNER STATE --- */}
        {loading && (
          <div className="mb-10 animate-in fade-in-50 duration-300">
            <ScanProgressIndicator
              currentStepMessage={progressStep}
              targetUrl={inputUrl}
              crawlLimit={1}
            />
          </div>
        )}

        {/* --- AUDIT RESULTS DECK --- */}
        {auditResult && !loading && (
          <div className="space-y-8 animate-in fade-in duration-400">
            {/* 1. OVERALL SCORE CARD & QUICK ACTIONS */}
            <div
              className={`p-6 sm:p-8 rounded-2xl border ${
                isDark
                  ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                {/* Score Circle & Overview */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <div className="relative w-28 h-28 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D2A4A] to-[#061426] border-2 border-[#38A8FF]/40 shadow-inner">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-[#38A8FF] font-mono tabular-nums leading-none">
                        {liveOverallScore}
                      </div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                        / 100 Score
                      </div>
                      {liveOverallScore > auditResult.overallScore && (
                        <div className="text-[9px] font-bold text-emerald-400 bg-emerald-500/20 px-1 py-0.2 rounded mt-1">
                          +{liveOverallScore - auditResult.overallScore} Auto-Fixed!
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        Grade: {liveOverallScore >= 90 ? 'A+' : liveOverallScore >= 80 ? 'A' : auditResult.grade}
                      </span>
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>·</span>
                      <span className={`font-mono tabular-nums ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {auditResult.loadTimeMs}ms TTFB
                      </span>
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>·</span>
                      <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                        {new Date(auditResult.analyzedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold truncate max-w-md sm:max-w-lg">
                      {auditResult.url}
                    </h2>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs pt-1">
                      <span className="text-rose-500 font-semibold font-mono tabular-nums">
                        {criticalCount} Critical
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-amber-500 font-semibold font-mono tabular-nums">
                        {warningCount} Warnings
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-emerald-500 font-semibold font-mono tabular-nums">
                        {passedCount} Passed
                      </span>
                    </div>
                  </div>
                </div>

                {/* Export & Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoFixFocusedIssue(null);
                      setIsAutoFixModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0066CC] via-[#38A8FF] to-cyan-500 hover:opacity-95 transition-all flex items-center gap-1.5 shadow-md shadow-[#38A8FF]/20 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>⚡ 1-Click Auto-Fix (অটো ফিক্স)</span>
                  </button>

                  <button
                    onClick={handleExportJson}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/40'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>

                  <button
                    onClick={handlePrintSummary}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/40'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Print Report</span>
                  </button>

                  <button
                    onClick={onOpenConsultation}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hire Expert to Fix</span>
                  </button>
                </div>
              </div>

              {/* 2. CATEGORY SCORES STRIP */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-6">
                {Object.values(auditResult.categoryScores).map((cat) => {
                  const isHigh = cat.score >= 80;
                  const isMedium = cat.score >= 50 && cat.score < 80;
                  return (
                    <div
                      key={cat.category}
                      onClick={() => setFilterCategory(cat.category)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        filterCategory === cat.category
                          ? isDark
                            ? 'bg-[#38A8FF]/15 border-[#38A8FF]'
                            : 'bg-blue-50 border-blue-500 shadow-sm'
                          : isDark
                            ? 'bg-[#061426]/70 border-slate-800 hover:border-slate-700'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-[11px] font-medium text-slate-400 truncate">
                        {cat.name}
                      </div>
                      <div className="flex items-baseline justify-between mt-1.5">
                        <span className="text-xl font-bold font-mono tabular-nums">
                          {cat.score}%
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            isHigh
                              ? 'text-emerald-500'
                              : isMedium
                                ? 'text-amber-500'
                                : 'text-rose-500'
                          }`}
                        >
                          {cat.passedCount}/{cat.totalCount} pass
                        </span>
                      </div>
                      {/* Mini progress bar */}
                      <div className="w-full h-1 rounded-full bg-slate-700/30 overflow-hidden mt-2">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isHigh
                              ? 'bg-emerald-500'
                              : isMedium
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${cat.score}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 1.5 VISUAL DIAGNOSTICS & RADAR / DONUT CHARTS (RECHARTS) */}
            <SeoAuditCharts
              result={auditResult}
              onSelectCategory={(cat) => setFilterCategory(cat)}
            />

            {/* 1-Click Auto-Fix Studio Callout */}
            <div
              className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                isDark
                  ? 'bg-gradient-to-r from-[#0066CC]/20 via-[#0D2A4A] to-[#061426] border-[#38A8FF]/40'
                  : 'bg-gradient-to-r from-blue-50 via-white to-blue-50 border-blue-200'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    অটোমেটিক সমাধান
                  </span>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>1-Click Website Auto-Fix Engine</span>
                  </h3>
                </div>
                <p className="text-xs text-slate-300 max-w-xl">
                  Automatically repair missing meta tags, viewport, canonical URLs, image alt attributes, and JSON-LD structured schemas on your site with instant code generation or 1-line script injection.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setAutoFixFocusedIssue(null);
                    setIsAutoFixModalOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0066CC] to-[#38A8FF] hover:opacity-90 transition-all flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  <span>⚡ Launch Auto-Fix Studio</span>
                </button>
              </div>
            </div>

            {/* --- FILTER & SEARCH CONTROLS --- */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Severity filter segmented buttons */}
              <div
                className={`inline-flex items-center p-1 rounded-xl border ${
                  isDark ? 'bg-[#0D2A4A]/50 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  onClick={() => setFilterSeverity('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    filterSeverity === 'all'
                      ? isDark
                        ? 'bg-[#38A8FF] text-white shadow-sm'
                        : 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  All ({auditResult.issues.length})
                </button>
                <button
                  onClick={() => setFilterSeverity('critical')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                    filterSeverity === 'critical'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-rose-400 hover:text-rose-300'
                  }`}
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Critical ({criticalCount})</span>
                </button>
                <button
                  onClick={() => setFilterSeverity('warning')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                    filterSeverity === 'warning'
                      ? 'bg-amber-500 text-slate-900 font-bold shadow-sm'
                      : 'text-amber-400 hover:text-amber-300'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Warnings ({warningCount})</span>
                </button>
                <button
                  onClick={() => setFilterSeverity('passed')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                    filterSeverity === 'passed'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-emerald-400 hover:text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Passed ({passedCount})</span>
                </button>
              </div>

              {/* Category filter pills & Search */}
              <div className="flex items-center gap-2">
                {filterCategory !== 'all' && (
                  <button
                    onClick={() => setFilterCategory('all')}
                    className="text-xs text-[#38A8FF] hover:underline px-2 py-1 font-semibold cursor-pointer"
                  >
                    Reset category filter ({filterCategory})
                  </button>
                )}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search issues..."
                    className={`pl-8 pr-3 py-1.5 rounded-lg text-xs outline-none border transition-all ${
                      isDark
                        ? 'bg-[#0D2A4A]/50 border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* --- ISSUES LIST & INSTANT CODE FIX STUDIO --- */}
            <div className="space-y-4">
              {filteredIssues.length === 0 ? (
                <div
                  className={`p-8 text-center rounded-2xl border ${
                    isDark ? 'bg-[#0D2A4A]/30 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <p className="text-sm text-slate-400">
                    No issues found matching your selected filters.
                  </p>
                </div>
              ) : (
                filteredIssues.map((issue) => {
                  const isExpanded = expandedIssueId === issue.id;
                  const hasFix = !!issue.codeFix;

                  return (
                    <div
                      key={issue.id}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        issue.severity === 'critical'
                          ? isDark
                            ? 'bg-[#0D2A4A]/50 border-rose-500/40'
                            : 'bg-white border-rose-200'
                          : issue.severity === 'warning'
                            ? isDark
                              ? 'bg-[#0D2A4A]/40 border-amber-500/30'
                              : 'bg-white border-amber-200'
                            : isDark
                              ? 'bg-[#0D2A4A]/20 border-slate-800'
                              : 'bg-white border-slate-200'
                      }`}
                    >
                      {/* Issue Header Bar */}
                      <div
                        onClick={() => setExpandedIssueId(isExpanded ? null : issue.id)}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-500/5 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {issue.severity === 'critical' && (
                              <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                            )}
                            {issue.severity === 'warning' && (
                              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                            )}
                            {issue.severity === 'passed' && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            )}
                          </div>

                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className={`font-semibold uppercase tracking-wider ${
                                  issue.severity === 'critical'
                                    ? 'text-rose-400'
                                    : issue.severity === 'warning'
                                      ? 'text-amber-400'
                                      : 'text-emerald-400'
                                }`}
                              >
                                {issue.severity}
                              </span>
                              <span className="text-slate-400">·</span>
                              <span className="text-slate-400 uppercase tracking-wider">
                                {issue.category}
                              </span>
                            </div>

                            <h3 className="text-base font-bold text-slate-100 dark:text-white">
                              {issue.title}
                            </h3>

                            <p className="text-xs text-slate-300 dark:text-slate-300 max-w-2xl">
                              {issue.description}
                            </p>
                          </div>
                        </div>

                        {/* Right side status / action preview */}
                        <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                          {issue.severity !== 'passed' && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAutoFixFocusedIssue(issue);
                                setIsAutoFixModalOpen(true);
                              }}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 px-2.5 py-1 rounded-lg border border-emerald-500/30 transition-all cursor-pointer"
                            >
                              <Zap className="w-3 h-3 text-emerald-400" />
                              <span>⚡ Auto-Fix</span>
                            </button>
                          )}

                          {hasFix && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#38A8FF] bg-[#38A8FF]/10 px-2 py-0.5 rounded border border-[#38A8FF]/30">
                              <Code2 className="w-3 h-3" />
                              <span>Code Fix Ready</span>
                            </span>
                          )}

                          <span className="text-xs text-slate-400 font-medium hover:text-white transition-colors">
                            {isExpanded ? 'Hide Details' : 'View Fix'}
                          </span>
                        </div>
                      </div>

                      {/* Expanded Details & Code Remediation Studio */}
                      {isExpanded && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-200/40 dark:border-slate-800/60 space-y-4">
                          {/* Diagnostic Comparison */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            {issue.currentValue && (
                              <div
                                className={`p-3 rounded-xl border ${
                                  isDark ? 'bg-[#061426] border-slate-800' : 'bg-slate-50 border-slate-200'
                                }`}
                              >
                                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                  Current Value Detected
                                </div>
                                <div className="font-mono text-slate-200 break-all">
                                  {issue.currentValue}
                                </div>
                              </div>
                            )}

                            {issue.recommendedValue && (
                              <div
                                className={`p-3 rounded-xl border ${
                                  isDark ? 'bg-[#061426] border-slate-800' : 'bg-slate-50 border-slate-200'
                                }`}
                              >
                                <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                                  Google Recommended Standard
                                </div>
                                <div className="text-slate-300">
                                  {issue.recommendedValue}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Instant Code Fix Box */}
                          {issue.codeFix && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs font-semibold text-[#38A8FF]">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>Automated Code Fix Snippet</span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleCopyCode(issue.id, issue.codeFix!)}
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                                    copiedId === issue.id
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-[#38A8FF] text-white hover:bg-[#208DEB]'
                                  }`}
                                >
                                  {copiedId === issue.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Copied to Clipboard!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copy Code Fix</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#061426] p-4 font-mono text-xs text-emerald-300 overflow-x-auto">
                                <pre className="whitespace-pre-wrap leading-relaxed">
                                  {issue.codeFix}
                                </pre>
                              </div>

                              {issue.fixExplanation && (
                                <p className="text-xs text-slate-400">
                                  💡 <span className="font-semibold text-slate-300">How to apply:</span> {issue.fixExplanation}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* --- BOTTOM CALL TO ACTION / DONE-FOR-YOU OVERHAUL --- */}
            <div
              className={`p-8 rounded-2xl border text-center space-y-4 ${
                isDark
                  ? 'bg-gradient-to-r from-[#0D2A4A] via-[#061426] to-[#0D2A4A] border-[#38A8FF]/30 shadow-2xl'
                  : 'bg-gradient-to-r from-blue-50 via-white to-blue-50 border-blue-200'
              }`}
            >
              <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/40">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <div className="space-y-1 max-w-xl mx-auto">
                <h3 className="text-xl sm:text-2xl font-bold">
                  Want Our Engineers to Fix All SEO Issues For You?
                </h3>
                <p className="text-sm text-slate-300 dark:text-slate-300">
                  LogicSphere Solutions provides complete technical SEO remediation, core web vitals optimization, and high-authority search acquisition systems.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-[#38A8FF]/25 cursor-pointer"
                >
                  <span>Book Free Technical Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- 1-CLICK AUTO-FIX STUDIO MODAL --- */}
        {auditResult && (
          <AutoFixStudioModal
            isOpen={isAutoFixModalOpen}
            onClose={() => {
              setIsAutoFixModalOpen(false);
              setAutoFixFocusedIssue(null);
            }}
            result={auditResult}
            focusedIssue={autoFixFocusedIssue}
            onApplyFix={handleApplyAutoFix}
            isDark={isDark}
          />
        )}
      </div>
    </div>
  );
};
