import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Cpu, ShieldCheck } from 'lucide-react';
import { LogicSphereLogo } from './LogicSphereLogo';

const ROUTE_LABELS: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'LogicSphere Solutions', subtitle: 'Performance Digital Marketing & Technology' },
  '/services': { title: 'Growth Services & Solutions', subtitle: 'Google Ads, Meta Ads & Conversion Web Dev' },
  '/about': { title: 'About Us & Leadership', subtitle: 'Our ROI-First Philosophy & Verified Story' },
  '/case-studies': { title: 'Verified Client Case Studies', subtitle: '2.8x Average ROAS & Live Benchmarks' },
  '/industries': { title: 'Industry Growth Playbooks', subtitle: 'Specialized Enterprise Solutions' },
  '/process': { title: '5-Stage Growth Methodology', subtitle: 'From Strategic Forensic Audit to Scale' },
  '/contact': { title: 'Strategic Inquiries & Audit', subtitle: 'Direct 1-on-1 Growth Consultation' },
  '/blog': { title: 'Resources & Insights', subtitle: 'Media Buying & Web Engineering Guides' },
  '/resources': { title: 'Resources & Insights', subtitle: 'Media Buying & Web Engineering Guides' },
  '/seo-tools': { title: 'Free SEO Diagnostic Suite', subtitle: 'Multi-Page Site Crawler & Schema Tools' },
  '/seo-tools/audit': { title: 'Free SEO Diagnostic Crawler', subtitle: 'Full Multi-Page Website Inspection' },
  '/dashboard': { title: 'Admin & Operations Portal', subtitle: 'Live Client Pipeline & Lead Database' },
  '/admin': { title: 'Admin & Operations Portal', subtitle: 'Live Client Pipeline & Lead Database' },
  '/privacy-policy': { title: 'Privacy Policy', subtitle: 'Data Governance & Protection Policies' },
  '/terms': { title: 'Terms of Service', subtitle: 'Client Engagement & Performance Terms' },
};

export const PageTransitionLoader: React.FC = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // Trigger loading screen on route changes
  useEffect(() => {
    // Detect search engine bots / crawlers (AdSense, Googlebot, etc.) and skip loader immediately
    if (typeof navigator !== 'undefined' && /bot|crawler|spider|crawling|google|mediapartners|adsbot|bingbot|slurp/i.test(navigator.userAgent)) {
      setIsLoading(false);
      setProgress(100);
      return;
    }

    setIsLoading(true);
    setProgress(0);

    // Smooth incremental progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) {
          clearInterval(interval);
          return 100;
        }
        const jump = Math.floor(Math.random() * 22) + 14;
        return Math.min(prev + jump, 98);
      });
    }, 45);

    // Complete loading after ~480ms
    const timer = setTimeout(() => {
      setProgress(100);
      const closeTimer = setTimeout(() => {
        setIsLoading(false);
      }, 160);
      return () => clearTimeout(closeTimer);
    }, 480);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [location.pathname]);

  const routeInfo = ROUTE_LABELS[location.pathname] || {
    title: 'Loading Page...',
    subtitle: 'Preparing Secure Digital Experience',
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-preloader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030A16]/92 backdrop-blur-xl select-none pointer-events-auto"
        >
          {/* Ambient Glow Orbs */}
          <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-[#38A8FF]/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/3 -right-20 w-80 h-80 rounded-full bg-[#48D8FF]/15 blur-3xl pointer-events-none" />

          {/* Center Brand / Neural Pulse Box */}
          <div className="relative flex flex-col items-center text-center px-6 max-w-md w-full">
            {/* Spinning & Pulsing Neural Synapse Ring */}
            <div className="relative mb-6 flex items-center justify-center">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 rounded-full border-2 border-dashed border-[#38A8FF]/40 border-t-[#38A8FF]"
              />

              {/* Inner counter-rotating ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute w-14 h-14 rounded-full border border-dashed border-[#48D8FF]/50 border-b-[#48D8FF]"
              />

              {/* Pulsing Central Core */}
              <motion.div
                animate={{ scale: [0.92, 1.08, 0.92] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-8 h-8 rounded-full bg-gradient-to-tr from-[#0066CC] to-[#38A8FF] flex items-center justify-center shadow-[0_0_16px_rgba(56,168,255,0.6)]"
              >
                <Cpu className="w-4 h-4 text-white" />
              </motion.div>
            </div>

            {/* Page Title & Status */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="space-y-1.5 mb-6"
            >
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
            </motion.div>

            {/* Glowing Linear Progress Bar */}
            <div className="w-full max-w-xs space-y-2">
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/15">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#0066CC] via-[#38A8FF] to-[#48D8FF] rounded-full shadow-[0_0_10px_rgba(56,168,255,0.7)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};
