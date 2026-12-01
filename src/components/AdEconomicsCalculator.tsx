import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, AlertTriangle, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';

interface PresetModel {
  id: string;
  label: string;
  adSpend: number;
  dealValue: number;
  grossMargin: number;
  cpc: number;
  lpConvRate: number;
  closeRate: number;
}

const PRESET_MODELS: PresetModel[] = [
  {
    id: 'local-service',
    label: 'Local Service / Clinic',
    adSpend: 2000,
    dealValue: 1200,
    grossMargin: 60,
    cpc: 2.8,
    lpConvRate: 6.5,
    closeRate: 25,
  },
  {
    id: 'real-estate',
    label: 'High-Ticket / Real Estate',
    adSpend: 4500,
    dealValue: 4500,
    grossMargin: 70,
    cpc: 1.95,
    lpConvRate: 4.5,
    closeRate: 10,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce / Direct Checkout',
    adSpend: 5000,
    dealValue: 95,
    grossMargin: 52,
    cpc: 1.15,
    lpConvRate: 3.1,
    closeRate: 100,
  },
];

interface AdEconomicsCalculatorProps {
  onOpenConsultation?: () => void;
}

export const AdEconomicsCalculator: React.FC<AdEconomicsCalculatorProps> = ({
  onOpenConsultation,
}) => {
  const [activePreset, setActivePreset] = useState<string>('local-service');
  const [adSpend, setAdSpend] = useState<number>(2000);
  const [dealValue, setDealValue] = useState<number>(1200);
  const [grossMargin, setGrossMargin] = useState<number>(60);
  const [cpc, setCpc] = useState<number>(2.8);
  const [lpConvRate, setLpConvRate] = useState<number>(6.5);
  const [closeRate, setCloseRate] = useState<number>(25);

  const applyPreset = (preset: PresetModel) => {
    setActivePreset(preset.id);
    setAdSpend(preset.adSpend);
    setDealValue(preset.dealValue);
    setGrossMargin(preset.grossMargin);
    setCpc(preset.cpc);
    setLpConvRate(preset.lpConvRate);
    setCloseRate(preset.closeRate);
  };

  const resetDefaults = () => {
    applyPreset(PRESET_MODELS[0]);
  };

  const metrics = useMemo(() => {
    const safeSpend = Math.max(100, adSpend || 0);
    const safeDeal = Math.max(1, dealValue || 0);
    const safeMarginPct = Math.min(99, Math.max(5, grossMargin || 5));
    const safeCpc = Math.max(0.1, cpc || 0.1);
    const safeLpConv = Math.min(50, Math.max(0.2, lpConvRate || 0.2));
    const safeClose = Math.min(100, Math.max(1, closeRate || 1));

    const clicks = safeSpend / safeCpc;
    const leads = clicks * (safeLpConv / 100);
    const customers = leads * (safeClose / 100);

    const estCpl = leads > 0 ? safeSpend / leads : 0;
    const estCpa = customers > 0 ? safeSpend / customers : 0;

    const grossProfitPerSale = safeDeal * (safeMarginPct / 100);
    const breakEvenCpa = grossProfitPerSale;
    const breakEvenRoas = 1 / (safeMarginPct / 100);

    const projectedRevenue = customers * safeDeal;
    const grossContribution = projectedRevenue * (safeMarginPct / 100);
    const netProfitAfterAds = grossContribution - safeSpend;
    const projectedRoas = safeSpend > 0 ? projectedRevenue / safeSpend : 0;

    const status: 'healthy' | 'tight' | 'loss' =
      netProfitAfterAds > safeSpend * 0.25
        ? 'healthy'
        : netProfitAfterAds >= 0
          ? 'tight'
          : 'loss';

    return {
      clicks,
      leads,
      customers,
      estCpl,
      estCpa,
      breakEvenCpa,
      breakEvenRoas,
      projectedRevenue,
      netProfitAfterAds,
      projectedRoas,
      status,
    };
  }, [adSpend, dealValue, grossMargin, cpc, lpConvRate, closeRate]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: val >= 100 ? 0 : 2,
    }).format(val);

  return (
    <div className="rounded-3xl border border-white/15 bg-[#061426]/70 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-xl">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#48D8FF] mb-2">
            <Calculator className="w-4 h-4" />
            <span>Interactive Financial Model</span>
          </div>
          <h2
            id="unit-economics-calculator"
            className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight scroll-mt-28"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Ad Spend, Break-Even CPA &amp; ROAS Calculator
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Model your real acquisition unit economics before launching campaigns. Adjust clicks, landing page conversion, and gross margin to identify your profitability ceiling.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESET_MODELS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activePreset === preset.id
                  ? 'bg-[#38A8FF] text-[#061426] border-[#38A8FF]'
                  : 'bg-white/5 text-slate-200 border-white/15 hover:border-[#38A8FF]/50 hover:bg-white/10'
              }`}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={resetDefaults}
            className="p-2 rounded-xl bg-white/5 border border-white/15 text-slate-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            title="Reset Calculator"
            aria-label="Reset Calculator"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Controls (left) + Output Readout (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Input Sliders & Numeric Inputs */}
        <div className="lg:col-span-6 space-y-5">
          {/* 1. Monthly Ad Budget */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-ad-spend" className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Monthly Ad Budget
              </label>
              <span className="text-sm font-mono font-bold text-[#48D8FF] tabular-nums">
                {formatCurrency(adSpend)}
              </span>
            </div>
            <input
              id="calc-ad-spend"
              type="range"
              min={500}
              max={25000}
              step={250}
              value={adSpend}
              onChange={(e) => {
                setActivePreset('custom');
                setAdSpend(Number(e.target.value));
              }}
              className="w-full accent-[#38A8FF] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>$500</span>
              <span>$12,500</span>
              <span>$25,000</span>
            </div>
          </div>

          {/* 2. Deal Value & Gross Margin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <label htmlFor="calc-deal-value" className="text-xs font-bold text-slate-200 uppercase tracking-wider block mb-2">
                Avg. Sale / Deal Value ($)
              </label>
              <input
                id="calc-deal-value"
                type="number"
                min={10}
                max={500000}
                value={dealValue}
                onChange={(e) => {
                  setActivePreset('custom');
                  setDealValue(Math.max(1, Number(e.target.value) || 0));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#040E1A] border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#38A8FF] tabular-nums"
              />
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="calc-margin" className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Gross Margin (%)
                </label>
                <span className="text-sm font-mono font-bold text-[#48D8FF] tabular-nums">
                  {grossMargin}%
                </span>
              </div>
              <input
                id="calc-margin"
                type="range"
                min={10}
                max={95}
                step={1}
                value={grossMargin}
                onChange={(e) => {
                  setActivePreset('custom');
                  setGrossMargin(Number(e.target.value));
                }}
                className="w-full accent-[#38A8FF] cursor-pointer mt-2"
              />
            </div>
          </div>

          {/* 3. CPC & Landing Page Conversion Rate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="calc-cpc" className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Avg. Cost Per Click
                </label>
                <span className="text-sm font-mono font-bold text-[#48D8FF] tabular-nums">
                  ${cpc.toFixed(2)}
                </span>
              </div>
              <input
                id="calc-cpc"
                type="range"
                min={0.25}
                max={15}
                step={0.05}
                value={cpc}
                onChange={(e) => {
                  setActivePreset('custom');
                  setCpc(Number(e.target.value));
                }}
                className="w-full accent-[#38A8FF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                <span>$0.25</span>
                <span>$15.00</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="calc-lp-conv" className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Landing Page CVR
                </label>
                <span className="text-sm font-mono font-bold text-[#48D8FF] tabular-nums">
                  {lpConvRate.toFixed(1)}%
                </span>
              </div>
              <input
                id="calc-lp-conv"
                type="range"
                min={0.5}
                max={20}
                step={0.1}
                value={lpConvRate}
                onChange={(e) => {
                  setActivePreset('custom');
                  setLpConvRate(Number(e.target.value));
                }}
                className="w-full accent-[#38A8FF] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                <span>0.5%</span>
                <span>20.0%</span>
              </div>
            </div>
          </div>

          {/* 4. Close Rate */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-close-rate" className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Lead-to-Customer Close Rate
              </label>
              <span className="text-sm font-mono font-bold text-[#48D8FF] tabular-nums">
                {closeRate}%
              </span>
            </div>
            <input
              id="calc-close-rate"
              type="range"
              min={2}
              max={100}
              step={1}
              value={closeRate}
              onChange={(e) => {
                setActivePreset('custom');
                setCloseRate(Number(e.target.value));
              }}
              className="w-full accent-[#38A8FF] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>2% (Cold Leads)</span>
              <span>25% (Qualified Calls)</span>
              <span>100% (Direct Checkout)</span>
            </div>
          </div>
        </div>

        {/* Calculated Output Metrics */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          {/* Primary Unit Economics Benchmarks */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#040E1A] border border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Break-Even CPA
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-white font-mono tabular-nums">
                {formatCurrency(metrics.breakEvenCpa)}
              </span>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Max CPA before loss
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#040E1A] border border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Break-Even ROAS
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-[#48D8FF] font-mono tabular-nums">
                {metrics.breakEvenRoas.toFixed(2)}x
              </span>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                1 / Gross Margin
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#040E1A] border border-white/10 col-span-2 sm:col-span-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Projected ROAS
              </span>
              <span
                className={`text-xl sm:text-2xl font-extrabold font-mono tabular-nums ${
                  metrics.projectedRoas >= metrics.breakEvenRoas ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {metrics.projectedRoas.toFixed(2)}x
              </span>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Estimated Revenue / Spend
              </span>
            </div>
          </div>

          {/* Funnel Volume Table */}
          <div className="rounded-2xl bg-[#040E1A] border border-white/10 overflow-hidden">
            <div className="px-5 py-3 border-b border-white/10 text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
              <span>Projected Monthly Funnel Economics</span>
              <TrendingUp className="w-4 h-4 text-[#38A8FF]" />
            </div>
            <div className="divide-y divide-white/10 text-sm">
              <div className="px-5 py-3 flex items-center justify-between">
                <span className="text-slate-300">Estimated Targeted Clicks</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {Math.round(metrics.clicks).toLocaleString()} clicks
                </span>
              </div>
              <div className="px-5 py-3 flex items-center justify-between">
                <span className="text-slate-300">Estimated Inquiries / Leads (CPL: {formatCurrency(metrics.estCpl)})</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {metrics.leads.toFixed(1)} leads
                </span>
              </div>
              <div className="px-5 py-3 flex items-center justify-between">
                <span className="text-slate-300">Projected New Customers (CPA: {formatCurrency(metrics.estCpa)})</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {metrics.customers.toFixed(1)} sales
                </span>
              </div>
              <div className="px-5 py-3 flex items-center justify-between">
                <span className="text-slate-300">Projected Gross Revenue</span>
                <span className="font-mono font-bold text-[#48D8FF] tabular-nums">
                  {formatCurrency(metrics.projectedRevenue)}
                </span>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between bg-white/[0.02]">
                <span className="font-bold text-white">Net Contribution Profit (After Ad Spend)</span>
                <span
                  className={`font-mono font-extrabold text-base tabular-nums ${
                    metrics.netProfitAfterAds >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {metrics.netProfitAfterAds >= 0 ? '+' : ''}
                  {formatCurrency(metrics.netProfitAfterAds)}
                </span>
              </div>
            </div>
          </div>

          {/* Diagnostic Verdict */}
          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 ${
              metrics.status === 'healthy'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100'
                : metrics.status === 'tight'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-100'
                  : 'bg-red-500/10 border-red-500/30 text-red-100'
            }`}
          >
            {metrics.status === 'healthy' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="block mb-0.5 text-white">
                {metrics.status === 'healthy'
                  ? 'Viable Scaling Economics'
                  : metrics.status === 'tight'
                    ? 'Thin Break-Even Buffer'
                    : 'Below Break-Even CPA Ceiling'}
              </strong>
              {metrics.status === 'healthy'
                ? `Your projected CPA (${formatCurrency(metrics.estCpa)}) sits comfortably below your break-even ceiling (${formatCurrency(metrics.breakEvenCpa)}). Focus on negative keyword pruning and server-side tracking to protect margin while scaling.`
                : metrics.status === 'tight'
                  ? `Projected CPA (${formatCurrency(metrics.estCpa)}) is close to your break-even threshold (${formatCurrency(metrics.breakEvenCpa)}). Improving landing page conversion by 1.5–2% is recommended before increasing budget.`
                  : `At current inputs, projected CPA (${formatCurrency(metrics.estCpa)}) exceeds your max allowable CPA (${formatCurrency(metrics.breakEvenCpa)}). Increase landing page conversion rate, refine lead qualification, or focus on lower-CPC high-intent terms first.`}
            </div>
          </div>

          {onOpenConsultation && (
            <button
              type="button"
              onClick={onOpenConsultation}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <span>Review These Numbers With a Strategist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
