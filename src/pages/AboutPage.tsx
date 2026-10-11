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
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface AboutPageProps {
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultation }) => {
  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">About & Leadership</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Leadership & Core Philosophy</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Built on Discipline. Driven by Verifiable Revenue.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              LogicSphere Solutions was founded to solve a pervasive problem in digital growth: agencies generating vanity traffic while clients struggle with unqualified leads and wasted ad spend.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Executive Leadership: Shantono Mitra</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2EA8FF]" />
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

      {/* 2. Embedded Official Leadership Profile Component (Includes Exact Portrait + Lightbox + Upload Feature) */}
      <AboutSection onLearnMoreClick={onOpenConsultation} />

      {/* 3. Core Agency Pillars & Guiding Values */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:border-[#2EA8FF]/50 transition-all hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#071A2F] mb-2">{principle.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{principle.desc}</p>
              </ScrollRevealCard>
            );
          })}
        </div>
      </section>

      {/* 4. Strategic Milestone Timeline */}
      <section className="py-16 bg-white border-y border-slate-200">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollRevealCard
              index={0}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-[#F7FAFC] border border-slate-200 hover:border-[#2EA8FF]/40 transition-colors shadow-sm"
            >
              <span className="text-xs font-mono font-bold text-[#0070F3] block mb-2">01. PRE-LAUNCH AUDIT</span>
              <h4 className="text-base font-bold text-[#071A2F] mb-2">Rigorous Competitive Intelligence</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Before writing a single ad, we reverse-engineer competitor keyword spending, top search queries, and demographic behaviors in your market.
              </p>
            </ScrollRevealCard>

            <ScrollRevealCard
              index={1}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-[#F7FAFC] border border-slate-200 hover:border-[#2EA8FF]/40 transition-colors shadow-sm"
            >
              <span className="text-xs font-mono font-bold text-[#0070F3] block mb-2">02. BESPOKE ASSETS</span>
              <h4 className="text-base font-bold text-[#071A2F] mb-2">Zero-Leak Landing Pages</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We build dedicated conversion landing pages with sub-second load times that isolate decision factors and maximize opt-in rates.
              </p>
            </ScrollRevealCard>

            <ScrollRevealCard
              index={2}
              animation="scaleIn"
              className="p-6 rounded-2xl bg-[#F7FAFC] border border-slate-200 hover:border-[#2EA8FF]/40 transition-colors shadow-sm"
            >
              <span className="text-xs font-mono font-bold text-[#0070F3] block mb-2">03. CONTINUOUS ITERATION</span>
              <h4 className="text-base font-bold text-[#071A2F] mb-2">Algorithmic Ad Optimization</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Weekly creative refreshes, audience refinement, and bid adjustments ensure your cost-per-lead consistently trends downward.
              </p>
            </ScrollRevealCard>
          </div>
        </div>
      </section>

      {/* 5. Direct Connect Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#071A2F] rounded-3xl p-8 sm:p-12 text-white border border-[#0D2A4A] shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-bold text-[#2EA8FF] uppercase tracking-wider block mb-2">Founder Strategy Session</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Speak Directly with Shantono Mitra
            </h3>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Want a candid assessment of your digital advertising opportunities? Reserve a private strategy consultation to examine your numbers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-md cursor-pointer"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/10 transition-colors"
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
