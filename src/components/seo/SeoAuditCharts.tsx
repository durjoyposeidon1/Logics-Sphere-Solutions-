import React, { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';
import { AuditResult, AuditCategory } from '../../utils/seoAuditEngine';
import { Compass, PieChart as PieIcon, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface SeoAuditChartsProps {
  result: AuditResult;
  onSelectCategory?: (category: AuditCategory) => void;
}

export const SeoAuditCharts: React.FC<SeoAuditChartsProps> = ({ result, onSelectCategory }) => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';
  const [activeChartView, setActiveChartView] = useState<'both' | 'radar' | 'donut'>('both');

  // Prepare data for Radar Chart
  const radarData = [
    {
      subject: 'Meta & Title',
      category: 'meta' as AuditCategory,
      score: result.categoryScores.meta?.score ?? 0,
      fullMark: 100,
    },
    {
      subject: 'Headings',
      category: 'headings' as AuditCategory,
      score: result.categoryScores.headings?.score ?? 0,
      fullMark: 100,
    },
    {
      subject: 'Schema JSON-LD',
      category: 'schema' as AuditCategory,
      score: result.categoryScores.schema?.score ?? 0,
      fullMark: 100,
    },
    {
      subject: 'Social (OG)',
      category: 'social' as AuditCategory,
      score: result.categoryScores.social?.score ?? 0,
      fullMark: 100,
    },
    {
      subject: 'Technical Crawl',
      category: 'technical' as AuditCategory,
      score: result.categoryScores.technical?.score ?? 0,
      fullMark: 100,
    },
    {
      subject: 'Performance/Alt',
      category: 'performance' as AuditCategory,
      score: result.categoryScores.performance?.score ?? 0,
      fullMark: 100,
    },
  ];

  // Prepare data for Donut Chart (Issue Severity Breakdown)
  const criticalCount = result.issues.filter((i) => i.severity === 'critical').length;
  const warningCount = result.issues.filter((i) => i.severity === 'warning').length;
  const passedCount = result.issues.filter((i) => i.severity === 'passed').length;
  const totalCount = result.issues.length || 1;

  const donutData = [
    { name: 'Passed Checks', value: passedCount, color: '#10B981', severity: 'passed' },
    { name: 'Warnings', value: warningCount, color: '#F59E0B', severity: 'warning' },
    { name: 'Critical Errors', value: criticalCount, color: '#EF4444', severity: 'critical' },
  ].filter((d) => d.value > 0);

  // Fallback if no issues
  if (donutData.length === 0) {
    donutData.push({ name: 'Passed Checks', value: 1, color: '#10B981', severity: 'passed' });
  }

  // Custom Tooltip for Radar Chart
  const CustomRadarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div
          className={`px-3 py-2 rounded-xl text-xs shadow-xl border ${
            isDark
              ? 'bg-[#061426] border-[#38A8FF]/40 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="font-bold">{data.subject}</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[#38A8FF] font-mono font-bold tabular-nums">
              {data.score}%
            </span>
            <span className="text-slate-400">Score</span>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom Tooltip for Donut Chart
  const CustomDonutTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const pct = Math.round((data.value / totalCount) * 100);
      return (
        <div
          className={`px-3 py-2 rounded-xl text-xs shadow-xl border ${
            isDark
              ? 'bg-[#061426] border-slate-700 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="font-bold flex items-center gap-1.5" style={{ color: data.color }}>
            <span>{data.name}</span>
          </div>
          <div className="flex items-center gap-2 mt-0.5 text-slate-300">
            <span className="font-mono font-bold tabular-nums">{data.value} items</span>
            <span>·</span>
            <span className="font-mono tabular-nums">{pct}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className={`rounded-2xl border transition-all ${
        isDark
          ? 'bg-[#0D2A4A]/50 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Visual Header with Tab Toggle */}
      <div className="p-5 sm:p-6 border-b border-slate-200/50 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#38A8FF] uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Visual Performance Diagnostics</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold mt-1">
            SEO Score Radar & Health Distribution
          </h3>
        </div>

        {/* Segmented Filter Control */}
        <div
          className={`inline-flex items-center p-1 rounded-xl border ${
            isDark ? 'bg-[#061426] border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveChartView('both')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeChartView === 'both'
                ? isDark
                  ? 'bg-[#38A8FF] text-white shadow-sm'
                  : 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Visuals
          </button>
          <button
            type="button"
            onClick={() => setActiveChartView('radar')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeChartView === 'radar'
                ? isDark
                  ? 'bg-[#38A8FF] text-white shadow-sm'
                  : 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Radar Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveChartView('donut')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeChartView === 'donut'
                ? isDark
                  ? 'bg-[#38A8FF] text-white shadow-sm'
                  : 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Issue Donut
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* --- 1. RADAR CHART (Category Dimensional Balance) --- */}
        {(activeChartView === 'both' || activeChartView === 'radar') && (
          <div
            className={`flex flex-col items-center justify-center p-4 rounded-xl border ${
              activeChartView === 'radar' ? 'lg:col-span-2' : ''
            } ${
              isDark
                ? 'bg-[#061426]/60 border-slate-800/80'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="w-full flex items-center justify-between mb-2 px-2 text-xs">
              <span className="font-bold text-slate-300 dark:text-slate-200">
                6-Point Optimization Radar
              </span>
              <span className="text-[#38A8FF] font-mono tabular-nums font-semibold">
                Overall: {result.overallScore}%
              </span>
            </div>

            <div className="w-full h-[280px] sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="75%"
                  data={radarData}
                >
                  <PolarGrid
                    stroke={isDark ? '#1E293B' : '#E2E8F0'}
                    strokeDasharray="3 3"
                  />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{
                      fill: isDark ? '#94A3B8' : '#475569',
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    stroke={isDark ? '#334155' : '#CBD5E1'}
                    tick={{ fill: isDark ? '#64748B' : '#94A3B8', fontSize: 10 }}
                  />
                  <Radar
                    name="SEO Score"
                    dataKey="score"
                    stroke="#38A8FF"
                    strokeWidth={2}
                    fill="#38A8FF"
                    fillOpacity={0.35}
                  />
                  <Tooltip content={<CustomRadarTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <p className="text-[11px] text-slate-400 mt-2 text-center">
              Hover over points to inspect individual category performance
            </p>
          </div>
        )}

        {/* --- 2. DONUT CHART (Health Breakdown) --- */}
        {(activeChartView === 'both' || activeChartView === 'donut') && (
          <div
            className={`flex flex-col items-center justify-center p-4 rounded-xl border ${
              activeChartView === 'donut' ? 'lg:col-span-2' : ''
            } ${
              isDark
                ? 'bg-[#061426]/60 border-slate-800/80'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="w-full flex items-center justify-between mb-2 px-2 text-xs">
              <span className="font-bold text-slate-300 dark:text-slate-200">
                Audit Health Distribution
              </span>
              <span className="text-slate-400 font-mono tabular-nums">
                {totalCount} Total Checks
              </span>
            </div>

            <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        stroke={isDark ? '#061426' : '#FFFFFF'}
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomDonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Centered Donut Badge */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-slate-100 dark:text-white leading-none">
                  {result.overallScore}%
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 mt-1">
                  Grade {result.grade}
                </span>
              </div>
            </div>

            {/* Donut Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs pt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-300">Passed:</span>
                <span className="font-mono tabular-nums font-bold text-emerald-400">
                  {passedCount} ({Math.round((passedCount / totalCount) * 100)}%)
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-slate-300">Warnings:</span>
                <span className="font-mono tabular-nums font-bold text-amber-400">
                  {warningCount} ({Math.round((warningCount / totalCount) * 100)}%)
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-slate-300">Critical:</span>
                <span className="font-mono tabular-nums font-bold text-rose-400">
                  {criticalCount} ({Math.round((criticalCount / totalCount) * 100)}%)
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
