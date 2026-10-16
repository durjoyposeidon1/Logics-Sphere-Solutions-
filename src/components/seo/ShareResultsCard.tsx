import React, { useState } from 'react';
import {
  Share2,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { AuditResult } from '../../utils/seoAuditEngine';

interface ShareResultsCardProps {
  result: AuditResult;
  liveScore: number;
  isDark?: boolean;
  onOpenModal: () => void;
}

export const ShareResultsCard: React.FC<ShareResultsCardProps> = ({
  result,
  liveScore,
  isDark = true,
  onOpenModal,
}) => {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const domain = result.targetHost || result.url.replace(/^https?:\/\//, '').split('/')[0];
  const criticalCount = (result.issues || []).filter((i) => i.severity === 'critical').length;
  const warningCount = (result.issues || []).filter((i) => i.severity === 'warning').length;
  const passedCount = (result.issues || []).filter((i) => i.severity === 'passed').length;
  const grade =
    liveScore >= 90 ? 'A+' : liveScore >= 80 ? 'A' : liveScore >= 70 ? 'B' : liveScore >= 60 ? 'C' : result.grade || 'D';

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/seo-tools/audit?url=${encodeURIComponent(result.url)}`
      : result.url;

  const shareSummaryText = `🚀 Just completed a full technical SEO audit for ${domain} with LogicSphere Solutions SEO Engine!\n\n📊 Score: ${liveScore}/100 (Grade ${grade})\n🚨 ${criticalCount} Critical | ⚠️ ${warningCount} Warnings | ✅ ${passedCount} Passed`;

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareSummaryText
  )}&url=${encodeURIComponent(shareUrl)}`;

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    shareUrl
  )}`;

  const emailSubject = `SEO Audit & Technical Health Summary for ${domain} (${liveScore}/100)`;
  const emailBody = `Hi,\n\nHere is the Website SEO audit summary for ${domain} (Score: ${liveScore}/100, Grade ${grade}).\n\n• ${criticalCount} Critical Deficits\n• ${warningCount} Warnings\n• ${passedCount} Passed Checks\n\nView the full interactive report:\n${shareUrl}`;

  const mailtoUrl = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
    emailBody
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const openShareWindow = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=640,height=580');
  };

  return (
    <div
      className={`p-5 sm:p-6 rounded-2xl border transition-all ${
        isDark
          ? 'bg-gradient-to-r from-[#0D2A4A]/60 via-[#061426] to-[#0A2038] border-[#38A8FF]/30 shadow-lg'
          : 'bg-gradient-to-r from-blue-50/70 via-white to-indigo-50/60 border-blue-200 shadow-sm'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left Column: Heading and info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#38A8FF]/15 text-[#38A8FF] border border-[#38A8FF]/30 flex items-center gap-1">
              <Share2 className="w-3 h-3" />
              <span>Share Results</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Score: <strong className="text-white">{liveScore}/100</strong> (Grade {grade})
            </span>
          </div>

          <h3 className="text-base font-bold text-white">
            Share this Audit Report with Your Team or Clients
          </h3>

          <p className="text-xs text-slate-300 max-w-xl">
            Export or post verified ranking signals and technical health diagnostics for{' '}
            <span className="text-white font-medium">{domain}</span> directly to LinkedIn, Twitter, or via Email.
          </p>
        </div>

        {/* Right Column: Quick Share Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* LinkedIn Button */}
          <button
            type="button"
            onClick={() => openShareWindow(linkedInShareUrl)}
            className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer bg-[#0077b5]/15 hover:bg-[#0077b5]/25 text-[#0077b5] border border-[#0077b5]/30 shadow-sm"
            title="Share to LinkedIn"
          >
            <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span>LinkedIn</span>
          </button>

          {/* Twitter / X Button */}
          <button
            type="button"
            onClick={() => openShareWindow(twitterShareUrl)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
            }`}
            title="Post on Twitter / X"
          >
            <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>Twitter / X</span>
          </button>

          {/* Email Button */}
          <a
            href={mailtoUrl}
            className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 shadow-sm"
            title="Send audit summary via email"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Email</span>
          </a>

          {/* Copy Link */}
          <button
            type="button"
            onClick={handleCopy}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-500'
                : isDark
                  ? 'bg-[#061426] border-slate-700 text-slate-300 hover:text-white hover:border-[#38A8FF]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
            title="Copy shareable link to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          {/* More Options / Modal Trigger */}
          <button
            type="button"
            onClick={onOpenModal}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>All Share Options</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
