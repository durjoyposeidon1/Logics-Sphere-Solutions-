import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { TrustSection } from '../components/TrustSection';
import {
  ArrowRight,
  Sparkles,
  Search,
  Share2,
  Code2,
  TrendingUp,
  Target,
  BarChart3,
  Layers,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Building2,
  FileText,
  UserCheck,
  Send,
  MessageSquare,
  Cpu
} from 'lucide-react';

interface HomePageProps {
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-hidden">
      {/* 
        Transparent scrolling content layer (z-10)
        The fixed Neural Network video sits persistently in the background from App.tsx.
      */}
      <div className="relative z-10 bg-transparent">
        {/* 1. Hero Section (Fully Transparent Glass Aesthetic) */}
        <HeroSection
          onOpenConsultation={onOpenConsultation}
          onExploreServices={() => navigate('/services')}
        />

        {/* 2. Trust Badges & Tech Certifications */}
        <TrustSection />

        {/* 3. Core Growth Services Preview (Gateway to Dedicated /services Page) */}
        <section className="py-16 sm:py-20 relative bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 text-[#38A8FF] border border-[#38A8FF]/30 text-xs font-bold tracking-wide uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Core Disciplines</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                Engineered for High-ROAS Client Acquisition
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed drop-shadow-sm">
                We combine performance media buying, algorithmic targeting, and custom conversion web development into unified, scalable growth systems.
              </p>
            </div>

            {/* 4 Feature Solution Cards (Transparent glass over background video) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1: Google Ads */}
              <div className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px]">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-5 group-hover:scale-105 transition-transform">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-1">
                    High-Intent Search
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 drop-shadow-sm">
                    Google Ads & PPC
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4">
                    Capture in-market buyers with negative keyword sculpting, Single-Theme Ad Groups, and automated Smart Bidding.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-slate-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Zero ad spend waste filtering</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Server-side GA4 telemetry</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services?service=google-ads"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors"
                >
                  <span>Explore Google Ads</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Card 2: Meta Ads */}
              <div className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px]">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-5 group-hover:scale-105 transition-transform">
                    <Share2 className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-1">
                    Paid Social Scaling
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 drop-shadow-sm">
                    Meta Ads (FB & IG)
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4">
                    Generate qualified demand through hook-driven creative testing, custom lookalikes, and Meta Conversions API (CAPI).
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-slate-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Server-side CAPI tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Hook-retain-convert creatives</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services?service=meta-ads"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors"
                >
                  <span>Explore Meta Ads</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Card 3: Custom Web Engineering */}
              <div className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px]">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-5 group-hover:scale-105 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-1">
                    Conversion Architecture
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 drop-shadow-sm">
                    Conversion Web Dev
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4">
                    Bespoke, lightning-fast landing funnels built with modern web technologies and engineered to turn traffic into paying clients.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-slate-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Sub-second page load times</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Direct CRM & WhatsApp funnels</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services?service=web-development"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors"
                >
                  <span>Explore Web Dev</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Card 4: Technical SEO */}
              <div className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px]">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-5 group-hover:scale-105 transition-transform">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-1">
                    Organic Authority
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 drop-shadow-sm">
                    Search Engine (SEO)
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4">
                    Schema architecture, Core Web Vitals optimization, and keyword clustering to dominate search engine results pages.
                  </p>
                  <ul className="space-y-2 mb-6 text-xs text-slate-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Rich snippet JSON-LD schemas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Core Web Vitals green scores</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/services?service=seo"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors"
                >
                  <span>Explore SEO</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Card 5: Software Development & ERP/POS */}
              <div className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px] md:col-span-2 lg:col-span-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] group-hover:scale-105 transition-transform">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase">
                          Custom Enterprise Architecture
                        </div>
                        <h3 className="text-xl font-bold text-white drop-shadow-sm">
                          Software Development & ERP/POS Solutions
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed mb-4">
                      Tailor-made business automation software: Business Management, Inventory & Stock, POS & Billing, Accounting Systems, Custom CRM/ERP, HR & Payroll, and School/Hospital Management.
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-slate-200">
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Business Management</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Inventory & Stock</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">POS & Billing</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Accounting & Tax</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Custom CRM / ERP</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">HR & Biometrics</span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">School & Hospital</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between h-full pt-4 lg:pt-0 lg:border-l lg:border-white/10 lg:pl-6">
                    <div className="space-y-2 mb-4 text-xs text-slate-200">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Tailored multi-branch database architecture</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Offline POS & thermal printer hardware ready</span>
                      </div>
                    </div>
                    <Link
                      to="/services/software-development"
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-bold text-[#38A8FF] group-hover:text-[#48D8FF] transition-colors"
                    >
                      <span>Explore Software Development & Modules</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Gateway Link to Dedicated Services Page */}
            <div className="mt-12 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-all shadow-lg hover:shadow-[#38A8FF]/25 cursor-pointer"
              >
                <span>View All 8 Services & Full Deliverables</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Multi-Page Exploration Hub (Dedicated Page Gateways) */}
        <section className="py-16 relative bg-transparent border-t border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <span className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-2 block">
                  Dedicated Website Hubs
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
                  Explore Dedicated Pages & Resources
                </h2>
              </div>
              <p className="text-slate-200 text-sm max-w-md">
                Each section of LogicSphere Solutions is hosted on its own dedicated, in-depth page with full data, strategy, and tools.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Page 1: Case Studies */}
              <Link
                to="/case-studies"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    2.8x Avg ROAS
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  Case Studies & Proof
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Examine verifiable client data, cost-per-lead drops, and revenue scale across competitive enterprise campaigns.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Explore Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Page 2: 5-Stage Process */}
              <Link
                to="/process"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    5-Stage Framework
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  Our Growth Methodology
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Learn how our systematic roadmap—Think, Strategize, Execute, Optimize, and Scale—drives predictable client returns.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Explore Process Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Page 3: Industries We Serve */}
              <Link
                to="/industries"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    6 Niches
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  Industry Playbooks
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Specialized acquisition playbooks for Real Estate, Healthcare, E-Commerce, B2B SaaS, and Local Professional Services.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Explore Industries</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Page 4: Free SEO Tools Suite */}
              <Link
                to="/seo-tools"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Free Web Suite
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  Free SEO Diagnostic Tools
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Instant multi-page site crawler, JSON-LD Schema Generator, PageSpeed Analyzer, and downloadable client audit reports.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Launch SEO Tools</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Page 5: About Us & Leadership */}
              <Link
                to="/about"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    Founder Bio
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  About Us & Leadership
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Meet Founder & CEO Shantono Mitra, learn our agency values, client acquisition philosophy, and verified credentials.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Read About Us</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              {/* Page 6: Articles & Growth Blog */}
              <Link
                to="/blog"
                className="p-6 rounded-2xl bg-transparent border border-white/15 hover:border-[#38A8FF]/60 transition-all duration-300 group backdrop-blur-[2px] block"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    8 Guides
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38A8FF] transition-colors drop-shadow-sm">
                  Resources & Growth Blog
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  In-depth articles comparing Google Ads vs Meta Ads, lead generation tactics, small business SEO, and landing page engineering.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38A8FF]">
                  <span>Read Articles</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Why Choose LogicSphere (Clean 3-Pillar Glass Section) */}
        <section className="py-16 sm:py-20 relative bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-2 block">
                The LogicSphere Advantage
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
                Why Growing Brands Choose Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-2xl bg-transparent border border-white/15 backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 drop-shadow-sm">
                  ROI-First Capital Allocation
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  We don't optimize for vanity impressions or empty clicks. Every dollar of ad budget is tied to qualified inquiries, booked appointments, and measurable customer acquisition.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-transparent border border-white/15 backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 drop-shadow-sm">
                  Server-Side Tracking Accuracy
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  With iOS 14.5+ privacy updates and ad blockers, client-side pixels lose up to 35% of conversion events. We build server-side Meta CAPI and GA4 architectures for 100% data fidelity.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-transparent border border-white/15 backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/40 flex items-center justify-center text-[#48D8FF] mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 drop-shadow-sm">
                  Transparent Weekly Dashboards
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  No confusing vanity reports or hidden ad markups. You get direct live access to Looker Studio dashboards tracking cost per lead, ROAS curves, and campaign velocity in real time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Client Testimonial Preview */}
        <section className="py-14 relative bg-transparent border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl p-8 sm:p-10 border border-white/15 bg-transparent backdrop-blur-[2px]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-base">★</span>
                    ))}
                    <span className="text-xs font-bold text-slate-200 ml-2">Verified Client Benchmark</span>
                  </div>
                  <blockquote className="text-lg sm:text-xl text-white font-medium italic leading-relaxed mb-6 drop-shadow-sm">
                    "LogicSphere restructured our entire Google Ads account and deployed custom landing pages in under 7 days. Our cost per qualified inquiry dropped by 42% while monthly lead volume doubled."
                  </blockquote>
                  <div>
                    <h4 className="text-base font-bold text-white">Director of Marketing</h4>
                    <p className="text-xs text-slate-300">Apex Properties & Luxury Developments</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 justify-center lg:items-end">
                  <div className="p-4 rounded-xl border border-white/15 bg-transparent text-center sm:text-left lg:text-right">
                    <span className="text-2xl font-black text-[#48D8FF] block">+140%</span>
                    <span className="text-xs text-slate-200">Growth in Booked Inquiries</span>
                  </div>
                  <div className="p-4 rounded-xl border border-white/15 bg-transparent text-center sm:text-left lg:text-right">
                    <span className="text-2xl font-black text-emerald-400 block">-42%</span>
                    <span className="text-xs text-slate-200">Reduction in Cost-Per-Lead</span>
                  </div>
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-all"
                  >
                    <span>Read All Client Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#38A8FF]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Action / Contact Gateway Section */}
        <section className="py-16 sm:py-24 relative bg-transparent">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl p-8 sm:p-12 border border-white/20 bg-transparent backdrop-blur-[3px] shadow-2xl">
              <span className="text-xs font-bold text-[#38A8FF] tracking-wider uppercase mb-3 block">
                Take The Next Step
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-md mb-4">
                Ready to Scale Your Acquisition Funnel?
              </h2>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 drop-shadow-sm">
                Request a complimentary 1-on-1 account audit with our digital growth team. We'll identify wasted spend and build a step-by-step roadmap for your business.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-all shadow-xl hover:shadow-[#38A8FF]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Free Strategy Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20a%20digital%20growth%20strategy."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp (+880 1618-921651)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
