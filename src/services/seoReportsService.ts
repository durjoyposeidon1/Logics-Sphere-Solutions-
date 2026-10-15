// SEO Audit Reports & History Storage Service
// Manages local storage persistence, Firestore synchronization (when authenticated), and CSV exporting

import { AuditResult, AuditIssue } from '../utils/seoAuditEngine';
import { db } from '../lib/firebase';
import { collection, doc, setDoc, getDocs, query, where, orderBy, deleteDoc } from 'firebase/firestore';

export interface StoredAuditReport {
  id: string;
  url: string;
  timestamp: string;
  overallScore: number;
  grade: string;
  loadTimeMs: number;
  pagesCrawled: number;
  totalIssues: number;
  criticalCount: number;
  warningCount: number;
  passedCount: number;
  resolvedIssueIds: string[];
  dismissedIssueIds: string[];
  fullResult: AuditResult;
}

const LOCAL_STORAGE_KEY = 'logicsphere_seo_audit_history_v1';

/**
 * Retrieves saved audit reports from localStorage
 */
export function getLocalAuditReports(): StoredAuditReport[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read audit reports from localStorage:', err);
    return [];
  }
}

/**
 * Saves or updates an audit report in localStorage and optionally Firestore
 */
export async function saveAuditReport(
  result: AuditResult,
  resolvedIssueIds: string[] = [],
  dismissedIssueIds: string[] = [],
  userId?: string | null
): Promise<StoredAuditReport> {
  const id = `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  
  const criticalCount = result.issues.filter((i) => i.severity === 'critical').length;
  const warningCount = result.issues.filter((i) => i.severity === 'warning').length;
  const passedCount = result.issues.filter((i) => i.severity === 'passed').length;

  const report: StoredAuditReport = {
    id,
    url: result.url,
    timestamp: result.analyzedAt,
    overallScore: result.overallScore,
    grade: result.grade,
    loadTimeMs: result.loadTimeMs,
    pagesCrawled: result.crawledPages?.length || 1,
    totalIssues: result.issues.length,
    criticalCount,
    warningCount,
    passedCount,
    resolvedIssueIds,
    dismissedIssueIds,
    fullResult: result,
  };

  // 1. Save to LocalStorage
  try {
    const existing = getLocalAuditReports();
    // Keep last 25 reports
    const updated = [report, ...existing.filter((r) => r.url !== report.url || r.timestamp !== report.timestamp)].slice(0, 25);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }

  // 2. Save to Firestore if user is authenticated
  if (userId) {
    try {
      const docRef = doc(db, 'users', userId, 'seo_audits', id);
      await setDoc(docRef, {
        ...report,
        userId,
      });
    } catch (err) {
      console.warn('Could not sync report to Firestore (operating locally):', err);
    }
  }

  return report;
}

/**
 * Updates issue resolution or dismissal status in an existing report
 */
export function updateReportIssueStatus(
  reportId: string,
  resolvedIssueIds: string[],
  dismissedIssueIds: string[]
): void {
  try {
    const reports = getLocalAuditReports();
    const idx = reports.findIndex((r) => r.id === reportId);
    if (idx !== -1) {
      reports[idx].resolvedIssueIds = resolvedIssueIds;
      reports[idx].dismissedIssueIds = dismissedIssueIds;
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(reports));
    }
  } catch (err) {
    console.error('Failed to update issue status:', err);
  }
}

/**
 * Deletes a report from local history
 */
export function deleteLocalAuditReport(reportId: string): void {
  try {
    const reports = getLocalAuditReports().filter((r) => r.id !== reportId);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(reports));
  } catch (err) {
    console.error('Failed to delete report:', err);
  }
}

export interface CsvExportOptions {
  /** Custom list of issues to export (e.g. currently displayed/filtered issues) */
  issues?: AuditIssue[];
  /** List of issue IDs currently marked as resolved */
  resolvedIssueIds?: string[];
  /** List of issue IDs currently dismissed */
  dismissedIssueIds?: string[];
  /** Optional filter label for documentation (e.g., 'fix-center', 'critical', 'all') */
  filterLabel?: string;
  /** Live or boosted score */
  liveScore?: number;
}

/**
 * Generates and downloads a clean CSV file from audit issues for user documentation
 */
export function exportAuditIssuesToCsv(result: AuditResult, options?: CsvExportOptions): void {
  const issuesToExport = options?.issues && options.issues.length > 0 ? options.issues : result.issues;
  const resolvedIds = options?.resolvedIssueIds || [];
  const dismissedIds = options?.dismissedIssueIds || [];
  const score = options?.liveScore !== undefined ? options.liveScore : result.overallScore;
  const auditDate = result.analyzedAt ? new Date(result.analyzedAt).toLocaleString() : new Date().toLocaleString();

  const headers = [
    'Severity',
    'Category',
    'Status',
    'Issue Title',
    'Explanation / Details',
    'Current Value',
    'Recommended Standard',
    'Code Fix / Recommendation',
    'Auto-Fix Eligible',
    'Audited URL',
    'Overall Health Score',
    'Audit Date'
  ];

  const rows = issuesToExport.map((issue) => {
    let status = 'Open / Action Required';
    if (issue.severity === 'passed') {
      status = 'Passed';
    } else if (resolvedIds.includes(issue.id)) {
      status = 'Resolved';
    } else if (dismissedIds.includes(issue.id)) {
      status = 'Dismissed';
    }

    const autoFixEligible = issue.severity !== 'passed' && (!!issue.codeFix || issue.category !== 'performance') ? 'Yes' : 'No';

    return [
      `"${issue.severity.toUpperCase()}"`,
      `"${issue.category.toUpperCase()}"`,
      `"${status}"`,
      `"${issue.title.replace(/"/g, '""')}"`,
      `"${issue.description.replace(/"/g, '""')}"`,
      `"${(issue.currentValue || '').replace(/"/g, '""')}"`,
      `"${(issue.recommendedValue || '').replace(/"/g, '""')}"`,
      `"${(issue.codeFix || '').replace(/"/g, '""')}"`,
      `"${autoFixEligible}"`,
      `"${result.url.replace(/"/g, '""')}"`,
      `"${score}/100 (Grade ${result.grade})"`,
      `"${auditDate}"`
    ];
  });

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  const domain = result.url.replace(/https?:\/\//, '').replace(/[^\w.-]/g, '_');
  const filterTag = options?.filterLabel
    ? `-${options.filterLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    : '';
  link.setAttribute('download', `seo-audit-${domain}${filterTag}-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface BulkAuditItem {
  id: string;
  url: string;
  status: 'queued' | 'analyzing' | 'completed' | 'failed';
  result?: AuditResult;
  error?: string;
  currentStep?: string;
}

/**
 * Exports aggregated bulk audit results across multiple URLs to a CSV spreadsheet
 */
export function exportBulkAuditResultsToCsv(items: BulkAuditItem[]): void {
  const headers = [
    'URL',
    'Status',
    'Overall Health Score',
    'Grade',
    'Critical Issues',
    'Warnings',
    'Passed Checks',
    'Total Issues',
    'Load Time (ms)',
    'Pages Crawled',
    'Page Title',
    'Meta Description',
    'Top Issues Summary'
  ];

  const rows = items.map((item) => {
    if (item.status === 'failed') {
      return [
        `"${item.url.replace(/"/g, '""')}"`,
        `"FAILED"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"0"`,
        `"N/A"`,
        `"N/A"`,
        `"${(item.error || 'Failed to scan').replace(/"/g, '""')}"`
      ];
    }

    if (!item.result) {
      return [
        `"${item.url.replace(/"/g, '""')}"`,
        `"${item.status.toUpperCase()}"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"N/A"`,
        `"0"`,
        `"N/A"`,
        `"N/A"`,
        `"In Queue"`
      ];
    }

    const res = item.result;
    const criticalCount = res.issues.filter((i) => i.severity === 'critical').length;
    const warningCount = res.issues.filter((i) => i.severity === 'warning').length;
    const passedCount = res.issues.filter((i) => i.severity === 'passed').length;
    const topIssues = res.issues
      .filter((i) => i.severity === 'critical')
      .slice(0, 3)
      .map((i) => i.title)
      .join('; ');

    return [
      `"${res.url.replace(/"/g, '""')}"`,
      `"COMPLETED"`,
      `"${res.overallScore}/100"`,
      `"${res.grade}"`,
      `"${criticalCount}"`,
      `"${warningCount}"`,
      `"${passedCount}"`,
      `"${res.issues.length}"`,
      `"${res.loadTimeMs}"`,
      `"${res.crawledPages?.length || 1}"`,
      `"${(res.metrics?.title || '').replace(/"/g, '""')}"`,
      `"${(res.metrics?.description || '').replace(/"/g, '""')}"`,
      `"${topIssues.replace(/"/g, '""') || 'All checks passed'}"`
    ];
  });

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `bulk-seo-audit-results-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
