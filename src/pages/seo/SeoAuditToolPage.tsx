import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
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
  Code2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Sliders,
  Eye,
  EyeOff,
  BookmarkPlus,
  Send,
  FileSpreadsheet,
  Layers,
  Printer,
  Settings2
} from 'lucide-react';
import {
  auditWebsite,
  validateAuditUrl,
  AuditResult,
  AuditIssue,
  AuditSeverity,
  AuditCategory
} from '../../utils/seoAuditEngine';
import { SeoAuditCharts } from '../../components/seo/SeoAuditCharts';
import { ScanProgressIndicator } from '../../components/seo/ScanProgressIndicator';
import { AutoFixStudioModal } from '../../components/seo/AutoFixStudioModal';
import { BulkAuditView } from '../../components/seo/BulkAuditView';
import { ShareResultsModal } from '../../components/seo/ShareResultsModal';
import { ShareResultsCard } from '../../components/seo/ShareResultsCard';
import {
  saveAuditReport,
  exportAuditIssuesToCsv,
  updateReportIssueStatus
} from '../../services/seoReportsService';
import { createConsultation } from '../../services/dataService';

interface SeoAuditToolPageProps {
  onOpenConsultation: () => void;
}

export const SeoAuditToolPage: React.FC<SeoAuditToolPageProps> = ({ onOpenConsultation }) => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  const [auditMode, setAuditMode] = useState<'single' | 'bulk'>('single');
  const [inputUrl, setInputUrl] = useState('');
  const [crawlLimit, setCrawlLimit] = useState(3);
  const [loading, setLoading] = useState(false);
  const [progressStep, setProgressStep] = useState('');
  const [validationError, setValidationError] = useState('');
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);

  // Issue views & filters
  const [viewMode, setViewMode] = useState<'all' | 'fix-center' | 'resolved' | 'dismissed'>('all');
  const [filterSeverity, setFilterSeverity] = useState<'all' | AuditSeverity>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | AuditCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIssueId, setExpandedIssueId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Issue Tracking States
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  // 1-Click Auto-Fix Studio States
  const [isAutoFixModalOpen, setIsAutoFixModalOpen] = useState(false);
  const [autoFixFocusedIssue, setAutoFixFocusedIssue] = useState<AuditIssue | null>(null);
  const [autoFixInitialTab, setAutoFixInitialTab] = useState<'script' | 'head' | 'ai-patch' | 'files' | 'cms'>('script');

  // Deployment Notice & Studio Fix Tracking
  const [previousStudioFixes, setPreviousStudioFixes] = useState<string[]>([]);
  const [showDeploymentBanner, setShowDeploymentBanner] = useState(false);
  const [copiedEmbedScript, setCopiedEmbedScript] = useState(false);

  // Share Results Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleApplyAutoFix = (issueIds: string[]) => {
    if (!issueIds || issueIds.length === 0) return;

    const nextResolvedList = Array.from(new Set([...resolvedIds, ...issueIds]));

    // 1. Immutable functional update for resolved issue IDs
    setResolvedIds(nextResolvedList);

    // 2. Immutable functional update removing newly resolved from dismissed IDs
    setDismissedIds((prevDismissed) =>
      prevDismissed.filter((id) => !issueIds.includes(id))
    );

    // 3. Immutable functional update for auditResult: Preserves the entire existing audit result without wiping or mutating
    setAuditResult((prevResult) => {
      if (!prevResult) return null;

      // Save applied fixes persistently for this target URL in localStorage
      try {
        localStorage.setItem(`seo_applied_fixes_${encodeURIComponent(prevResult.url)}`, JSON.stringify(nextResolvedList));
      } catch {}

      // Immutably clone and update issues list
      const nextIssues: AuditIssue[] = (prevResult.issues || []).map((issue) => {
        if (issueIds.includes(issue.id)) {
          return {
            ...issue,
            resolved: true,
            dismissed: false,
          };
        }
        return { ...issue };
      });

      // Calculate boosted score based on resolved issues
      const fixableCount = nextIssues.filter((i) => i.severity !== 'passed').length;
      const allResolvedIds = new Set([...resolvedIds, ...issueIds]);
      const resolvedFixable = nextIssues.filter(
        (i) => i.severity !== 'passed' && (i.resolved || allResolvedIds.has(i.id))
      ).length;
      const baseScore = prevResult.overallScore || 0;
      const maxGain = 100 - baseScore;
      const gain = fixableCount > 0 ? Math.round((resolvedFixable / fixableCount) * maxGain) : 0;
      const boostedScore = Math.min(100, baseScore + gain);
      const boostedGrade =
        boostedScore >= 90 ? 'A+' : boostedScore >= 80 ? 'A' : boostedScore >= 70 ? 'B' : prevResult.grade;

      // Return a brand-new immutable copy preserving all previous audit results
      return {
        ...prevResult,
        overallScore: boostedScore,
        grade: boostedGrade,
        issues: nextIssues,
        crawledPages: prevResult.crawledPages ? [...prevResult.crawledPages] : [],
        categoryScores: prevResult.categoryScores ? { ...prevResult.categoryScores } : ({} as any),
        metrics: prevResult.metrics ? { ...prevResult.metrics } : ({} as any),
      };
    });
  };

  const handleRestoreStudioFixes = () => {
    if (previousStudioFixes.length > 0) {
      handleApplyAutoFix(previousStudioFixes);
      setShowDeploymentBanner(false);
    }
  };

  const handleCopyEmbedScriptDirect = (url: string) => {
    const script = `<script src="https://cdn.jsdelivr.net/gh/logicspheresolutions/seo-autofix@1.0.0/dist/autofix.min.js" data-site="${url}" defer></script>`;
    navigator.clipboard.writeText(script);
    setCopiedEmbedScript(true);
    setTimeout(() => setCopiedEmbedScript(false), 2500);
  };

  const handleSelectBulkResult = (result: AuditResult) => {
    if (!result) return;
    setAuditResult(() => ({ ...result }));
    setInputUrl(result.url || '');
    setResolvedIds([]);
    setDismissedIds([]);
    setShowDeploymentBanner(false);
    setAuditMode('single');
    setTimeout(() => {
      window.scrollTo({ top: 420, behavior: 'smooth' });
    }, 100);
  };

  const handleOpenAutoFixForBulk = (result: AuditResult) => {
    if (!result) return;
    setAuditResult((prev) => (prev && prev.url === result.url ? prev : { ...result }));
    setAutoFixFocusedIssue(null);
    setAutoFixInitialTab('script');
    setIsAutoFixModalOpen(true);
  };

  // Lead Form States
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadWebsite, setLeadWebsite] = useState('');
  const [leadChallenge, setLeadChallenge] = useState('Technical SEO & Core Web Vitals');
  const [leadNotes, setLeadNotes] = useState('');
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadError, setLeadError] = useState('');

  // Sample quick presets
  const presets = [
    { label: 'This Website', url: window.location.origin },
    { label: 'Agency Portal', url: 'https://www.logicspheresolutions.online' },
    { label: 'E-Commerce Store', url: 'https://demo-shop.example.com' },
  ];

  const handleRunAudit = async (targetUrl: string, limit: number = crawlLimit) => {
    setValidationError('');
    const check = validateAuditUrl(targetUrl);
    if (!check.valid) {
      setValidationError(check.error || 'Please enter a valid website URL.');
      return;
    }

    setLoading(true);
    // Keep existing audit result in state so the UI does not blank out during re-scan
    setResolvedIds([]);
    setDismissedIds([]);

    // Check if user previously applied fixes for this targetUrl
    let savedFixes: string[] = [];
    try {
      const saved = localStorage.getItem(`seo_applied_fixes_${encodeURIComponent(targetUrl)}`);
      if (saved) {
        savedFixes = JSON.parse(saved);
      }
    } catch {}

    try {
      const result = await auditWebsite(targetUrl, limit, (step) => {
        setProgressStep(step);
      });
      setAuditResult(() => ({ ...result }));
      setLeadWebsite(result.url);

      // If user had applied fixes in Studio, check if live server still lacks them
      if (savedFixes && savedFixes.length > 0) {
        const stillFailing = result.issues.filter(
          (i) => i.severity !== 'passed' && savedFixes.includes(i.id)
        );
        if (stillFailing.length > 0) {
          setPreviousStudioFixes(savedFixes);
          setShowDeploymentBanner(true);
        } else {
          setPreviousStudioFixes([]);
          setShowDeploymentBanner(false);
        }
      } else {
        setPreviousStudioFixes([]);
        setShowDeploymentBanner(false);
      }

      // Auto-save to local reports history
      await saveAuditReport(result, [], []);

      // Auto-expand first critical issue
      const firstCritical = result.issues.find((i) => i.severity === 'critical');
      if (firstCritical) {
        setExpandedIssueId(firstCritical.id);
      }
    } catch (err: any) {
      console.error('Audit failed:', err);
      setValidationError(err.message || 'Audit encountered an unexpected network error.');
    } finally {
      setLoading(false);
      setProgressStep('');
    }
  };

  // Run initial audit on load
  useEffect(() => {
    setInputUrl(window.location.origin);
    handleRunAudit(window.location.origin, 3);
  }, []);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleToggleResolved = (issueId: string) => {
    setResolvedIds((prev) => {
      const isResolved = prev.includes(issueId);
      return isResolved ? prev.filter((id) => id !== issueId) : [...prev, issueId];
    });

    setDismissedIds((prev) => prev.filter((id) => id !== issueId));

    setAuditResult((prevResult) => {
      if (!prevResult) return null;
      return {
        ...prevResult,
        issues: (prevResult.issues || []).map((issue) =>
          issue.id === issueId
            ? { ...issue, resolved: !issue.resolved, dismissed: false }
            : { ...issue }
        ),
        crawledPages: prevResult.crawledPages ? [...prevResult.crawledPages] : [],
        categoryScores: prevResult.categoryScores ? { ...prevResult.categoryScores } : ({} as any),
        metrics: prevResult.metrics ? { ...prevResult.metrics } : ({} as any),
      };
    });
  };

  const handleToggleDismissed = (issueId: string) => {
    setDismissedIds((prev) => {
      const isDismissed = prev.includes(issueId);
      return isDismissed ? prev.filter((id) => id !== issueId) : [...prev, issueId];
    });

    setResolvedIds((prev) => prev.filter((id) => id !== issueId));

    setAuditResult((prevResult) => {
      if (!prevResult) return null;
      return {
        ...prevResult,
        issues: (prevResult.issues || []).map((issue) =>
          issue.id === issueId
            ? { ...issue, dismissed: !issue.dismissed, resolved: false }
            : { ...issue }
        ),
        crawledPages: prevResult.crawledPages ? [...prevResult.crawledPages] : [],
        categoryScores: prevResult.categoryScores ? { ...prevResult.categoryScores } : ({} as any),
        metrics: prevResult.metrics ? { ...prevResult.metrics } : ({} as any),
      };
    });
  };

  const handleSaveToHistory = async () => {
    if (!auditResult) return;
    await saveAuditReport(auditResult, resolvedIds, dismissedIds);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleDownloadDisplayedCsv = () => {
    if (!auditResult) return;

    let filterTag = viewMode;
    if (filterSeverity !== 'all') filterTag += `-${filterSeverity}`;
    if (filterCategory !== 'all') filterTag += `-${filterCategory}`;
    if (searchQuery.trim()) filterTag += '-search';

    exportAuditIssuesToCsv(auditResult, {
      issues: filteredIssues.length > 0 ? filteredIssues : auditResult.issues,
      resolvedIssueIds: resolvedIds,
      dismissedIssueIds: dismissedIds,
      filterLabel: filterTag,
      liveScore: liveOverallScore,
    });

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError('');

    if (!leadName.trim() || !leadEmail.trim()) {
      setLeadError('Please provide your name and business email.');
      return;
    }

    setLeadSubmitting(true);
    try {
      await createConsultation({
        name: leadName.trim(),
        email: leadEmail.trim(),
        company: leadWebsite.trim() || auditResult?.url,
        service: 'Technical SEO Audit & Fix',
        businessGoal: leadChallenge,
        notes: leadNotes.trim()
          ? `${leadNotes} (Score: ${auditResult?.overallScore || 'N/A'})`
          : `Requested from SEO Tool. Overall Score: ${auditResult?.overallScore || 'N/A'}/100`,
      });
      setLeadSuccess(true);
    } catch (err: any) {
      console.error('Lead submission failed:', err);
      setLeadError('Could not submit inquiry. Please try WhatsApp or email directly.');
    } finally {
      setLeadSubmitting(false);
    }
  };

  // Filter Issues
  const filteredIssues = (auditResult?.issues || []).filter((issue) => {
    const isResolved = resolvedIds.includes(issue.id);
    const isDismissed = dismissedIds.includes(issue.id);

    if (viewMode === 'resolved' && !isResolved) return false;
    if (viewMode === 'dismissed' && !isDismissed) return false;
    if (viewMode === 'fix-center' && (isResolved || isDismissed || issue.severity === 'passed')) return false;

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

  // Dynamic Live SEO Score Boosted by Auto-Fixes & Resolved Issues
  const liveOverallScore = React.useMemo(() => {
    if (!auditResult) return 0;
    const issues = auditResult.issues || [];
    if (resolvedIds.length === 0) return auditResult.overallScore || 0;
    const fixableCount = issues.filter((i) => i.severity !== 'passed').length;
    if (fixableCount === 0) return 100;
    const resolvedFixable = issues.filter(
      (i) => i.severity !== 'passed' && (resolvedIds.includes(i.id) || i.resolved)
    ).length;
    const baseScore = auditResult.overallScore || 0;
    const maxGain = 100 - baseScore;
    const gain = fixableCount > 0 ? Math.round((resolvedFixable / fixableCount) * maxGain) : 0;
    return Math.min(100, baseScore + gain);
  }, [auditResult, resolvedIds]);

  return (
    <div
      className={`min-h-screen pt-28 pb-24 transition-colors duration-200 ${
        isDark ? 'bg-[#061426] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* --- HEADER --- */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#38A8FF] uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Full-Spectrum Website Audit & Fix Engine</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Audit Any Website & <span className="text-[#38A8FF]">Remediate SEO Issues</span>
          </h1>

          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Crawl and inspect technical SEO, duplicate titles, canonical tags, schema markup, and heading structures. Get transparent scores and verified code snippets ready to apply.
          </p>
        </div>

        {/* --- AUDIT MODE SELECTOR (Single URL vs Bulk URLs) --- */}
        <div className="flex items-center justify-center pt-2">
          <div
            className={`inline-flex items-center p-1.5 rounded-2xl border ${
              isDark ? 'bg-[#0D2A4A]/70 border-slate-800' : 'bg-slate-200/80 border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setAuditMode('single')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                auditMode === 'single'
                  ? isDark
                    ? 'bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30'
                    : 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Single URL Audit</span>
            </button>

            <button
              type="button"
              onClick={() => setAuditMode('bulk')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                auditMode === 'bulk'
                  ? isDark
                    ? 'bg-[#0066CC] text-white shadow-md shadow-[#0066CC]/30'
                    : 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Bulk URLs Audit</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/30">
                Multi-URL
              </span>
            </button>
          </div>
        </div>

        {/* --- BULK AUDIT VIEW --- */}
        {auditMode === 'bulk' && (
          <BulkAuditView
            isDark={isDark}
            onSelectAuditResult={handleSelectBulkResult}
            onOpenAutoFix={handleOpenAutoFixForBulk}
            onOpenConsultation={onOpenConsultation}
          />
        )}

        {/* --- SINGLE AUDIT CONTROLS & INPUT FORM --- */}
        {auditMode === 'single' && (
          <>
            <div
              className={`p-5 sm:p-7 rounded-2xl border ${
                isDark
                  ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRunAudit(inputUrl, crawlLimit);
            }}
            className="space-y-4"
          >
            <div className="flex flex-col lg:flex-row items-stretch gap-3">
              {/* URL Input */}
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Globe className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => {
                    setInputUrl(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Enter website URL (e.g. https://yourbusiness.com)"
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all outline-none border ${
                    validationError
                      ? 'border-rose-500 bg-rose-500/10 text-white'
                      : isDark
                        ? 'bg-[#061426] border-[#38A8FF]/30 text-white placeholder-slate-500 focus:border-[#38A8FF] focus:ring-2 focus:ring-[#38A8FF]/20'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white'
                  }`}
                />
              </div>

              {/* Crawl Limit Selector */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border shrink-0 bg-black/20 border-slate-700/60">
                <Sliders className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400">Pages:</span>
                <select
                  value={crawlLimit}
                  onChange={(e) => setCrawlLimit(parseInt(e.target.value, 10))}
                  className="bg-transparent text-xs font-bold text-[#38A8FF] outline-none cursor-pointer"
                >
                  <option value={1} className="bg-[#061426] text-white">1 Page (Fast)</option>
                  <option value={3} className="bg-[#061426] text-white">3 Pages (Recommended)</option>
                  <option value={5} className="bg-[#061426] text-white">5 Pages (Standard)</option>
                  <option value={10} className="bg-[#061426] text-white">10 Pages (Free Limit)</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !inputUrl.trim()}
                className="px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shrink-0"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Analyze Website</span>
                  </>
                )}
              </button>
            </div>

            {/* Validation Error Message */}
            {validationError && (
              <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/25 px-3 py-2 rounded-lg animate-in fade-in">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Presets and Free Tier Transparency */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Quick presets:</span>
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setInputUrl(preset.url);
                      handleRunAudit(preset.url, crawlLimit);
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

              <div className="text-[11px] text-slate-400">
                🔒 Free tier limit: 10 pages per crawl. Zero signup or credit card required.
              </div>
            </div>
          </form>
        </div>

        {/* --- LIVE SCANNER PROGRESS --- */}
        {loading && (
          <div className="animate-in fade-in-50 duration-300">
            <ScanProgressIndicator
              currentStepMessage={progressStep}
              targetUrl={inputUrl}
              crawlLimit={crawlLimit}
            />
          </div>
        )}

        {/* --- AUDIT RESULTS DECK --- */}
        {auditResult && !loading && (
          <div className="space-y-8 animate-in fade-in duration-400">
            {/* 1. OVERALL SCORE CARD */}
            <div
              className={`p-6 sm:p-8 rounded-2xl border ${
                isDark
                  ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                {/* Score Pill */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <div className="relative w-28 h-28 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D2A4A] to-[#061426] border-2 border-[#38A8FF]/40 shadow-inner">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-[#38A8FF] font-mono tabular-nums leading-none">
                        {liveOverallScore}
                      </div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                        / 100 Health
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
                      <span className="text-slate-400">·</span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {auditResult.crawledPages.length} Pages Crawled
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {auditResult.loadTimeMs}ms TTFB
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

                {/* Actions: Auto-Fix, Save, Export CSV, Print, Hire */}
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
                    onClick={handleSaveToHistory}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      saveSuccess
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : isDark
                          ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/40'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    <span>{saveSuccess ? 'Saved in Reports!' : 'Save Report'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadDisplayedCsv}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      downloadSuccess
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                        : isDark
                          ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/40'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                    title="Download currently displayed audit results as a CSV spreadsheet for user documentation"
                  >
                    {downloadSuccess ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-[#38A8FF]" />
                        <span>Download CSV</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsShareModalOpen(true)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#061426] border-[#38A8FF]/40 text-[#38A8FF] hover:bg-[#38A8FF]/15 hover:text-white'
                        : 'bg-blue-50 border-blue-200 text-[#0066CC] hover:bg-blue-100 shadow-sm'
                    }`}
                    title="Share audit score and summary to LinkedIn, Twitter, or via Email"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#38A8FF]" />
                    <span>Share Results</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/40'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                    title="Print report or save as PDF"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print PDF</span>
                  </button>

                  <button
                    onClick={onOpenConsultation}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Fix With Expert</span>
                  </button>
                </div>
              </div>

              {/* Crawled Subpages Strip */}
              {auditResult.crawledPages.length > 1 && (
                <div className="pt-4 pb-2 border-b border-slate-200/40 dark:border-slate-800/60">
                  <div className="text-xs font-semibold text-slate-400 mb-2">
                    Crawled Pages ({auditResult.crawledPages.length}):
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    {auditResult.crawledPages.map((page, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-1 rounded-md border text-[11px] truncate max-w-xs ${
                          isDark
                            ? 'bg-[#061426]/70 border-slate-800 text-slate-300'
                            : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                        title={page.url}
                      >
                        {page.url.replace(/^https?:\/\/[^/]+/, '') || '/'} ({page.loadTimeMs}ms)
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Category Scores Strip */}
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

            {/* 2. RECHARTS RADAR & DONUT CHARTS */}
            <SeoAuditCharts
              result={auditResult}
              onSelectCategory={(cat) => setFilterCategory(cat)}
            />

            {/* 2.5 INLINE SHARE RESULTS CARD */}
            <ShareResultsCard
              result={auditResult}
              liveScore={liveOverallScore}
              isDark={isDark}
              onOpenModal={() => setIsShareModalOpen(true)}
            />

            {/* 3. FIX CENTER & ISSUE MANAGEMENT BAR */}
            <div className="space-y-4">
              {/* Live Server vs Studio Fix Deployment Notice */}
              {showDeploymentBanner && previousStudioFixes.length > 0 && (
                <div
                  className={`p-5 rounded-2xl border ${
                    isDark
                      ? 'bg-amber-950/40 border-amber-500/50 text-amber-100 shadow-lg shadow-amber-950/20'
                      : 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
                  }`}
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/40">
                          লাইভ সার্ভার অবস্থা
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>লাইভ ওয়েবসাইটে কোড এখনও যুক্ত করা হয়নি (Deployment Pending)</span>
                        </h4>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        আপনি পূর্বে স্টুডিওতে <strong>{previousStudioFixes.length}টি সমস্যার ফিক্স</strong> তৈরি করেছেন। কিন্তু কোনো ব্রাউজার অডিট টুল আপনার পাসওয়ার্ড বা সার্ভার এক্সেস ছাড়া আপনার ওয়েবসাইটের ফাইলে নিজে নিজে কোড বসাতে পারে না।
                        আপনার সাইটে এই ফিক্স স্থায়ী করতে নিচের স্ক্রিপ্টটি আপনার ওয়েবসাইটের <code className="font-mono text-cyan-300">&lt;head&gt;</code>-এ বা WordPress-এ পেস্ট করে সেভ করুন।
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyEmbedScriptDirect(auditResult?.url || '')}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0066CC] hover:bg-[#0052A3] text-white shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedEmbedScript ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>স্ক্রিপ্ট কপি হয়েছে!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>⚡ স্ক্রিপ্ট কপি করুন</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setAutoFixInitialTab('cms');
                          setAutoFixFocusedIssue(null);
                          setIsAutoFixModalOpen(true);
                        }}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Settings2 className="w-3.5 h-3.5" />
                        <span>📖 WordPress / Shopify গাইড</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRestoreStudioFixes}
                        className="px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition-all cursor-pointer"
                        title="স্টুডিওতে সমাধানকৃত স্কোর ও রেজাল্ট প্রদর্শন করুন"
                      >
                        <span>👁️ স্টুডিও ফিক্স ভিউ চালু করুন</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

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

              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                {/* Mode Selector: All vs Fix Center vs Resolved vs Dismissed */}
                <div
                  className={`inline-flex items-center p-1 rounded-xl border ${
                    isDark ? 'bg-[#0D2A4A]/50 border-slate-800' : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => setViewMode('all')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'all'
                        ? isDark
                          ? 'bg-[#38A8FF] text-white shadow-sm'
                          : 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All Checks ({auditResult.issues.length})
                  </button>

                  <button
                    onClick={() => setViewMode('fix-center')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                      viewMode === 'fix-center'
                        ? 'bg-[#0066CC] text-white shadow-sm'
                        : 'text-[#38A8FF] hover:text-white'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Fix Center ({criticalCount + warningCount})</span>
                  </button>

                  <button
                    onClick={() => setViewMode('resolved')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                      viewMode === 'resolved'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-emerald-400 hover:text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Resolved ({resolvedIds.length})</span>
                  </button>

                  <button
                    onClick={() => setViewMode('dismissed')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                      viewMode === 'dismissed'
                        ? 'bg-slate-700 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Dismissed ({dismissedIds.length})</span>
                  </button>
                </div>

                {/* Search query input & Download CSV action */}
                <div className="flex flex-wrap items-center gap-2">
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

                  <button
                    type="button"
                    onClick={handleDownloadDisplayedCsv}
                    title="Download currently displayed audit results as CSV documentation"
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      downloadSuccess
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                        : isDark
                          ? 'bg-[#0D2A4A]/70 border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]/50'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    {downloadSuccess ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-[#38A8FF]" />
                        <span>Download CSV ({filteredIssues.length})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Issues List */}
              <div className="space-y-4">
                {filteredIssues.length === 0 ? (
                  <div
                    className={`p-8 text-center rounded-2xl border ${
                      isDark ? 'bg-[#0D2A4A]/30 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <p className="text-sm text-slate-400">
                      No issues in this view.
                    </p>
                  </div>
                ) : (
                  filteredIssues.map((issue) => {
                    const isExpanded = expandedIssueId === issue.id;
                    const isResolved = resolvedIds.includes(issue.id);
                    const isDismissed = dismissedIds.includes(issue.id);
                    const hasFix = !!issue.codeFix;

                    return (
                      <div
                        key={issue.id}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isResolved
                            ? isDark
                              ? 'bg-emerald-950/20 border-emerald-500/30 opacity-75'
                              : 'bg-emerald-50/50 border-emerald-200'
                            : isDismissed
                              ? 'bg-slate-900/30 border-slate-800 opacity-50'
                              : issue.severity === 'critical'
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
                        {/* Issue Header */}
                        <div
                          onClick={() => setExpandedIssueId(isExpanded ? null : issue.id)}
                          className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-500/5 transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5">
                              {isResolved ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : issue.severity === 'critical' ? (
                                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                              ) : issue.severity === 'warning' ? (
                                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                              ) : (
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                              )}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span
                                  className={`font-semibold uppercase tracking-wider ${
                                    isResolved
                                      ? 'text-emerald-400'
                                      : issue.severity === 'critical'
                                        ? 'text-rose-400'
                                        : issue.severity === 'warning'
                                          ? 'text-amber-400'
                                          : 'text-emerald-400'
                                  }`}
                                >
                                  {isResolved ? 'Resolved' : isDismissed ? 'Dismissed' : issue.severity}
                                </span>
                                <span className="text-slate-400">·</span>
                                <span className="text-slate-400 uppercase tracking-wider">
                                  {issue.category}
                                </span>
                                {issue.affectedUrl && (
                                  <>
                                    <span className="text-slate-400">·</span>
                                    <span className="text-[11px] font-mono text-slate-400 truncate max-w-xs">
                                      {issue.affectedUrl}
                                    </span>
                                  </>
                                )}
                              </div>

                              <h3 className="text-base font-bold text-slate-100 dark:text-white">
                                {issue.title}
                              </h3>

                              <p className="text-xs text-slate-300 dark:text-slate-300 max-w-2xl">
                                {issue.description}
                              </p>
                            </div>
                          </div>

                          {/* Quick Actions */}
                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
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
                                <span>Fix Ready</span>
                              </span>
                            )}

                            <span className="text-xs text-slate-400 font-medium">
                              {isExpanded ? 'Hide' : 'Review Fix'}
                            </span>
                          </div>
                        </div>

                        {/* Expanded Issue & Fix Studio */}
                        {isExpanded && (
                          <div className="px-5 pb-5 pt-2 border-t border-slate-200/40 dark:border-slate-800/60 space-y-4">
                            {/* Comparison */}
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

                            {/* Code Fix Studio */}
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
                                        <span>Copy Code</span>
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
                                    💡 <span className="font-semibold text-slate-300">Placement guide:</span> {issue.fixExplanation}
                                  </p>
                                )}
                              </div>
                            )}

                            {/* Resolution & Dismissal Controls */}
                            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-slate-800/60">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAutoFixFocusedIssue(issue);
                                    setIsAutoFixModalOpen(true);
                                  }}
                                  className="px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition-all cursor-pointer"
                                >
                                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>⚡ Open in Auto-Fix Studio</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleResolved(issue.id)}
                                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                                    isResolved
                                      ? 'bg-emerald-600 text-white border-emerald-500'
                                      : 'bg-transparent text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10'
                                  }`}
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>{isResolved ? 'Marked as Resolved' : 'Mark as Resolved'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleDismissed(issue.id)}
                                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                                    isDismissed
                                      ? 'bg-slate-700 text-white border-slate-600'
                                      : 'bg-transparent text-slate-400 border-slate-700 hover:bg-slate-800'
                                  }`}
                                >
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>{isDismissed ? 'Dismissed' : 'Dismiss Issue'}</span>
                                </button>
                              </div>

                              <span className="text-[11px] text-slate-500">
                                Note: Direct file publishing requires verified CMS access.
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 4. CONTEXTUAL LEAD GENERATION SECTION */}
            <div
              className={`p-8 sm:p-10 rounded-3xl border ${
                isDark
                  ? 'bg-gradient-to-r from-[#0D2A4A] via-[#061426] to-[#0D2A4A] border-[#38A8FF]/30 shadow-2xl'
                  : 'bg-gradient-to-r from-blue-50 via-white to-blue-50 border-blue-200'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/40">
                    <ShieldCheck className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Need Help Fixing Your SEO Issues?
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Get expert help from LogicSphere Solutions to improve your website's technical SEO, performance, and search visibility.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onOpenConsultation}
                      className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Get a Free SEO Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenConsultation}
                      className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        isDark
                          ? 'bg-[#061426] border-slate-700 text-slate-200 hover:text-white hover:border-[#38A8FF]'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>Request a Detailed SEO Audit</span>
                    </button>
                  </div>
                </div>

                {/* Inline Lead Capture Form */}
                <div
                  className={`p-6 rounded-2xl border ${
                    isDark ? 'bg-[#061426]/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <h4 className="text-base font-bold text-white mb-3">
                    Connect With an SEO Strategist
                  </h4>

                  {leadSuccess ? (
                    <div className="py-6 text-center space-y-2 text-emerald-400">
                      <CheckCircle2 className="w-10 h-10 mx-auto" />
                      <p className="font-bold text-sm">Thank you! Your request has been received.</p>
                      <p className="text-xs text-slate-400">Our engineering lead will review your audit report and get in touch.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleLeadSubmit} className="space-y-3">
                      <div>
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Your Name *"
                          className={`w-full px-3.5 py-2.5 rounded-xl text-xs outline-none border transition-all ${
                            isDark
                              ? 'bg-[#0D2A4A]/50 border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                              : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                          }`}
                        />
                      </div>

                      <div>
                        <input
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="Business Email *"
                          className={`w-full px-3.5 py-2.5 rounded-xl text-xs outline-none border transition-all ${
                            isDark
                              ? 'bg-[#0D2A4A]/50 border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                              : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                          }`}
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          value={leadWebsite}
                          onChange={(e) => setLeadWebsite(e.target.value)}
                          placeholder="Website URL"
                          className={`w-full px-3.5 py-2.5 rounded-xl text-xs outline-none border transition-all ${
                            isDark
                              ? 'bg-[#0D2A4A]/50 border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                              : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                          }`}
                        />
                      </div>

                      <div>
                        <select
                          value={leadChallenge}
                          onChange={(e) => setLeadChallenge(e.target.value)}
                          className={`w-full px-3.5 py-2.5 rounded-xl text-xs outline-none border transition-all ${
                            isDark
                              ? 'bg-[#0D2A4A]/50 border-slate-700 text-white focus:border-[#38A8FF]'
                              : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                          }`}
                        >
                          <option value="Technical SEO & Core Web Vitals" className="bg-[#061426] text-white">Technical SEO & Core Web Vitals</option>
                          <option value="Duplicate Titles & Indexing" className="bg-[#061426] text-white">Duplicate Titles & Indexing</option>
                          <option value="Schema Markup & Rich Snippets" className="bg-[#061426] text-white">Schema Markup & Rich Snippets</option>
                          <option value="Complete Done-For-You SEO Strategy" className="bg-[#061426] text-white">Complete Done-For-You SEO Strategy</option>
                        </select>
                      </div>

                      <div>
                        <textarea
                          rows={2}
                          value={leadNotes}
                          onChange={(e) => setLeadNotes(e.target.value)}
                          placeholder="Optional message or main SEO question..."
                          className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none border transition-all ${
                            isDark
                              ? 'bg-[#0D2A4A]/50 border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                              : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                          }`}
                        />
                      </div>

                      {leadError && (
                        <p className="text-xs text-rose-400">{leadError}</p>
                      )}

                      <button
                        type="submit"
                        disabled={leadSubmitting}
                        className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer disabled:opacity-60"
                      >
                        {leadSubmitting ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Request Expert Follow-up</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    )}
        {/* --- 1-CLICK AUTO-FIX STUDIO MODAL --- */}
        {auditResult && isAutoFixModalOpen && (
          <AutoFixStudioModal
            isOpen={isAutoFixModalOpen}
            onClose={() => {
              setIsAutoFixModalOpen(false);
              setAutoFixFocusedIssue(null);
            }}
            result={auditResult}
            focusedIssue={autoFixFocusedIssue}
            initialTab={autoFixInitialTab}
            onApplyFix={handleApplyAutoFix}
            isDark={isDark}
          />
        )}

        {/* --- SHARE RESULTS MODAL --- */}
        {auditResult && isShareModalOpen && (
          <ShareResultsModal
            isOpen={isShareModalOpen}
            onClose={() => setIsShareModalOpen(false)}
            result={auditResult}
            liveScore={liveOverallScore}
            isDark={isDark}
          />
        )}
      </div>
    </div>
  );
};
