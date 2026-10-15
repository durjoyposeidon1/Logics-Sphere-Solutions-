import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import {
  FileText,
  Search,
  Trash2,
  ExternalLink,
  RefreshCw,
  Download,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet
} from 'lucide-react';
import {
  StoredAuditReport,
  getLocalAuditReports,
  deleteLocalAuditReport,
  exportAuditIssuesToCsv
} from '../../services/seoReportsService';

export const SavedReportsPage: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';
  const navigate = useNavigate();

  const [reports, setReports] = useState<StoredAuditReport[]>([]);

  useEffect(() => {
    setReports(getLocalAuditReports());
  }, []);

  const handleDelete = (id: string) => {
    deleteLocalAuditReport(id);
    setReports(getLocalAuditReports());
  };

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'B':
        return 'text-[#38A8FF] bg-[#38A8FF]/10 border-[#38A8FF]/30';
      case 'C':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default:
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    }
  };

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
            <FileText className="w-4 h-4" />
            <span>Saved Audit History & Performance Tracking</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Saved <span className="text-[#38A8FF]">Audit Reports</span>
          </h1>

          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Review historical website audit reports, track resolved SEO defects over time, and export structured CSV records.
          </p>
        </div>

        {/* --- REPORTS LIST --- */}
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div
              className={`p-12 text-center rounded-2xl border space-y-4 ${
                isDark ? 'bg-[#0D2A4A]/40 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-[#38A8FF]/10 text-[#38A8FF] border border-[#38A8FF]/30">
                <FileText className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold">No Audit Reports Saved Yet</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Run a free audit on any website URL. Your audit summaries and resolution history will automatically appear here.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/seo-tools/audit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Run First Free SEO Audit</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    isDark
                      ? 'bg-[#0D2A4A]/50 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {/* Left Column: URL & Meta */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border text-[11px] ${getGradeBadge(
                          report.grade
                        )}`}
                      >
                        Grade {report.grade} ({report.overallScore}/100)
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(report.timestamp).toLocaleDateString()} {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-400 font-mono">
                        {report.pagesCrawled} Page(s) Crawled
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white truncate max-w-md">
                      {report.url}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 font-mono">
                      <span className="text-rose-400 font-semibold">{report.criticalCount} Critical</span>
                      <span>·</span>
                      <span className="text-amber-400 font-semibold">{report.warningCount} Warnings</span>
                      <span>·</span>
                      <span className="text-emerald-400 font-semibold">{report.passedCount} Passed</span>
                      {report.resolvedIssueIds.length > 0 && (
                        <>
                          <span>·</span>
                          <span className="text-emerald-300">
                            {report.resolvedIssueIds.length} Marked Resolved
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <button
                      type="button"
                      onClick={() =>
                        exportAuditIssuesToCsv(report.fullResult, {
                          resolvedIssueIds: report.resolvedIssueIds,
                          dismissedIssueIds: report.dismissedIssueIds,
                          liveScore: report.overallScore,
                          filterLabel: 'saved-report',
                        })
                      }
                      title="Download CSV report documentation"
                      className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-700 bg-[#061426] text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#38A8FF]" />
                      <span className="hidden sm:inline">Download CSV</span>
                    </button>

                    <Link
                      to={`/seo-tools/audit?url=${encodeURIComponent(report.url)}`}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Re-Audit</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(report.id)}
                      title="Delete from history"
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-slate-700 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
