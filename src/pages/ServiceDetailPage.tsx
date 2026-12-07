import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { DETAILED_SERVICES } from '../data/servicesData';
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  HelpCircle,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Target,
  Search,
  Share2,
  Code2,
  MessagesSquare,
  TrendingUp,
  Globe,
  Clock,
  BookOpen,
  Layers,
  BarChart3,
  Cpu
} from 'lucide-react';

interface ServiceDetailPageProps {
  onOpenConsultation: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenConsultation }) => {
  const { serviceId } = useParams<{ serviceId: string }>();

  if (!serviceId || !DETAILED_SERVICES[serviceId]) {
    // If not found in detailed services, redirect to main services hub
    return <Navigate to="/services" replace />;
  }

  const service = DETAILED_SERVICES[serviceId];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Search': return Search;
      case 'Share2': return Share2;
      case 'Target': return Target;
      case 'Code2': return Code2;
      case 'MessagesSquare': return MessagesSquare;
      case 'TrendingUp': return TrendingUp;
      case 'Globe': return Globe;
      case 'Cpu': return Cpu;
      default: return Sparkles;
    }
  };

  const Icon = getIcon(service.iconName);

  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726]">
      {/* 1. Hero Header Banner */}
      <section className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-16 lg:py-20 border-b border-[#0D2A4A] relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EA8FF]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0070F3]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <Link to="/services" className="hover:text-[#2EA8FF] transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF] font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4 shadow-sm">
                <Icon className="w-3.5 h-3.5" />
                <span>{service.category} • {service.badge}</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                {service.title}
              </h1>

              <p className="text-lg text-[#2EA8FF] font-semibold mb-4">
                {service.tagline}
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-3xl">
                {service.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-lg shadow-blue-500/25 cursor-pointer transform hover:-translate-y-0.5"
                >
                  <span>Request Free Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/8801618921651?text=${encodeURIComponent(`Hi LogicSphere Solutions, I am inquiring about your ${service.title} service.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors border border-white/15"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Inquiries</span>
                </a>
              </div>
            </div>

            {/* Right Card: Quick Metric Snapshot */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Performance Benchmark
              </span>
              <div className="grid grid-cols-2 gap-4">
                {service.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#071A2F]/80 p-4 rounded-2xl border border-white/10">
                    <span className="block text-2xl font-black text-[#2EA8FF]">{m.value}</span>
                    <span className="text-xs text-slate-300">{m.label}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2EA8FF] shrink-0" />
                <span>Typical Deployment: <strong className="text-white">{service.timeline}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ideal For Audience Match Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0070F3] flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0070F3] block">Who This Service Serves:</span>
              <p className="text-sm font-semibold text-slate-800 leading-snug mt-0.5">
                {service.targetAudience}
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0070F3] hover:text-blue-700 whitespace-nowrap"
          >
            <span>Verify Eligibility</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 3. Deliverables Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3]" />
            <span>Scope & Concrete Deliverables</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight mb-3">
            What You Receive With {service.title}
          </h2>
          <p className="text-sm text-slate-600">
            Every deliverable is documented, verified, and aligned with measurable acquisition targets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.deliverables.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:border-[#2EA8FF]/50 transition-all hover:shadow-md flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-sm mt-0.5">
                ✓
              </div>
              <div>
                <h3 className="text-base font-bold text-[#071A2F] mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Methodology Workflow Steps */}
      <section className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-3">
              <Layers className="w-3.5 h-3.5 text-[#0070F3]" />
              <span>Execution Protocol</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight mb-3">
              Our 4-Stage Execution Methodology
            </h2>
            <p className="text-sm text-slate-600">
              How we take your campaign from initial research to compounding revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.processSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F7FAFC] border border-slate-200 hover:border-[#2EA8FF]/40 transition-colors shadow-sm relative"
              >
                <span className="text-2xl font-black font-mono text-[#2EA8FF] block mb-2">{step.step}</span>
                <h3 className="text-base font-bold text-[#071A2F] mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Stack Bar */}
          <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Zap className="w-4 h-4 text-[#0070F3]" />
              <span>Technology & Platform Ecosystem:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A2F]/5 border border-[#071A2F]/10 text-xs font-bold uppercase tracking-wider text-[#071A2F] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#0070F3]" />
            <span>Service Clarity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A2F] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {service.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-[#071A2F] mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Related Resources & Educational Guides */}
      {service.relatedArticles && service.relatedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-[#0070F3]" />
              <h3 className="text-lg font-bold text-[#071A2F]">Related In-Depth Articles & Guides</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.relatedArticles.map((art, idx) => (
                <Link
                  key={idx}
                  to={`/blog/${art.slug}`}
                  className="p-4 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-200 transition-all flex items-center justify-between group"
                >
                  <span className="text-sm font-bold text-slate-800 group-hover:text-[#0070F3] transition-colors">
                    {art.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0070F3] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Bottom Conversion Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gradient-to-r from-[#071A2F] via-[#0D2A4A] to-[#071A2F] rounded-3xl p-8 sm:p-12 text-white text-center border border-[#0D2A4A] shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Ready to Accelerate Growth With {service.title}?
          </h3>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8">
            Schedule a free 30-minute strategic consultation with Shantono Mitra. We will examine your target audience, analyze competitor spend, and outline a custom acquisition plan.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-extrabold text-sm transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/15"
            >
              <span>View All 8 Capabilities</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
