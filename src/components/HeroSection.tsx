import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Mail } from 'lucide-react';
import { HeroCinematic3DVisual } from './HeroCinematic3DVisual';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onExploreServices,
}) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-16 md:pt-32 md:pb-24 bg-transparent text-slate-900 dark:text-white z-10 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Primary Value Proposition & Conversion CTAs (Immediate FCP/LCP) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <p className="text-xs sm:text-sm font-semibold text-[#0066CC] dark:text-[#38A8FF] mb-3 tracking-wide">
              LogicSphere Solutions <span aria-hidden="true">·</span> Where Logic Meets Digital Growth.
            </p>

            <h1
              id="hero-heading"
              className="font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-5"
              style={{
                fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(2.2rem, 4.2vw, 3.55rem)',
                textWrap: 'balance',
              }}
            >
              Digital Solutions That Drive{' '}
              <span className="text-[#0066CC] dark:text-[#38A8FF]">
                Real Business Growth
              </span>
            </h1>

            <p className="mb-7 max-w-2xl text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
              We help businesses across the USA, UK, Canada, Bangladesh, and all over the world
              attract customers, generate qualified leads, and grow online through strategic digital
              marketing and high-performance web development.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
              <button
                id="hero-consultation-btn"
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white bg-[#0066CC] hover:bg-[#0052A3] dark:bg-[#0066CC] dark:hover:bg-[#197FE6] shadow-lg shadow-[#0066CC]/25 transition-all duration-150 cursor-pointer text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38A8FF]"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                id="hero-explore-services-btn"
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-white bg-white/90 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-300 dark:border-white/25 hover:border-[#0066CC] dark:hover:border-[#38A8FF] transition-all duration-150 cursor-pointer text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38A8FF]"
              >
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Direct Contact Line for Immediate Buyer Action */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-9">
              <a
                id="hero-whatsapp-link"
                href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20book%20a%20free%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400 hover:underline min-h-[40px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: +880 1618-921651</span>
              </a>
              <span className="text-slate-400 dark:text-slate-600 hidden sm:inline" aria-hidden="true">·</span>
              <a
                href="mailto:Shantonu.mitra9@gmail.com"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200 hover:text-[#0066CC] dark:hover:text-[#38A8FF] hover:underline min-h-[40px]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Shantonu.mitra9@gmail.com</span>
              </a>
            </div>

            {/* Verified Operational Commitments (Zero Fabricated Numbers) */}
            <div className="pt-6 border-t border-slate-200 dark:border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
              <div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  100% Client Ownership
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  You keep full control of ad accounts, analytics, and code.
                </p>
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Senior-Led Execution
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Direct strategy &amp; weekly reviews with Shantono Mitra.
                </p>
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold text-[#0066CC] dark:text-[#38A8FF]">
                  USA · UK · CA · Worldwide
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Campaigns &amp; websites built for clients all over the world.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Growth System Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroCinematic3DVisual
              activeStageIndex={activeStage}
              onSelectStage={(idx) => setActiveStage(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
