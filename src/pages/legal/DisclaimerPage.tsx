import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ShieldCheck, ChevronRight, Info, CheckCircle2 } from 'lucide-react';

export const DisclaimerPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726] min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-14 sm:py-16 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Disclaimer</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Commercial & Regulatory Transparency</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Website & Performance Disclaimer
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Effective Date: March 15, 2026. This disclaimer outlines the scope, limitations, and informational nature of content, tools, and marketing benchmarks provided by LogicSphere Solutions.
          </p>
        </div>
      </section>

      {/* 2. Main Disclaimer Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-6 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">

          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>Important Notice:</strong> LogicSphere Solutions believes in authentic transparency. We never guarantee specific revenue amounts or guaranteed search rankings. Success in digital advertising and business growth depends on market viability, budget, and sales execution.
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              1. Marketing & Business Performance Disclaimer
            </h2>
            <p>
              Any performance metrics, case study numbers, return on ad spend (ROAS) figures, or lead volume statistics shared on this website or in our educational materials are based on historical campaign data, client scenarios, or strategic projections.
            </p>
            <p>
              <strong>Past performance is no guarantee of future results.</strong> Individual business outcomes vary widely based on numerous factors beyond our control, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>The quality, pricing, and market demand for the client’s products or services.</li>
              <li>The speed and sales skill of the client’s internal team in following up with inbound inquiries.</li>
              <li>Competitive auction pressure and cost-per-click fluctuations on Google Ads and Meta Ads.</li>
              <li>Macroeconomic conditions and regional consumer purchasing behavior.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              2. Informational & Educational Purpose Only
            </h2>
            <p>
              All articles, blog posts, video analyses, guides, and diagnostic tools on this website are provided strictly for <strong>general informational and educational purposes</strong>. Nothing published on this site constitutes professional legal, tax, financial, or accounting advice.
            </p>
            <p>
              Before making substantial commercial or capital commitments, you should consult with qualified legal and financial advisors appropriate to your jurisdiction.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              3. SEO Diagnostics & Free Tools Disclaimer
            </h2>
            <p>
              Our free tools—including the <strong>Website SEO Audit Tool</strong>, the <strong>Schema Markup Generator</strong>, and the <strong>PageSpeed & Core Web Vitals Analyzer</strong>—perform diagnostic scans against publicly accessible web standards and Google Lighthouse APIs.
            </p>
            <p>
              While engineered for accuracy and utility, these tools provide automated recommendations. Implementing suggested code modifications should always be reviewed by a developer within your staging environment. LogicSphere Solutions makes no representation that automated audits capture 100% of potential search engine indexing variables.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              4. Advertising Disclosures (Google AdSense)
            </h2>
            <p>
              This website participates in the <strong>Google AdSense</strong> program and may display contextual or programmatic advertisements. Advertisements served by Google AdSense are marked with standard ad choices disclosures. LogicSphere Solutions does not directly endorse or guarantee the products or services advertised in third-party automated ad units.
            </p>
            <p>
              For details on how advertising cookies are utilized and instructions on opting out of personalized advertising, please review our <Link to="/privacy-policy" className="text-[#0070F3] underline font-semibold">Privacy Policy</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              5. Contact Us
            </h2>
            <p>
              If you have any questions regarding this disclaimer, please contact Shantono Mitra directly:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
              <div><strong>Email:</strong> <a href="mailto:Shantonu.mitra9@gmail.com" className="text-[#0070F3] underline">Shantonu.mitra9@gmail.com</a></div>
              <div><strong>WhatsApp:</strong> <a href="https://wa.me/8801618921651" className="text-[#0070F3] underline">+880 1618-921651</a></div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
