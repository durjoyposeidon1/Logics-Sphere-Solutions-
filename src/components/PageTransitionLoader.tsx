import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Cpu, ShieldCheck } from 'lucide-react';
import { LogicSphereLogo } from './LogicSphereLogo';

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
        const jump = Math.floor(Math.random() * 25) + 18;
        return Math.min(prev + jump, 98);
      });
    }, 40);

    // Complete loading after ~380ms
    const timer = setTimeout(() => {
      setProgress(100);
      const closeTimer = setTimeout(() => {
        setIsLoading(false);
      }, 140);
      return () => clearTimeout(closeTimer);
    }, 380);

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
