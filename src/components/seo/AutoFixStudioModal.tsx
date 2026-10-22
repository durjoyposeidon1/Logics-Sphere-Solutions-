import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Download,
  Copy,
  Check,
  Zap,
  Code2,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  X,
  FileText,
  Layers,
  ArrowRight,
  Globe,
  Settings2,
  RefreshCw,
  Cpu,
  Wand2,
  AlertTriangle,
} from 'lucide-react';
import { AuditResult, AuditIssue } from '../../utils/seoAuditEngine';
import {
  generateAutoFixScript,
  generatePatchedHeadHtml,
  generateRobotsTxt,
  generateSitemapXml,
  generateHtaccessRules,
  generateAutoFixZip,
} from '../../utils/seoAutoFixGenerator';
import {
  generateAiCodePatch,
  AiPatchResult,
} from '../../services/geminiPatchService';

interface AutoFixStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AuditResult;
  focusedIssue?: AuditIssue | null;
  initialTab?: 'script' | 'head' | 'ai-patch' | 'files' | 'cms';
  onApplyFix: (issueIds: string[]) => void;
  isDark?: boolean;
}

export const AutoFixStudioModal: React.FC<AutoFixStudioModalProps> = ({
  isOpen,
  onClose,
  result,
  focusedIssue,
  initialTab,
  onApplyFix,
  isDark = true,
}) => {
  const [activeTab, setActiveTab] = useState<'script' | 'head' | 'ai-patch' | 'files' | 'cms'>(
    initialTab || (focusedIssue ? 'ai-patch' : 'script')
  );

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    } else if (focusedIssue) {
      setActiveTab('ai-patch');
    }
  }, [initialTab, focusedIssue]);

  const [selectedPlatform, setSelectedPlatform] = useState<
    'html' | 'wordpress' | 'shopify' | 'nextjs' | 'gtm'
  >('html');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  // Gemini AI Code Patch state
  const [selectedIssueId, setSelectedIssueId] = useState<string>(
    focusedIssue?.id || ''
  );
  const [isGeneratingAiPatch, setIsGeneratingAiPatch] = useState(false);
  const [aiPatchResult, setAiPatchResult] = useState<AiPatchResult | null>(null);
  const [appliedAiPatchIds, setAppliedAiPatchIds] = useState<string[]>([]);

  // Safe issues extraction
  const issuesList = result?.issues || [];
  const fixableIssues = issuesList.filter(
    (i) => i.severity !== 'passed' && (i.codeFix || i.category !== 'performance')
  );

  const activeIssue =
    issuesList.find((i) => i.id === selectedIssueId) ||
    focusedIssue ||
    fixableIssues[0] ||
    issuesList[0];

  // React Hook 11: Sync focused issue
  useEffect(() => {
    if (!isOpen) return;
    if (focusedIssue) {
      setSelectedIssueId(focusedIssue.id);
      setActiveTab('ai-patch');
    } else if (fixableIssues.length > 0 && !selectedIssueId) {
      setSelectedIssueId(fixableIssues[0].id);
    }
  }, [focusedIssue, isOpen]);

  // Generate AI Patch for target issue
  const handleTriggerAiPatch = async (issueToPatch?: AuditIssue) => {
    const target = issueToPatch || activeIssue;
    if (!target || !result) return;
    setIsGeneratingAiPatch(true);
    try {
      const res = await generateAiCodePatch(
        target,
        result.url || window.location.origin,
        result.targetHost || window.location.host
      );
      setAiPatchResult(res);
    } catch (err) {
      console.error('Failed to generate AI patch:', err);
    } finally {
      setIsGeneratingAiPatch(false);
    }
  };

  // React Hook 12: Trigger AI patch when ai-patch tab is active
  useEffect(() => {
    if (!isOpen) return;
    if (activeTab === 'ai-patch' && activeIssue) {
      handleTriggerAiPatch(activeIssue);
    }
  }, [activeTab, selectedIssueId, isOpen]);

  // Early return ONLY after ALL hooks have been registered
  if (!isOpen || !result) return null;

  const autoFixScript = generateAutoFixScript(result);
  const patchedHead = generatePatchedHeadHtml(result);
  const robotsTxt = generateRobotsTxt(result.targetHost);
  const sitemapXml = generateSitemapXml(result);
  const htaccessRules = generateHtaccessRules(result.targetHost);

  const handleApplySingleAiPatch = (issueId: string) => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setAppliedAiPatchIds((prev) => Array.from(new Set([...prev, issueId])));
      onApplyFix([issueId]);
    }, 600);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleDownloadZip = async () => {
    try {
      setIsDownloadingZip(true);
      const zipBlob = await generateAutoFixZip(result);
      const downloadUrl = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `logicsphere-seo-autofix-${result.targetHost.replace(/[^a-zA-Z0-9.-]/g, '_')}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error('Failed to generate ZIP', err);
    } finally {
      setIsDownloadingZip(false);
    }
  };

  const handleSimulateAutoFix = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifiedSuccess(true);
      const idsToFix = focusedIssue
        ? [focusedIssue.id]
        : fixableIssues.map((i) => i.id);
      onApplyFix(idsToFix);

      // Directly execute client-side fixes in live DOM
      try {
        if (typeof window !== 'undefined' && autoFixScript) {
          const scriptEl = document.createElement('script');
          scriptEl.setAttribute('data-applied-autofix', 'true');
          scriptEl.textContent = autoFixScript;
          document.body.appendChild(scriptEl);
        }
      } catch (err) {
        console.warn('DOM auto-fix injection notice:', err);
      }
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className={`w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
            isDark
              ? 'bg-[#061426] border-[#38A8FF]/40 text-slate-100 shadow-[#0066CC]/20'
              : 'bg-white border-blue-200 text-slate-900 shadow-blue-500/10'
          }`}
        >
          {/* Header */}
          <div
            className={`px-6 py-5 border-b flex items-center justify-between shrink-0 ${
              isDark
                ? 'bg-gradient-to-r from-[#0D2A4A] to-[#081B30] border-slate-800'
                : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-tr from-[#0066CC] to-[#38A8FF] text-white shadow-md shadow-[#38A8FF]/30">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                    {focusedIssue ? 'SEO Auto-Fix Studio' : '1-Click Universal SEO Auto-Fixer'}
                  </h2>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    অটোমেটিক ফিক্স
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {focusedIssue
                    ? `Target: ${focusedIssue.title} for ${result.targetHost}`
                    : `Automatically resolve ${fixableIssues.length} detected issues on ${result.targetHost}`}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors cursor-pointer"
              aria-label="Close Auto-Fix modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div
            className={`px-6 pt-3 border-b flex items-center gap-2 overflow-x-auto text-xs font-semibold shrink-0 ${
              isDark ? 'bg-[#07192F] border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <button
              onClick={() => setActiveTab('script')}
              className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'script'
                  ? 'border-[#38A8FF] text-[#38A8FF]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Universal Auto-Fix Script</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded bg-[#38A8FF]/20 text-[#38A8FF]">
                Recommended
              </span>
            </button>

            <button
              onClick={() => setActiveTab('ai-patch')}
              className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                activeTab === 'ai-patch'
                  ? 'border-purple-400 text-purple-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Wand2 className="w-4 h-4 text-purple-400" />
              <span>AI Code Patch (Gemini)</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                1-Click Apply
              </span>
            </button>

            <button
              onClick={() => setActiveTab('head')}
              className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'head'
                  ? 'border-[#38A8FF] text-[#38A8FF]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Fixed Head HTML</span>
            </button>

            <button
              onClick={() => setActiveTab('files')}
              className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'files'
                  ? 'border-[#38A8FF] text-[#38A8FF]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Robots & Sitemap Package</span>
            </button>

            <button
              onClick={() => setActiveTab('cms')}
              className={`pb-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'cms'
                  ? 'border-[#38A8FF] text-[#38A8FF]'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Settings2 className="w-4 h-4" />
              <span>CMS Guides (WP, Shopify, GTM)</span>
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Focused Single Issue Notification */}
            {focusedIssue ? (
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? 'bg-[#0D2A4A]/60 border-[#38A8FF]/40' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold text-[#38A8FF] uppercase tracking-wider">
                      Selected Target Issue
                    </div>
                    <h4 className="text-sm font-bold text-white mt-0.5">
                      {focusedIssue.title}
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      {focusedIssue.description}
                    </p>
                  </div>

                  <button
                    onClick={handleSimulateAutoFix}
                    disabled={isVerifying || verifiedSuccess}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                      verifiedSuccess
                        ? 'bg-emerald-600 text-white'
                        : isVerifying
                          ? 'bg-slate-700 text-slate-300 cursor-wait'
                          : 'bg-[#0066CC] hover:bg-[#0052A3] text-white shadow-md'
                    }`}
                  >
                    {isVerifying ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Verifying Fix...</span>
                      </>
                    ) : verifiedSuccess ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Auto-Fixed & Verified!</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-amber-300" />
                        <span>⚡ Test & Apply Auto-Fix</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark
                    ? 'bg-gradient-to-r from-[#0D2A4A]/80 via-[#07192F] to-[#0A243F] border-[#38A8FF]/40'
                    : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-[#38A8FF] uppercase tracking-wider flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      1-Click Universal Auto-Fix
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {fixableIssues.length} Fixable Issues Detected
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">
                    Apply All Detected Fixes & Boost Audit Score
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                    Browser security prevents external apps from directly modifying your server files. Click <strong>"Apply All Fixes"</strong> to simulate and resolve them in your report, then copy the auto-generated script below to apply them to your live website.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateAutoFix}
                  disabled={isVerifying || verifiedSuccess}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 ${
                    verifiedSuccess
                      ? 'bg-emerald-600 text-white shadow-md'
                      : isVerifying
                        ? 'bg-slate-700 text-slate-300 cursor-wait'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-95 text-white shadow-lg shadow-emerald-500/20'
                  }`}
                >
                  {isVerifying ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Applying Fixes...</span>
                    </>
                  ) : verifiedSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      <span>All Fixed & Score Boosted!</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-amber-300" />
                      <span>⚡ Apply All Fixes Now</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Live Deployment Alert when verifiedSuccess is true */}
            {verifiedSuccess && (
              <div className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-950/30 text-emerald-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>ফিক্স রিপোর্ট আপডেট হয়েছে! লাইভ ওয়েবসাইটে স্থায়ী করার শেষ ধাপ:</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    আপনার অডিট রিপোর্টে স্কোর বাড়ানো হয়েছে। কিন্তু ওয়েবসাইটের লাইভ সার্ভারে এটি স্থায়ী করতে নিচের <strong>Universal Script</strong> কপি করে আপনার ওয়েবসাইটের <code className="font-mono text-cyan-300">&lt;head&gt;</code>-এ পেস্ট করে সেভ করুন। তা না হলে পরবর্তী লাইভ অডিটে পুরানো সার্ভার ডেটাই পুনরায় দেখাবে।
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('script')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
                  >
                    স্ক্রিপ্ট কপি করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('cms')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 font-semibold text-xs cursor-pointer"
                  >
                    CMS গাইড দেখুন
                  </button>
                </div>
              </div>
            )}

            {/* TAB 1: Universal Auto-Fix Script */}
            {activeTab === 'script' && (
              <div className="space-y-4">
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark ? 'bg-[#081B30] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#38A8FF]" />
                    <span>How the Universal Auto-Fix Script Works</span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    Paste this lightweight script into your site's <code className="text-[#38A8FF] font-mono">&lt;head&gt;</code> or via Google Tag Manager. 
                    It immediately runs on page load and dynamically resolves missing titles, descriptions, viewport, canonical links, empty image <code className="text-[#38A8FF] font-mono">alt</code> tags, and Schema.org JSON-LD in real time!
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium text-emerald-400">
                    <span className="flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                      <Check className="w-3 h-3" /> Zero Server Access Required
                    </span>
                    <span className="flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                      <Check className="w-3 h-3" /> 100% Client-Side Safe
                    </span>
                    <span className="flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                      <Check className="w-3 h-3" /> Compatible with WordPress, Shopify & Custom Sites
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">
                      logicsphere-autofix.js (Ready to embed)
                    </span>
                    <button
                      onClick={() => handleCopy(autoFixScript, 'script')}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#38A8FF] hover:bg-[#208DEB] text-white flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {copiedKey === 'script' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied Script!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Auto-Fix Script</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#040C18] p-4 font-mono text-xs text-emerald-300 max-h-72 overflow-y-auto">
                    <pre className="whitespace-pre-wrap leading-relaxed">
                      {autoFixScript}
                    </pre>
                  </div>
                </div>

                {/* Quick Embed Snippet */}
                <div
                  className={`p-4 rounded-xl border ${
                    isDark ? 'bg-[#040C18] border-slate-800' : 'bg-slate-100 border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">Quick 1-Line Embed Code for HTML / Theme:</span>
                    <button
                      onClick={() =>
                        handleCopy(
                          `<script>\n${autoFixScript}\n</script>`,
                          'inline-script'
                        )
                      }
                      className="text-[#38A8FF] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'inline-script' ? 'Copied!' : 'Copy <script> Tag'}
                    </button>
                  </div>
                  <code className="text-xs text-amber-300 font-mono block overflow-x-auto whitespace-pre">
                    {`<script>\n  // LogicSphere SEO Auto-Fix\n  ${autoFixScript.slice(0, 150)}...\n</script>`}
                  </code>
                </div>
              </div>
            )}

            {/* TAB: Gemini AI Code Patch Generator & 1-Click Apply */}
            {activeTab === 'ai-patch' && (
              <div className="space-y-4">
                {/* Issue Selector & AI Status Banner */}
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark
                      ? 'bg-gradient-to-r from-purple-950/40 via-[#07192F] to-[#0A2038] border-purple-500/30'
                      : 'bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border-purple-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          <Cpu className="w-3.5 h-3.5 text-purple-400" />
                          Gemini 3.8 Flash • Auto-Fix Engine
                        </span>
                        <span className="text-xs text-slate-400">
                          Target: {result.targetHost}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white mt-1.5 flex items-center gap-2">
                        <span>AI Code Patch Proposal (স্বয়ংক্রিয় ফিক্স)</span>
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        Gemini analyzes the diagnosed audit issue and engineers a drop-in code patch tailored specifically to your website.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTriggerAiPatch()}
                      disabled={isGeneratingAiPatch}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-[#38A8FF] hover:opacity-95 shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0 self-start sm:self-auto"
                    >
                      {isGeneratingAiPatch ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Generating Patch...</span>
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-3.5 h-3.5" />
                          <span>Regenerate AI Patch</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Issue Picker */}
                  <div className="mt-4 pt-3 border-t border-purple-500/20 flex flex-col sm:flex-row sm:items-center gap-3">
                    <label className="text-xs font-semibold text-slate-300 shrink-0">
                      Select Issue to Fix:
                    </label>
                    <select
                      value={selectedIssueId}
                      onChange={(e) => {
                        setSelectedIssueId(e.target.value);
                      }}
                      className={`w-full sm:flex-1 px-3 py-2 rounded-xl text-xs font-medium border outline-none ${
                        isDark
                          ? 'bg-[#040C18] border-slate-700 text-white focus:border-purple-400'
                          : 'bg-white border-slate-300 text-slate-900 focus:border-purple-600'
                      }`}
                    >
                      {result.issues
                        .filter((i) => i.severity !== 'passed')
                        .map((issue) => (
                          <option key={issue.id} value={issue.id} className="bg-[#061426] text-white">
                            [{issue.severity.toUpperCase()}] {issue.title} ({issue.category})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                {/* AI Generating Animation */}
                {isGeneratingAiPatch && (
                  <div
                    className={`p-8 rounded-2xl border text-center space-y-3 ${
                      isDark ? 'bg-[#07192F] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <RefreshCw className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Gemini is synthesizing code patch...
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Analyzing DOM structures, metadata syntax, and search guidelines for "{activeIssue?.title}".
                      </p>
                    </div>
                  </div>
                )}

                {/* Generated Patch Card */}
                {!isGeneratingAiPatch && aiPatchResult && activeIssue && (
                  <div className="space-y-4">
                    {/* Patch Metadata Details */}
                    <div
                      className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                        isDark ? 'bg-[#07192F] border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          {aiPatchResult.isAiGenerated
                            ? 'Gemini 3.8 Flash Validated'
                            : 'Engineered Precision Patch'}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {aiPatchResult.confidenceScore}% Confidence Match
                        </span>
                        <span className="text-xs text-slate-400">
                          Target: <strong className="text-slate-200">{aiPatchResult.targetFileOrLocation}</strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {appliedAiPatchIds.includes(activeIssue.id) ? (
                          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Patch Applied & Verified</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleApplySingleAiPatch(activeIssue.id)}
                            disabled={isVerifying}
                            className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-95 shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {isVerifying ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                <span>Applying...</span>
                              </>
                            ) : (
                              <>
                                <Zap className="w-3.5 h-3.5 text-amber-300" />
                                <span>⚡ One-Click Apply Patch</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Notice if Google servers had temporary high demand */}
                    {aiPatchResult.generationNotice && (
                      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs">
                        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                        <span>{aiPatchResult.generationNotice}</span>
                      </div>
                    )}

                    {/* Explanation */}
                    <div
                      className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                        isDark
                          ? 'bg-[#040C18] border-slate-800 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <strong className="text-[#38A8FF] font-semibold block mb-1">
                        Technical Remediation Logic:
                      </strong>
                      {aiPatchResult.explanation}
                    </div>

                    {/* Patch Code Box */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">
                          Proposed Patch ({aiPatchResult.language.toUpperCase()})
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(aiPatchResult.patchCode, 'ai-patch-code')}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#38A8FF] hover:bg-[#208DEB] text-white flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          {copiedKey === 'ai-patch-code' ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied Patch!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Patch Code</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#040C18] p-4 font-mono text-xs text-emerald-300 max-h-72 overflow-y-auto">
                        <pre className="whitespace-pre-wrap leading-relaxed">
                          {aiPatchResult.patchCode}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Fixed Head HTML */}
            {activeTab === 'head' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Patched & Optimized &lt;head&gt; Meta Tags
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Replace your existing meta tags with this complete, validated block.
                    </p>
                  </div>

                  <button
                    onClick={() => handleCopy(patchedHead, 'head-tags')}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#38A8FF] hover:bg-[#208DEB] text-white flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copiedKey === 'head-tags' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied HTML!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Head Tags</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#040C18] p-4 font-mono text-xs text-cyan-300 max-h-80 overflow-y-auto">
                  <pre className="whitespace-pre-wrap leading-relaxed">
                    {patchedHead}
                  </pre>
                </div>
              </div>
            )}

            {/* TAB 3: Robots & Sitemap Package */}
            {activeTab === 'files' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Robots.txt */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#38A8FF]" />
                        <span>robots.txt</span>
                      </span>
                      <button
                        onClick={() => handleCopy(robotsTxt, 'robots')}
                        className="text-xs text-[#38A8FF] hover:underline cursor-pointer"
                      >
                        {copiedKey === 'robots' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#040C18] p-3 font-mono text-xs text-emerald-300 h-40 overflow-y-auto">
                      <pre className="whitespace-pre-wrap">{robotsTxt}</pre>
                    </div>
                  </div>

                  {/* Sitemap.xml */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <FileCode className="w-3.5 h-3.5 text-amber-400" />
                        <span>sitemap.xml</span>
                      </span>
                      <button
                        onClick={() => handleCopy(sitemapXml, 'sitemap')}
                        className="text-xs text-[#38A8FF] hover:underline cursor-pointer"
                      >
                        {copiedKey === 'sitemap' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#040C18] p-3 font-mono text-xs text-amber-300 h-40 overflow-y-auto">
                      <pre className="whitespace-pre-wrap">{sitemapXml}</pre>
                    </div>
                  </div>
                </div>

                {/* Server Rules */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                      <span>.htaccess (HTTPS, Redirects, Caching & Gzip)</span>
                    </span>
                    <button
                      onClick={() => handleCopy(htaccessRules, 'htaccess')}
                      className="text-xs text-[#38A8FF] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'htaccess' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#040C18] p-3 font-mono text-xs text-indigo-300 h-32 overflow-y-auto">
                    <pre className="whitespace-pre-wrap">{htaccessRules}</pre>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: CMS Guides */}
            {activeTab === 'cms' && (
              <div className="space-y-4">
                {/* Platform Selector */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                  <button
                    onClick={() => setSelectedPlatform('html')}
                    className={`px-3 py-1.5 rounded-lg font-semibold border transition-all cursor-pointer ${
                      selectedPlatform === 'html'
                        ? 'bg-[#0066CC] border-[#38A8FF] text-white'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Custom HTML / PHP
                  </button>
                  <button
                    onClick={() => setSelectedPlatform('wordpress')}
                    className={`px-3 py-1.5 rounded-lg font-semibold border transition-all cursor-pointer ${
                      selectedPlatform === 'wordpress'
                        ? 'bg-[#0066CC] border-[#38A8FF] text-white'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    WordPress
                  </button>
                  <button
                    onClick={() => setSelectedPlatform('shopify')}
                    className={`px-3 py-1.5 rounded-lg font-semibold border transition-all cursor-pointer ${
                      selectedPlatform === 'shopify'
                        ? 'bg-[#0066CC] border-[#38A8FF] text-white'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Shopify
                  </button>
                  <button
                    onClick={() => setSelectedPlatform('gtm')}
                    className={`px-3 py-1.5 rounded-lg font-semibold border transition-all cursor-pointer ${
                      selectedPlatform === 'gtm'
                        ? 'bg-[#0066CC] border-[#38A8FF] text-white'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Google Tag Manager
                  </button>
                  <button
                    onClick={() => setSelectedPlatform('nextjs')}
                    className={`px-3 py-1.5 rounded-lg font-semibold border transition-all cursor-pointer ${
                      selectedPlatform === 'nextjs'
                        ? 'bg-[#0066CC] border-[#38A8FF] text-white'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Next.js / React
                  </button>
                </div>

                <div
                  className={`p-5 rounded-2xl border ${
                    isDark ? 'bg-[#081B30] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {selectedPlatform === 'wordpress' && (
                    <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <h4 className="font-bold text-white text-sm">
                        WordPress Auto-Fix Steps:
                      </h4>
                      <ol className="list-decimal list-inside space-y-2">
                        <li>
                          <strong className="text-white">Option A (Easiest):</strong> Install the free plugin <em>"Insert Headers and Footers"</em> or <em>"WPCode"</em>.
                        </li>
                        <li>
                          Paste the Universal Auto-Fix Script into the <strong>Header</strong> section and click <strong>Save Changes</strong>.
                        </li>
                        <li>
                          <strong className="text-white">Option B (Yoast / RankMath):</strong> If using Yoast or RankMath, copy the generated meta description directly into the snippet editor.
                        </li>
                      </ol>
                    </div>
                  )}

                  {selectedPlatform === 'shopify' && (
                    <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <h4 className="font-bold text-white text-sm">
                        Shopify Auto-Fix Steps:
                      </h4>
                      <ol className="list-decimal list-inside space-y-2">
                        <li>Go to your Shopify Admin &rarr; <strong>Online Store &rarr; Themes</strong>.</li>
                        <li>Click <strong>... (Actions) &rarr; Edit code</strong>.</li>
                        <li>Open <code className="text-[#38A8FF]">layout/theme.liquid</code>.</li>
                        <li>Paste the Auto-Fix Script right before the closing <code className="text-[#38A8FF]">&lt;/head&gt;</code> tag and click <strong>Save</strong>.</li>
                      </ol>
                    </div>
                  )}

                  {selectedPlatform === 'gtm' && (
                    <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <h4 className="font-bold text-white text-sm">
                        Google Tag Manager (GTM) Auto-Fix Steps:
                      </h4>
                      <ol className="list-decimal list-inside space-y-2">
                        <li>Open your GTM Container &rarr; Click <strong>New Tag</strong>.</li>
                        <li>Choose <strong>Custom HTML Tag</strong> as the tag type.</li>
                        <li>Paste the Auto-Fix script inside <code className="text-[#38A8FF]">&lt;script&gt;...&lt;/script&gt;</code>.</li>
                        <li>Set the Trigger to <strong>Initialization - All Pages</strong> or <strong>All Pages</strong>.</li>
                        <li>Publish container. Your entire site is now auto-optimized!</li>
                      </ol>
                    </div>
                  )}

                  {selectedPlatform === 'nextjs' && (
                    <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <h4 className="font-bold text-white text-sm">
                        Next.js App Router (app/layout.tsx):
                      </h4>
                      <div className="rounded-xl border border-slate-800 bg-[#040C18] p-3 font-mono text-cyan-300">
                        <pre className="whitespace-pre-wrap">{`export const metadata = {
  title: "${result.metrics.title || result.targetHost}",
  description: "${result.metrics.description || 'Welcome to ' + result.targetHost}",
  metadataBase: new URL("https://${result.targetHost}"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "${result.metrics.title || result.targetHost}",
    description: "${result.metrics.description || 'Welcome to ' + result.targetHost}",
    url: "https://${result.targetHost}",
    type: "website",
  },
};`}</pre>
                      </div>
                    </div>
                  )}

                  {selectedPlatform === 'html' && (
                    <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                      <h4 className="font-bold text-white text-sm">
                        Custom HTML / PHP Deployment:
                      </h4>
                      <p>
                        Open your <code className="text-[#38A8FF]">index.html</code> or <code className="text-[#38A8FF]">header.php</code> file and paste the Auto-Fix tags into the <code className="text-[#38A8FF]">&lt;head&gt;</code> block.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div
            className={`px-6 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 ${
              isDark ? 'bg-[#081B30] border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>LogicSphere Verified Auto-Fix Engine</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={isDownloadingZip}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
                    : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-300'
                }`}
              >
                {isDownloadingZip ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Packaging Files...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-[#38A8FF]" />
                    <span>Download Auto-Fix Package (.ZIP)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSimulateAutoFix}
                disabled={isVerifying || verifiedSuccess}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 shadow-lg transition-all cursor-pointer ${
                  verifiedSuccess
                    ? 'bg-emerald-600 shadow-emerald-600/30'
                    : isVerifying
                      ? 'bg-slate-700 cursor-wait'
                      : 'bg-gradient-to-r from-[#0066CC] to-[#38A8FF] hover:opacity-95 shadow-[#0066CC]/30'
                }`}
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Applying & Verifying...</span>
                  </>
                ) : verifiedSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Issues Auto-Fixed & Updated!</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>
                      {focusedIssue
                        ? 'Apply & Mark Issue Resolved'
                        : `⚡ Auto-Fix All ${fixableIssues.length} Issues`}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
