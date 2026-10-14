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

/**
 * Generates and downloads a clean CSV file from audit issues
 */
export function exportAuditIssuesToCsv(result: AuditResult): void {
  const headers = [
    'Severity',
    'Category',
    'Issue Title',
    'Explanation',
    'Current Value',
    'Recommended Standard',
    'Code Fix',
  ];

  const rows = result.issues.map((issue) => [
    `"${issue.severity.toUpperCase()}"`,
    `"${issue.category.toUpperCase()}"`,
    `"${issue.title.replace(/"/g, '""')}"`,
    `"${issue.description.replace(/"/g, '""')}"`,
    `"${(issue.currentValue || '').replace(/"/g, '""')}"`,
    `"${(issue.recommendedValue || '').replace(/"/g, '""')}"`,
    `"${(issue.codeFix || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  const domain = result.url.replace(/https?:\/\//, '').replace(/[^\w.-]/g, '_');
  link.setAttribute('download', `seo-audit-${domain}-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
