import React from 'react';
import { Link } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { ScrollRevealHeading, ScrollRevealCard } from '../components/animations';
import {
  ChevronRight,
  ShieldCheck,
  Award,
  TrendingUp,
  Target,
  Sparkles,
  Users,
  Compass,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface AboutPageProps {
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultation }) => {
  return (
    <div className="pt-24 pb-20 bg-transparent text-white min-h-screen">
      
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-transparent text-white py-14 lg:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#38A8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-[#38A8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#38A8FF]">About & Leadership</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold text-[#48D8FF] uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Leadership & Core Philosophy</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 drop-shadow-md"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Built on Discipline. Driven by Verifiable Revenue.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6 drop-shadow-sm">
              LogicSphere Solutions was founded to solve a pervasive problem in digital growth: agencies generating vanity traffic while clients struggle with unqualified leads and wasted ad spend.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Executive Leadership: Shantono Mitra</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38A8FF]" />
                <span>Data-Driven Client Acquisition</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified Cloud Infrastructure</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Embedded Official Leadership Profile Component */}
      <AboutSection onLearnMoreClick={onOpenConsultation} />

      {/* 3. Core Agency Pillars & Guiding Values */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        <ScrollRevealHeading
          badge="Our Guiding Principles"
          badgeIcon={Compass}
          title="The Principles Behind Every Campaign We Run"
          highlightWords={['Principles', 'Campaign']}
          description="Every decision from keyword bids to landing page copy is governed by four non-negotiable standards."
          align="center"
          threshold={0.2}
          showAccentLine={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {[
            {
              icon: Target,
              title: 'Intent Over Volume',
              desc: 'Ten highly qualified inquiries from ready-to-buy decision-makers are worth more than ten thousand accidental clicks.',
            },
            {
              icon: Lock,
              title: 'Telemetry & Attribution',
              desc: 'We never guess where leads come from. We engineer server-side tracking, GTM triggers, and CRM handshakes for 100% clarity.',
            },
            {
              icon: TrendingUp,
              title: 'Financial Accountability',
              desc: 'We treat our clients’ ad budget with the discipline of an investment portfolio, cutting losing tests quickly and scaling winners.',
            },
            {
              icon: Users,
              title: 'Founder Direct Access',
              desc: 'You never get passed to an unvetted intern. You collaborate directly with senior strategists who know your business inside and out.',
            },
          ].map((principle, idx) => {
            const Icon = principle.icon;
            return (
              <ScrollRevealCard
                key={idx}
                index={idx}
                staggerStep={0.08}
                animation="slideUp"
                hoverLift={true}
                className="bg-transparent p-7 rounded-2xl border border-white/15 backdrop-blur-[2px] shadow-sm hover:border-[#38A8FF]/50 transition-all hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 drop-shadow-sm">{principle.title}</h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{principle.desc}</p>
              </ScrollRevealCard>
            );
          })}
        </div>
      </section>

      {/* 4. Strategic Milestone Framework */}
      <section className="py-16 bg-transparent border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollRevealHeading
            badge="Execution Framework"
            badgeIcon={ShieldCheck}
            title="Why Ambitious Businesses Partner With LogicSphere"
            highlightWords={['Ambitious', 'Partner', 'LogicSphere']}
            description="We eliminate the friction between sales and marketing by engineering systems that deliver warmed-up leads straight to your calendar."
            align="center"
            threshold={0.2}
            showAccentLine={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <ScrollRevealCard
              index={0}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/40 transition-colors shadow-sm backdrop-blur-[2px]"
            >
              <span className="text-xs font-mono font-bold text-[#48D8FF] block mb-2">01. PRE-LAUNCH AUDIT</span>
              <h4 className="text-base font-bold text-white mb-2 drop-shadow-sm">Rigorous Competitive Intelligence</h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Before writing a single ad, we reverse-engineer competitor keyword spending, top search queries, and demographic behaviors in your market.
              </p>
            </ScrollRevealCard>

            <ScrollRevealCard
              index={1}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/40 transition-colors shadow-sm backdrop-blur-[2px]"
            >
              <span className="text-xs font-mono font-bold text-[#48D8FF] block mb-2">02. BESPOKE ASSETS</span>
              <h4 className="text-base font-bold text-white mb-2 drop-shadow-sm">Zero-Leak Landing Pages</h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                We build dedicated conversion landing pages with sub-second load times that isolate decision factors and maximize opt-in rates.
              </p>
            </ScrollRevealCard>

            <ScrollRevealCard
              index={2}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/40 transition-colors shadow-sm backdrop-blur-[2px]"
            >
              <span className="text-xs font-mono font-bold text-[#48D8FF] block mb-2">03. CONTINUOUS ITERATION</span>
              <h4 className="text-base font-bold text-white mb-2 drop-shadow-sm">Algorithmic Ad Optimization</h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Weekly creative refreshes, audience refinement, and bid adjustments ensure your cost-per-lead consistently trends downward.
              </p>
            </ScrollRevealCard>
          </div>
        </div>
      </section>

      {/* 4B. Editorial Policy & Content Verification Standards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl p-7 sm:p-10 border border-white/15 bg-[#061426]/65 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Editorial Policy &amp; Publisher Standards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            How We Author, Review &amp; Maintain Our Content
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed mb-4 max-w-3xl">
            Every guide, technical checklist, and financial calculation tool published on LogicSphere Solutions is authored by Founder &amp; CEO Shantono Mitra and reviewed against current Google Search Central documentation, Google Ads and Meta Conversions API engineering specs, and production relational database practices.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-200 pt-2">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <strong className="text-white block mb-1">Primary Technical Accuracy</strong>
              Articles undergo periodic updates as ad attribution protocols, Core Web Vitals metrics, and software architectures evolve.
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <strong className="text-white block mb-1">Zero Fabricated Claims</strong>
              We never publish invented client reviews, unverifiable dollar guarantees, or automated thin content.
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <strong className="text-white block mb-1">Ad Independence</strong>
              Editorial guides and interactive calculators remain strictly independent from automated Google AdSense programmatic ads.
            </div>
          </div>
        </div>
      </section>

      {/* 5. Direct Connect Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-transparent rounded-3xl p-8 sm:p-12 text-white border border-white/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-[3px]">
          <div>
            <span className="text-xs font-bold text-[#38A8FF] uppercase tracking-wider block mb-2">Founder Strategy Session</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 drop-shadow-md">
              Speak Directly with Shantono Mitra
            </h3>
            <p className="text-sm text-slate-200 max-w-xl leading-relaxed drop-shadow-sm">
              Want a candid assessment of your digital advertising opportunities? Reserve a private strategy consultation to examine your numbers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-extrabold text-sm transition-all shadow-md cursor-pointer"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
