import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Zap,
  Smartphone,
  Monitor,
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Key,
  ExternalLink,
  RefreshCw,
  Info,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { validateAuditUrl } from '../../utils/seoAuditEngine';

interface PageSpeedMetric {
  title: string;
  displayValue: string;
  score: number;
  description: string;
}

interface OpportunityItem {
  id: string;
  title: string;
  displayValue?: string;
  description: string;
}

interface PageSpeedData {
  url: string;
  strategy: 'mobile' | 'desktop';
  fetchTime: string;
  scores: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  metrics: {
    lcp: PageSpeedMetric;
    fcp: PageSpeedMetric;
    cls: PageSpeedMetric;
    tbt: PageSpeedMetric;
    speedIndex: PageSpeedMetric;
  };
  opportunities: OpportunityItem[];
}

export const PageSpeedAnalyzerPage: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  const [inputUrl, setInputUrl] = useState('https://www.logicspheresolutions.online');
  const [strategy, setStrategy] = useState<'mobile' | 'desktop'>('mobile');
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [speedData, setSpeedData] = useState<PageSpeedData | null>(null);

  const handleRunPageSpeed = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    const validation = validateAuditUrl(inputUrl);
    if (!validation.valid || !validation.normalizedUrl) {
      setErrorMsg(validation.error || 'Please enter a valid website URL.');
      return;
    }

    const cleanUrl = validation.normalizedUrl;
    setLoading(true);
    setSpeedData(null);

    try {
      let endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(cleanUrl)}&strategy=${strategy}&category=performance&category=accessibility&category=best-practices&category=seo`;
      if (apiKey.trim()) {
        endpoint += `&key=${encodeURIComponent(apiKey.trim())}`;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 28000); // 28s timeout for Google lighthouse

      const res = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok) {
        if (res.status === 429) {
          throw new Error('Google PageSpeed public quota reached. Please provide a free Google API key below to continue.');
        } else if (res.status === 400) {
          throw new Error('Google PageSpeed was unable to resolve or load this URL. Please verify the domain is publicly accessible.');
        } else {
          throw new Error(`Google PageSpeed API returned error code ${res.status}.`);
        }
      }

      const json = await res.json();
      const lighthouse = json.lighthouseResult;

      if (!lighthouse || !lighthouse.categories) {
        throw new Error('Unexpected Google PageSpeed response structure.');
      }

      const categories = lighthouse.categories;
      const audits = lighthouse.audits || {};

      const perfScore = Math.round((categories.performance?.score || 0) * 100);
      const accScore = Math.round((categories.accessibility?.score || 0) * 100);
      const bpScore = Math.round((categories['best-practices']?.score || 0) * 100);
      const seoScore = Math.round((categories.seo?.score || 0) * 100);

      const lcp = audits['largest-contentful-paint'] || {};
      const fcp = audits['first-contentful-paint'] || {};
      const cls = audits['cumulative-layout-shift'] || {};
      const tbt = audits['total-blocking-time'] || {};
      const speedIndex = audits['speed-index'] || {};

      // Filter opportunities with savings
      const oppAudits = [
        'render-blocking-resources',
        'unused-javascript',
        'modern-image-formats',
        'uses-optimized-images',
        'offscreen-images',
        'unminified-css',
        'unminified-javascript',
        'uses-responsive-images',
      ];

      const opportunities: OpportunityItem[] = [];
      oppAudits.forEach((id) => {
        const item = audits[id];
        if (item && item.score !== null && item.score < 0.9) {
          opportunities.push({
            id,
            title: item.title,
            displayValue: item.displayValue,
            description: item.description,
          });
        }
      });

      setSpeedData({
        url: cleanUrl,
        strategy,
        fetchTime: new Date().toISOString(),
        scores: {
          performance: perfScore,
          accessibility: accScore,
          bestPractices: bpScore,
          seo: seoScore,
        },
        metrics: {
          lcp: {
            title: 'Largest Contentful Paint (LCP)',
            displayValue: lcp.displayValue || 'N/A',
            score: lcp.score ?? 1,
            description: 'Measures when the main content of a page has likely loaded.',
          },
          fcp: {
            title: 'First Contentful Paint (FCP)',
            displayValue: fcp.displayValue || 'N/A',
            score: fcp.score ?? 1,
            description: 'Marks the time at which the first text or image is painted.',
          },
          cls: {
            title: 'Cumulative Layout Shift (CLS)',
            displayValue: cls.displayValue || '0',
            score: cls.score ?? 1,
            description: 'Measures the visual stability and sudden layout shifts.',
          },
          tbt: {
            title: 'Total Blocking Time (TBT / INP)',
            displayValue: tbt.displayValue || '0 ms',
            score: tbt.score ?? 1,
            description: 'Measures responsiveness and main thread execution delays.',
          },
          speedIndex: {
            title: 'Speed Index',
            displayValue: speedIndex.displayValue || 'N/A',
            score: speedIndex.score ?? 1,
            description: 'Shows how quickly the contents of a page are visibly populated.',
          },
        },
        opportunities,
      });
    } catch (err: any) {
      console.error('PageSpeed test failed:', err);
      if (err.name === 'AbortError') {
        setErrorMsg('The analysis timed out. The target server took more than 28 seconds to respond to Google Lighthouse.');
      } else {
        setErrorMsg(err.message || 'Failed to complete Google PageSpeed test.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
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
            <Zap className="w-4 h-4" />
            <span>Google PageSpeed Insights & Core Web Vitals</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Real-Time <span className="text-[#38A8FF]">PageSpeed & Core Web Vitals</span>
          </h1>

          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Run genuine Google Lighthouse audits to measure Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and actionable speed bottlenecks directly from Google's testing engines.
          </p>
        </div>

        {/* --- INPUT & SETTINGS FORM --- */}
        <div
          className={`p-5 sm:p-7 rounded-2xl border ${
            isDark
              ? 'bg-[#0D2A4A]/60 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <form onSubmit={handleRunPageSpeed} className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              {/* URL Input */}
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Enter URL to test (e.g. https://yourbusiness.com)"
                className="flex-1 px-4 py-3.5 rounded-xl text-sm font-medium border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
              />

              {/* Device Selector Segmented */}
              <div className="flex items-center p-1 rounded-xl border border-slate-700 bg-[#061426] shrink-0">
                <button
                  type="button"
                  onClick={() => setStrategy('mobile')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    strategy === 'mobile'
                      ? 'bg-[#38A8FF] text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStrategy('desktop')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    strategy === 'desktop'
                      ? 'bg-[#38A8FF] text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
              </div>

              {/* Run Test Button */}
              <button
                type="submit"
                disabled={loading || !inputUrl.trim()}
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60 shrink-0"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Running Lighthouse...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Analyze PageSpeed</span>
                  </>
                )}
              </button>
            </div>

            {/* Optional API Key Accordion */}
            <div className="pt-1 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
              <button
                type="button"
                onClick={() => setShowKeyInput(!showKeyInput)}
                className="flex items-center gap-1.5 text-[#38A8FF] hover:underline cursor-pointer"
              >
                <Key className="w-3.5 h-3.5" />
                <span>{showKeyInput ? 'Hide API Key Configuration' : 'Use Custom Google PageSpeed API Key (Optional)'}</span>
              </button>

              <span>Powered by official Google PageSpeed API v5</span>
            </div>

            {showKeyInput && (
              <div className="p-3.5 rounded-xl border border-slate-700 bg-[#061426] space-y-2 text-xs animate-in fade-in">
                <div className="font-semibold text-slate-300">Google Cloud PageSpeed API Key:</div>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy... (Leave empty to use shared public endpoint)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-black/40 text-white outline-none"
                />
                <p className="text-[11px] text-slate-400">
                  A custom key provides higher rate limits. You can generate a free key from the <a href="https://developers.google.com/speed/docs/insights/v5/get-started" target="_blank" rel="noopener noreferrer" className="text-[#38A8FF] underline">Google Developers Console</a>.
                </p>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </form>
        </div>

        {/* --- LOADING SPINNER --- */}
        {loading && (
          <div
            className={`p-12 rounded-2xl border text-center space-y-4 animate-in fade-in ${
              isDark ? 'bg-[#0D2A4A]/40 border-[#38A8FF]/30' : 'bg-white border-blue-100'
            }`}
          >
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-[#38A8FF]/10 text-[#38A8FF] border border-[#38A8FF]/30">
              <RefreshCw className="w-8 h-8 animate-spin" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold">Querying Google Lighthouse Engines...</h3>
              <p className="text-xs text-slate-400">
                Measuring real DOM paint intervals, layout stability, and server byte response for {inputUrl} ({strategy}).
              </p>
            </div>
          </div>
        )}

        {/* --- RESULTS DASHBOARD --- */}
        {speedData && !loading && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* 1. TOP 4 LIGHTHOUSE SCORES */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Performance', score: speedData.scores.performance },
                { label: 'Accessibility', score: speedData.scores.accessibility },
                { label: 'Best Practices', score: speedData.scores.bestPractices },
                { label: 'SEO Score', score: speedData.scores.seo },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`p-6 rounded-2xl border text-center space-y-2 ${
                    isDark ? 'bg-[#0D2A4A]/50 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    {item.label}
                  </div>
                  <div className="text-4xl font-extrabold font-mono tabular-nums">
                    <span
                      className={`inline-block px-3 py-1 rounded-2xl border ${getScoreColor(
                        item.score
                      )}`}
                    >
                      {item.score}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">/ 100 Points</div>
                </div>
              ))}
            </div>

            {/* 2. CORE WEB VITALS BENCHMARKS */}
            <div
              className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
                isDark ? 'bg-[#0D2A4A]/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Core Web Vitals & Loading Timeline
                  </h3>
                  <p className="text-xs text-slate-400">
                    Real Google Lighthouse metrics recorded during simulated {speedData.strategy} execution.
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {new Date(speedData.fetchTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {Object.values(speedData.metrics).map((m) => (
                  <div
                    key={m.title}
                    className="p-4 rounded-xl border border-slate-800 bg-[#061426] space-y-2"
                  >
                    <div className="text-xs font-semibold text-slate-300 leading-snug">
                      {m.title}
                    </div>
                    <div className="text-2xl font-bold font-mono text-[#38A8FF] tabular-nums">
                      {m.displayValue}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. LIGHTHOUSE OPPORTUNITIES */}
            {speedData.opportunities.length > 0 && (
              <div
                className={`p-6 sm:p-8 rounded-2xl border space-y-4 ${
                  isDark ? 'bg-[#0D2A4A]/50 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">
                    High-Impact Performance Opportunities
                  </h3>
                </div>

                <div className="space-y-3">
                  {speedData.opportunities.map((opp) => (
                    <div
                      key={opp.id}
                      className="p-4 rounded-xl border border-slate-800 bg-[#061426] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1 max-w-2xl">
                        <div className="font-bold text-slate-200 text-sm">{opp.title}</div>
                        <div className="text-slate-400">{opp.description.replace(/\[Learn more\].*/i, '')}</div>
                      </div>

                      {opp.displayValue && (
                        <span className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono font-bold shrink-0">
                          {opp.displayValue}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
