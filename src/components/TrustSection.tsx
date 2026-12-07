import React from 'react';
import { Compass, Code2, ShieldCheck } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const pillars = [
    {
      step: '01',
      title: 'Strategy Before Ad Spend',
      tag: 'Market Alignment',
      icon: Compass,
      description:
        'We audit your buyer intent, unit economics, and competitor positioning before launching campaigns so budgets focus on qualified prospects.',
    },
    {
      step: '02',
      title: 'Conversion-First Web Architecture',
      tag: 'Web Engineering',
      icon: Code2,
      description:
        'Fast, mobile-responsive websites and focused landing pages guide visitors clearly from search click to consultation or WhatsApp inquiry.',
    },
    {
      step: '03',
      title: 'Server-Side Tracking & Clarity',
      tag: 'Clean Attribution',
      icon: ShieldCheck,
      description:
        'Clean GA4 events, Meta Conversions API setup, and structured weekly reporting connect marketing activity directly to real inquiries.',
    },
  ];

  return (
    <section
      id="partner"
      aria-labelledby="value-prop-heading"
      className="relative z-10 py-16 sm:py-20 bg-white/85 dark:bg-[#061426]/65 backdrop-blur-sm border-y border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-2">
            Trusted Business Solutions
          </p>
          <h2
            id="value-prop-heading"
            className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
          >
            Connecting Marketing Demand With High-Converting Websites
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Running ads to a slow website or building a website without targeted traffic wastes
            budget. LogicSphere Solutions unites performance marketing, technical SEO, and fast
            web engineering under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="p-7 rounded-2xl bg-slate-50/90 dark:bg-[#0A1F3D]/70 border border-slate-200 dark:border-white/15 hover:border-[#0066CC]/50 dark:hover:border-[#38A8FF]/50 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#0066CC]/10 dark:bg-[#38A8FF]/15 border border-[#0066CC]/25 dark:border-[#38A8FF]/30 flex items-center justify-center text-[#0066CC] dark:text-[#38A8FF]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.step} <span aria-hidden="true">·</span> {item.tag}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold text-slate-900 dark:text-white mb-2.5"
                    style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
