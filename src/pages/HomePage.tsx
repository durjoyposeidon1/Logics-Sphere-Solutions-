import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FixedBackgroundVideo } from '../components/FixedBackgroundVideo';
import { HeroSection } from '../components/HeroSection';
import { TrustSection } from '../components/TrustSection';
import { ServicesSection } from '../components/ServicesSection';
import { WhyUsSection } from '../components/WhyUsSection';
import { IndustriesSection } from '../components/IndustriesSection';
import { WhatWeAchieveSection } from '../components/WhatWeAchieveSection';
import { ProcessSection } from '../components/ProcessSection';
import { PerformanceSection } from '../components/PerformanceSection';
import { AboutSection } from '../components/AboutSection';
import { FreeConsultationSection } from '../components/FreeConsultationSection';
import { ContactSection } from '../components/ContactSection';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { ServiceId } from '../types';
import { ArrowRight, Sparkles, Code2, Zap, Search, ShieldCheck } from 'lucide-react';

interface HomePageProps {
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenConsultation,
}) => {
  const navigate = useNavigate();

  const handleSelectService = (serviceId: ServiceId) => {
    navigate(`/services?service=${serviceId}`);
  };

  const handleSelectObjective = (objectiveTitle: string, defaultService: ServiceId) => {
    navigate(`/contact?service=${defaultService}&objective=${encodeURIComponent(objectiveTitle)}`);
  };

  const handleConsultIndustry = (industryName: string) => {
    navigate(`/industries?industry=${encodeURIComponent(industryName)}`);
  };

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-hidden">
      {/* 
        1. FIXED FULLSCREEN BACKGROUND VIDEO LAYER
        Pinned to the viewport (z-0) — will NOT scroll away. 
        Video stays continuously fixed and playing while texts scroll over it.
      */}
      <FixedBackgroundVideo />

      {/* 
        2. TRANSPARENT SCROLLING CONTENT LAYER (z-10)
        All text, cards, and sections float transparently over the video.
      */}
      <div className="relative z-10 bg-transparent">
        {/* 1. Hero Section (Fully Transparent) */}
        <HeroSection
          onOpenConsultation={onOpenConsultation}
          onExploreServices={() => navigate('/services')}
        />

        {/* 2. Trust Badges (Translucent Dark Glass) */}
        <TrustSection />

        {/* 3. Core Services Section with "View All Services Page" Link */}
        <div className="relative">
          <ServicesSection onSelectService={handleSelectService} />
          
          {/* Banner to Explore Full Services Hub */}
          <div className="relative z-10 bg-transparent pb-12 -mt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl bg-[#0A1F3D]/80 backdrop-blur-xl text-white border border-[#38A8FF]/25 shadow-xl max-w-3xl mx-auto metallic-sheen">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-[#38A8FF]/20 border border-[#38A8FF]/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#48D8FF]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Need a customized multi-channel growth system?</h4>
                    <p className="text-xs text-slate-300">Compare deliverables, pricing timelines, and ROI forecasts on our dedicated services page.</p>
                  </div>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38A8FF] hover:bg-[#48D8FF] text-[#061426] font-bold text-xs shrink-0 transition-all shadow-md shadow-[#38A8FF]/20 cursor-pointer"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Why LogicSphere Solutions */}
        <WhyUsSection />

        {/* 5. What We Can Help You Achieve */}
        <WhatWeAchieveSection onSelectObjective={handleSelectObjective} />

        {/* 5.5 Free SEO Audit Tool Homepage Section */}
        <div className="relative z-10 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl p-8 sm:p-10 lg:p-12 bg-gradient-to-r from-[#0D2A4A]/90 via-[#061426]/95 to-[#0D2A4A]/90 backdrop-blur-xl border border-[#38A8FF]/30 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
                <div className="space-y-4 max-w-2xl text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38A8FF]/10 text-[#38A8FF] border border-[#38A8FF]/25 text-xs font-bold tracking-wide uppercase">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Free SEO Diagnostic Suite</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    Free SEO Audit Tool
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Analyze your website, discover SEO issues, and get actionable recommendations to improve your search visibility.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 pt-1">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Multi-Page Crawler</span>
                    <span>·</span>
                    <span className="flex items-center gap-1.5"><Code2 className="w-4 h-4 text-[#38A8FF]" /> Instant Copy-Paste Code Fixes</span>
                    <span>·</span>
                    <span>No Signup Required</span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <Link
                    to="/seo-tools/audit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-all shadow-lg hover:shadow-[#38A8FF]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    <span>Start Free SEO Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/seo-tools"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-slate-700 bg-[#061426] text-slate-200 hover:text-white hover:border-[#38A8FF] font-semibold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Explore SEO Tools</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Structured Growth Process Timeline with Framer Motion Reveal */}
        <div className="relative">
          <ProcessSection />
          <div className="bg-transparent pb-12 -mt-8 text-center">
            <Link
              to="/process"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A1F3D]/70 backdrop-blur-xl border border-[#38A8FF]/20 text-sm font-bold text-white hover:bg-[#0A1F3D] hover:border-[#38A8FF]/50 transition-all shadow-lg shadow-black/30"
            >
              <span>Explore Complete 5-Phase Methodology & Milestones</span>
              <ArrowRight className="w-4 h-4 text-[#38A8FF]" />
            </Link>
          </div>
        </div>

        {/* 7. Industries We Serve (with link to dedicated page) */}
        <div className="relative">
          <IndustriesSection onConsultIndustry={handleConsultIndustry} />
          <div className="bg-transparent pb-12 -mt-4 text-center">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#38A8FF] hover:text-[#48D8FF] transition-colors px-4 py-2 rounded-xl bg-[#061426]/70 backdrop-blur-xl border border-[#38A8FF]/20"
            >
              <span>Explore all industry-specific playbooks & benchmarks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 8. Results & Performance Highlights */}
        <div className="relative">
          <PerformanceSection />
          <div className="bg-transparent pb-12 -mt-4 text-center">
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A1F3D]/70 backdrop-blur-xl border border-[#38A8FF]/20 text-sm font-bold text-white hover:bg-[#0A1F3D] hover:border-[#38A8FF]/50 transition-all shadow-lg shadow-black/30"
            >
              <span>Read Detailed Case Studies & Growth Metrics</span>
              <ArrowRight className="w-4 h-4 text-[#38A8FF]" />
            </Link>
          </div>
        </div>

        {/* 9. Interactive Framer Motion Client Testimonial Carousel */}
        <div className="relative">
          <TestimonialCarousel onOpenConsultation={onOpenConsultation} />
        </div>

        {/* 10. About Section featuring Founder & CEO Shantono Mitra */}
        <div className="relative">
          <AboutSection onLearnMoreClick={onOpenConsultation} />
          <div className="bg-transparent pb-12 -mt-8 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#38A8FF] hover:text-[#48D8FF] transition-colors px-4 py-2 rounded-xl bg-[#061426]/70 backdrop-blur-xl border border-[#38A8FF]/20"
            >
              <span>Read complete agency mission, values & leadership manifesto</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 10. Free Consultation Section */}
        <FreeConsultationSection
          onBookConsultation={onOpenConsultation}
          onMessageUs={() => {
            window.open(
              'https://wa.me/8801618921651?text=Hi%20LogicSphere%20Solutions,%20I%20would%20like%20to%20discuss%20a%20digital%20growth%20strategy.',
              '_blank'
            );
          }}
        />

        {/* 11. Contact Section with Real-Time Cloud Persistence */}
        <ContactSection
          selectedServicePreset="lead-generation"
          objectivePreset=""
        />
      </div>
    </div>
  );
};
