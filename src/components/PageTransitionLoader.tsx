import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, Cpu, ShieldCheck } from 'lucide-react';

const ROUTE_LABELS: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'LogicSphere Solutions', subtitle: 'Performance Digital Marketing & Software Engineering' },
  '/services': { title: 'Growth Services & Software', subtitle: 'Google Ads, Meta Ads, Web Dev & ERP/POS Systems' },
  '/services/software-development': { title: 'Custom Software & ERP/POS', subtitle: 'Business Management, Inventory, POS & Enterprise Systems' },
  '/about': { title: 'About Us & Leadership', subtitle: 'Our ROI-First Philosophy & Transparent Standards' },
  '/case-studies': { title: 'Solution Blueprints', subtitle: 'Acquisition Architectures & Implementation Frameworks' },
  '/industries': { title: 'Industry Growth Playbooks', subtitle: 'Specialized Sector Strategies & Funnels' },
  '/process': { title: '5-Stage Growth Methodology', subtitle: 'From Strategic Audit to Sustainable Scale' },
  '/contact': { title: 'Strategic Inquiries & Audit', subtitle: 'Direct 1-on-1 Growth Consultation' },
  '/blog': { title: 'Resources & Insights', subtitle: 'Marketing, Web Engineering & ERP Guides' },
  '/resources': { title: 'Resources & Insights', subtitle: 'Marketing, Web Engineering & ERP Guides' },
  '/dashboard': { title: 'Admin & Operations Portal', subtitle: 'Client Pipeline & Content Management' },
  '/admin': { title: 'Admin & Operations Portal', subtitle: 'Client Pipeline & Content Management' },
  '/privacy-policy': { title: 'Privacy Policy', subtitle: 'Data Governance & AdSense Disclosures' },
  '/terms': { title: 'Terms of Service', subtitle: 'Client Engagement & Performance Terms' },
  '/terms-of-service': { title: 'Terms of Service', subtitle: 'Client Engagement & Performance Terms' },
  '/disclaimer': { title: 'Performance Disclaimer', subtitle: 'Transparency & Informational Disclosures' },
};

export const PageTransitionLoader: React.FC = () => {
  const location = useLocation();
  const isFirstMount = useRef<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  // Trigger loading screen only on client-side route transitions (never block initial FCP/LCP)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    // Detect search engine bots / crawlers (AdSense, Googlebot, etc.) and skip loader immediately
    if (
      typeof navigator !== 'undefined' &&
      /bot|crawler|spider|crawling|google|mediapartners|adsbot|bingbot|slurp/i.test(navigator.userAgent)
    ) {
      setIsLoading(false);
      setProgress(100);
      return;
    }

    setIsLoading(true);
    setProgress(0);

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) {
          window.clearInterval(interval);
          return 100;
        }
        const jump = Math.floor(Math.random() * 25) + 18;
        return Math.min(prev + jump, 98);
      });
    }, 40);

    let closeTimer: number | undefined;
    const timer = window.setTimeout(() => {
      setProgress(100);
      closeTimer = window.setTimeout(() => {
        setIsLoading(false);
      }, 140);
    }, 340);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
      if (closeTimer !== undefined) window.clearTimeout(closeTimer);
    };
  }, [location.pathname]);

  if (!isLoading) {
    return null;
  }

  const routeInfo = ROUTE_LABELS[location.pathname] || {
    title: 'Loading Page...',
    subtitle: 'Preparing Secure Digital Experience',
  };

  return (
    <div
      key="page-preloader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030A16]/92 backdrop-blur-xl select-none pointer-events-auto transition-opacity duration-200"
    >
      <div className="relative flex flex-col items-center text-center px-6 max-w-md w-full">
        {/* Spinning Neural Synapse Ring */}
        <div className="relative mb-6 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#38A8FF]/40 border-t-[#38A8FF] animate-[spin_3s_linear_infinite]" />
          <div className="absolute w-14 h-14 rounded-full border border-dashed border-[#48D8FF]/50 border-b-[#48D8FF] animate-[spin_2s_linear_infinite_reverse]" />
          <div className="absolute w-8 h-8 rounded-full bg-gradient-to-tr from-[#0066CC] to-[#38A8FF] flex items-center justify-center shadow-[0_0_16px_rgba(56,168,255,0.6)]">
            <Cpu className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Page Title & Status */}
        <div className="space-y-1.5 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-[11px] font-bold text-[#48D8FF] uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Loading Page</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-md">
            {routeInfo.title}
          </h3>
          <p className="text-xs text-slate-300 max-w-xs mx-auto">
            {routeInfo.subtitle}
          </p>
        </div>

        {/* Linear Progress Bar */}
        <div className="w-full max-w-xs space-y-2">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/15">
            <div
              className="h-full bg-gradient-to-r from-[#0066CC] via-[#38A8FF] to-[#48D8FF] rounded-full shadow-[0_0_10px_rgba(56,168,255,0.7)] transition-transform duration-100 origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Verified Connection</span>
            </span>
            <span className="text-[#38A8FF] font-bold">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
