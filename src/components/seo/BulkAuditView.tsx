import React, { useState, useRef } from 'react';
import {
  Layers,
  Search,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ArrowRight,
  Download,
  ExternalLink,
  Zap,
  Globe,
  FileSpreadsheet,
  BookmarkPlus,
  RefreshCw,
  Sliders,
  Check,
  StopCircle,
  HelpCircle,
  FileText
} from 'lucide-react';
import {
  auditWebsite,
  validateAuditUrl,
  normalizeUrl,
  AuditResult
} from '../../utils/seoAuditEngine';
import {
  BulkAuditItem,
  exportBulkAuditResultsToCsv,
  saveAuditReport
} from '../../services/seoReportsService';

interface BulkAuditViewProps {
  isDark: boolean;
  onSelectAuditResult: (result: AuditResult) => void;
  onOpenAutoFix: (result: AuditResult) => void;
  onOpenConsultation: () => void;
}

const PRESET_SAMPLE_URLS = [
  'https://www.logicspheresolutions.online',
  'https://demo-shop.example.com',
  'https://example.com/blog',
  'https://example.com/about',
  'https://demo-agency.example.org'
];

export const BulkAuditView: React.FC<BulkAuditViewProps> = ({
  isDark,
  onSelectAuditResult,
  onOpenAutoFix,
  onOpenConsultation
}) => {
  const [urlsInput, setUrlsInput] = useState<string>(
    PRESET_SAMPLE_URLS.slice(0, 3).join('\n')
  );
  const [crawlDepth, setCrawlDepth] = useState<number>(1);
  const [items, setItems] = useState<BulkAuditItem[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'critical' | 'warning' | 'good' | 'failed'>('all');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [bulkSaveSuccess, setBulkSaveSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const abortControllerRef = useRef<boolean>(false);

  // Parse input URLs
  const parseEnteredUrls = (raw: string): string[] => {
    return raw
      .split(/[\n,]+/)
      .map((u) => u.trim())
      .filter((u) => u.length > 0);
  };

  const parsedUrls = parseEnteredUrls(urlsInput);

  // Start Bulk Audit
  const handleStartBulkAudit = async () => {
    setValidationError('');
    if (parsedUrls.length === 0) {
      setValidationError('Please enter at least one website URL to audit.');
      return;
    }

    if (parsedUrls.length > 20) {
      setValidationError('Free tier limit: maximum 20 URLs per batch crawl.');
      return;
    }

    abortControllerRef.current = false;
    setIsAuditing(true);

    // Initialize items list
    const initialItems: BulkAuditItem[] = parsedUrls.map((url, idx) => ({
      id: `bulk_${idx}_${Date.now()}`,
      url: normalizeUrl(url),
      status: 'queued',
      currentStep: 'Waiting in queue...'
    }));

    setItems(initialItems);

    // Sequential batch execution
    for (let i = 0; i < initialItems.length; i++) {
      if (abortControllerRef.current) {
        // Aborted
        setItems((prev) =>
          prev.map((it, idx) =>
            idx >= i && it.status === 'queued'
              ? { ...it, status: 'failed', error: 'Batch audit cancelled by user.' }
              : it
          )
        );
        break;
      }

      setCurrentIndex(i);

      // Set active item to analyzing
      setItems((prev) =>
        prev.map((it, idx) =>
          idx === i ? { ...it, status: 'analyzing', currentStep: 'Connecting & scanning...' } : it
        )
      );

      const targetUrl = initialItems[i].url;
      const check = validateAuditUrl(targetUrl);

      if (!check.valid) {
        setItems((prev) =>
          prev.map((it, idx) =>
            idx === i
              ? { ...it, status: 'failed', error: check.error || 'Invalid URL or protocol blocked' }
              : it
          )
        );
        continue;
      }

      try {
        const auditRes = await auditWebsite(targetUrl, crawlDepth, (stepMsg) => {
          setItems((prev) =>
            prev.map((it, idx) =>
              idx === i ? { ...it, currentStep: stepMsg } : it
            )
          );
        });

        // Save report to history automatically
        await saveAuditReport(auditRes, [], []);

        setItems((prev) =>
          prev.map((it, idx) =>
            idx === i
              ? { ...it, status: 'completed', result: auditRes, currentStep: 'Completed' }
              : it
          )
        );
      } catch (err: any) {
        setItems((prev) =>
          prev.map((it, idx) =>
            idx === i
              ? {
                  ...it,
                  status: 'failed',
                  error: err?.message || 'Failed to fetch or crawl website.',
                  currentStep: 'Failed'
                }
              : it
          )
        );
      }
    }

    setIsAuditing(false);
    setCurrentIndex(-1);
  };

  const handleStopBulkAudit = () => {
    abortControllerRef.current = true;
    setIsAuditing(false);
  };

  // Re-run single item
  const handleRerunSingle = async (index: number) => {
    if (isAuditing) return;
    const item = items[index];
    if (!item) return;

    setItems((prev) =>
      prev.map((it, idx) =>
        idx === index ? { ...it, status: 'analyzing', currentStep: 'Re-analyzing...', error: undefined } : it
      )
    );

    try {
      const auditRes = await auditWebsite(item.url, crawlDepth, (step) => {
        setItems((prev) =>
          prev.map((it, idx) =>
            idx === index ? { ...it, currentStep: step } : it
          )
        );
      });

      setItems((prev) =>
        prev.map((it, idx) =>
          idx === index
            ? { ...it, status: 'completed', result: auditRes, currentStep: 'Completed' }
            : it
        )
      );
    } catch (err: any) {
      setItems((prev) =>
        prev.map((it, idx) =>
          idx === index
            ? { ...it, status: 'failed', error: err?.message || 'Re-audit failed' }
            : it
        )
      );
    }
  };

  // Export Bulk CSV
  const handleDownloadBulkCsv = () => {
    if (items.length === 0) return;
    exportBulkAuditResultsToCsv(items);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  // Save all completed to history
  const handleSaveAllToHistory = async () => {
    const completed = items.filter((i) => i.status === 'completed' && i.result);
    if (completed.length === 0) return;

    for (const item of completed) {
      if (item.result) {
        await saveAuditReport(item.result, [], []);
      }
    }

    setBulkSaveSuccess(true);
    setTimeout(() => setBulkSaveSuccess(false), 2500);
  };

  // Aggregated KPIs
  const completedItems = items.filter((i) => i.status === 'completed' && i.result);
  const failedItems = items.filter((i) => i.status === 'failed');
  const avgScore =
    completedItems.length > 0
      ? Math.round(
          completedItems.reduce((acc, curr) => acc + (curr.result?.overallScore || 0), 0) /
            completedItems.length
        )
      : 0;

  const totalCriticalIssues = completedItems.reduce(
    (acc, curr) =>
      acc + (curr.result?.issues.filter((iss) => iss.severity === 'critical').length || 0),
    0
  );

  const totalWarnings = completedItems.reduce(
    (acc, curr) =>
      acc + (curr.result?.issues.filter((iss) => iss.severity === 'warning').length || 0),
    0
  );

  const totalPassed = completedItems.reduce(
    (acc, curr) =>
      acc + (curr.result?.issues.filter((iss) => iss.severity === 'passed').length || 0),
    0
  );

  // Filtered rows
  const filteredItems = items.filter((item) => {
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      const matchUrl = item.url.toLowerCase().includes(q);
      const matchTitle = item.result?.metrics?.title?.toLowerCase().includes(q);
      if (!matchUrl && !matchTitle) return false;
    }

    if (statusFilter === 'all') return true;
    if (statusFilter === 'failed') return item.status === 'failed';
    if (!item.result) return false;

    const score = item.result.overallScore;
    if (statusFilter === 'good') return score >= 85;
    if (statusFilter === 'warning') return score >= 65 && score < 85;
    if (statusFilter === 'critical') return score < 65;

    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. INPUT CARD */}
      <div
        className={`p-6 sm:p-8 rounded-2xl border ${
          isDark
            ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#38A8FF]" />
                <span>Bulk URL Website Auditor</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Input multiple URLs to audit simultaneously. Compare SEO health scores, discover site-wide deficits, and export aggregated reports.
              </p>
            </div>

            {/* Presets and Clear */}
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setUrlsInput(PRESET_SAMPLE_URLS.join('\n'))}
                className={`px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]'
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Load Sample URLs
              </button>

              <button
                type="button"
                onClick={() => setUrlsInput('')}
                className="px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea
              rows={5}
              value={urlsInput}
              disabled={isAuditing}
              onChange={(e) => {
                setUrlsInput(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder={`https://example.com\nhttps://example.com/about\nhttps://example.com/services\nhttps://example.com/blog`}
              className={`w-full p-4 rounded-xl font-mono text-xs leading-relaxed transition-all outline-none border ${
                validationError
                  ? 'border-rose-500 bg-rose-500/10 text-white'
                  : isDark
                    ? 'bg-[#061426] border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF] focus:ring-2 focus:ring-[#38A8FF]/20'
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white'
              }`}
            />
          </div>

          {validationError && (
            <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/25 px-3.5 py-2 rounded-lg">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">
                {parsedUrls.length} URL{parsedUrls.length === 1 ? '' : 's'} detected
              </span>
              <span>·</span>
              <div className="flex items-center gap-2">
                <span>Crawl Depth:</span>
                <select
                  value={crawlDepth}
                  disabled={isAuditing}
                  onChange={(e) => setCrawlDepth(Number(e.target.value))}
                  className={`px-2 py-1 rounded-lg border text-xs outline-none cursor-pointer ${
                    isDark
                      ? 'bg-[#061426] border-slate-700 text-white'
                      : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value={1}>1 Page / Fast Scan (Recommended)</option>
                  <option value={3}>3 Pages / Standard Crawl</option>
                  <option value={5}>5 Pages / Deep Audit</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {isAuditing ? (
                <button
                  type="button"
                  onClick={handleStopBulkAudit}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-all flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <StopCircle className="w-4 h-4" />
                  <span>Stop Batch Crawl</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartBulkAudit}
                  disabled={parsedUrls.length === 0}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0066CC] to-[#38A8FF] hover:opacity-95 transition-all flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Bulk Audit ({parsedUrls.length} URLs)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME PROGRESS BAR (WHEN AUDITING) */}
      {isAuditing && (
        <div
          className={`p-5 rounded-2xl border ${
            isDark ? 'bg-[#0D2A4A]/50 border-[#38A8FF]/40' : 'bg-blue-50/70 border-blue-200'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#38A8FF]" />
                <span>
                  Auditing URL {currentIndex + 1} of {items.length}:{' '}
                  <span className="text-[#38A8FF] font-mono">
                    {items[currentIndex]?.url || 'Starting...'}
                  </span>
                </span>
              </span>
              <span className="font-mono text-slate-400">
                {Math.round(((currentIndex + 1) / items.length) * 100)}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-700/30 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0066CC] via-[#38A8FF] to-emerald-400 transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIndex + 1) / items.length) * 100)}%`
                }}
              />
            </div>

            <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Step: {items[currentIndex]?.currentStep || 'Initializing...'}</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. AGGREGATED KPIS (WHEN ITEMS EXIST) */}
      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Card 1: Completed / Total */}
          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="text-xs text-slate-400">Processed URLs</div>
            <div className="text-2xl font-extrabold font-mono mt-1">
              {completedItems.length}
              <span className="text-xs text-slate-400 font-normal"> / {items.length}</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              {failedItems.length > 0 ? `${failedItems.length} failed` : 'All crawled successfully'}
            </div>
          </div>

          {/* Card 2: Average Score */}
          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="text-xs text-slate-400">Average SEO Score</div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-extrabold font-mono text-[#38A8FF]">
                {avgScore || 0}
              </span>
              <span className="text-xs text-slate-400">/ 100</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Grade: {avgScore >= 90 ? 'A+' : avgScore >= 80 ? 'A' : avgScore >= 70 ? 'B' : 'C'}
            </div>
          </div>

          {/* Card 3: Critical Deficits */}
          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="text-xs text-slate-400">Critical Deficits</div>
            <div className="text-2xl font-extrabold font-mono text-rose-400 mt-1">
              {totalCriticalIssues}
            </div>
            <div className="text-[10px] text-rose-400/80 mt-1">Immediate action needed</div>
          </div>

          {/* Card 4: Warnings */}
          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="text-xs text-slate-400">Warnings Detected</div>
            <div className="text-2xl font-extrabold font-mono text-amber-400 mt-1">
              {totalWarnings}
            </div>
            <div className="text-[10px] text-amber-400/80 mt-1">Optimization targets</div>
          </div>

          {/* Card 5: Passed Checks */}
          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="text-xs text-slate-400">Passed Checks</div>
            <div className="text-2xl font-extrabold font-mono text-emerald-400 mt-1">
              {totalPassed}
            </div>
            <div className="text-[10px] text-emerald-400/80 mt-1">Verified compliant</div>
          </div>
        </div>
      )}

      {/* 4. AGGREGATED RESULTS TABLE */}
      {items.length > 0 && (
        <div
          className={`rounded-2xl border overflow-hidden ${
            isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {/* Table Header Bar & Actions */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Filter pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  statusFilter === 'all'
                    ? isDark
                      ? 'bg-[#38A8FF] text-white'
                      : 'bg-[#0066CC] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All URLs ({items.length})
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('critical')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  statusFilter === 'critical'
                    ? 'bg-rose-600 text-white'
                    : 'text-rose-400 hover:text-rose-300'
                }`}
              >
                Critical (&lt;65)
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('warning')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  statusFilter === 'warning'
                    ? 'bg-amber-600 text-white'
                    : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                Needs Work (65-84)
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('good')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  statusFilter === 'good'
                    ? 'bg-emerald-600 text-white'
                    : 'text-emerald-400 hover:text-emerald-300'
                }`}
              >
                Healthy (85+)
              </button>

              {failedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setStatusFilter('failed')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    statusFilter === 'failed'
                      ? 'bg-rose-700 text-white'
                      : 'text-rose-400 hover:text-rose-300'
                  }`}
                >
                  Failed ({failedItems.length})
                </button>
              )}
            </div>

            {/* Search & Export Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter table..."
                  className={`pl-8 pr-3 py-1.5 rounded-lg text-xs outline-none border transition-all ${
                    isDark
                      ? 'bg-[#061426] border-slate-700 text-white placeholder-slate-500 focus:border-[#38A8FF]'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600'
                  }`}
                />
              </div>

              {/* Download CSV button */}
              <button
                type="button"
                onClick={handleDownloadBulkCsv}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  downloadSuccess
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                    : isDark
                      ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                }`}
                title="Download aggregated bulk audit results as a CSV spreadsheet"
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

              {/* Save All to History */}
              <button
                type="button"
                onClick={handleSaveAllToHistory}
                disabled={completedItems.length === 0}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  bulkSaveSuccess
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                    : isDark
                      ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>{bulkSaveSuccess ? 'Saved All!' : 'Save All'}</span>
              </button>
            </div>
          </div>

          {/* Table Element */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr
                  className={`border-b text-slate-400 uppercase tracking-wider text-[10px] font-semibold ${
                    isDark ? 'border-slate-800 bg-[#061426]/50' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <th className="py-3 px-4">Status & Health</th>
                  <th className="py-3 px-4">Website URL</th>
                  <th className="py-3 px-4">Issues Breakdown</th>
                  <th className="py-3 px-4">Speed / TTFB</th>
                  <th className="py-3 px-4">Key Findings</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredItems.map((item, idx) => {
                  const res = item.result;
                  const isDone = item.status === 'completed' && res;
                  const isFailed = item.status === 'failed';
                  const isAnalyzing = item.status === 'analyzing';
                  const isQueued = item.status === 'queued';

                  const score = res?.overallScore || 0;
                  const criticalCount =
                    res?.issues.filter((i) => i.severity === 'critical').length || 0;
                  const warningCount =
                    res?.issues.filter((i) => i.severity === 'warning').length || 0;
                  const passedCount =
                    res?.issues.filter((i) => i.severity === 'passed').length || 0;

                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        isDark ? 'hover:bg-[#0D2A4A]/60' : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* 1. Status & Health */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isDone ? (
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                score >= 85
                                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                                  : score >= 65
                                    ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'
                                    : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]'
                              }`}
                            />
                            <div className="flex items-center gap-1.5 font-mono">
                              <span
                                className={`font-bold px-2 py-0.5 rounded text-[11px] border ${
                                  score >= 85
                                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                    : score >= 65
                                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                                      : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                                }`}
                              >
                                {score}/100
                              </span>
                              <span className="text-[10px] text-slate-400 font-sans">
                                Grade {res.grade}
                              </span>
                            </div>
                          </div>
                        ) : isAnalyzing ? (
                          <div className="flex items-center gap-2 text-[#38A8FF]">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span className="text-[11px] font-medium">Scanning...</span>
                          </div>
                        ) : isFailed ? (
                          <div className="flex items-center gap-1.5 text-rose-400 font-medium">
                            <XCircle className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-[11px]">Failed</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-slate-400">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-[11px]">Queued</span>
                          </div>
                        )}
                      </td>

                      {/* 2. Website URL & Title */}
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="space-y-0.5 truncate">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium hover:text-[#38A8FF] flex items-center gap-1 truncate text-slate-200"
                            title={item.url}
                          >
                            <span>{item.url}</span>
                            <ExternalLink className="w-3 h-3 text-slate-500 shrink-0" />
                          </a>
                          {res?.metrics?.title && (
                            <div className="text-[10px] text-slate-400 truncate">
                              {res.metrics.title}
                            </div>
                          )}
                          {isFailed && (
                            <div className="text-[10px] text-rose-400 truncate">
                              {item.error || 'Network error'}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* 3. Issues Breakdown */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isDone ? (
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span
                              className="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-400 font-semibold"
                              title={`${criticalCount} Critical issues`}
                            >
                              {criticalCount} Critical
                            </span>
                            <span
                              className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 font-semibold"
                              title={`${warningCount} Warnings`}
                            >
                              {warningCount} Warnings
                            </span>
                            <span
                              className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold"
                              title={`${passedCount} Passed checks`}
                            >
                              {passedCount} Passed
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      {/* 4. Speed / TTFB */}
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-slate-300">
                        {isDone ? (
                          <span>{res.loadTimeMs}ms</span>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      {/* 5. Key Findings */}
                      <td className="py-3.5 px-4 max-w-xs text-[11px] text-slate-300">
                        {isDone ? (
                          <div className="truncate">
                            {criticalCount > 0 ? (
                              <span className="text-rose-300">
                                {res.issues.find((i) => i.severity === 'critical')?.title ||
                                  'Critical defects'}
                              </span>
                            ) : warningCount > 0 ? (
                              <span className="text-amber-300">
                                {res.issues.find((i) => i.severity === 'warning')?.title ||
                                  'Minor warnings'}
                              </span>
                            ) : (
                              <span className="text-emerald-400 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>All 25+ signals optimized</span>
                              </span>
                            )}
                          </div>
                        ) : isAnalyzing ? (
                          <span className="text-xs text-[#38A8FF] font-mono">
                            {item.currentStep}
                          </span>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      {/* 6. Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {isDone && (
                            <>
                              <button
                                type="button"
                                onClick={() => onSelectAuditResult(res)}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#38A8FF] bg-[#38A8FF]/10 hover:bg-[#38A8FF]/20 border border-[#38A8FF]/30 transition-colors cursor-pointer"
                                title="Inspect detailed interactive audit and code fixes"
                              >
                                View Audit
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenAutoFix(res)}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                                title="Open 1-Click Auto-Fix Studio for this URL"
                              >
                                <Zap className="w-3 h-3 fill-current" />
                                <span>Auto-Fix</span>
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => handleRerunSingle(idx)}
                            disabled={isAuditing}
                            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-30 cursor-pointer"
                            title="Re-run audit for this URL"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
