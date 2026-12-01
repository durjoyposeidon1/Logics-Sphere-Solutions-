import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, ChevronRight, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726] min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-14 sm:py-16 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Terms & Conditions</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Service Agreement & Terms of Use</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Terms and Conditions
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Effective Date: March 15, 2026 • Last Updated: December 1, 2026. Please read these terms carefully before accessing the website or engaging services provided by LogicSphere Solutions.
          </p>
        </div>
      </section>

      {/* 2. Main Terms Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-6 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or utilizing the website of <strong>LogicSphere Solutions</strong> (<a href="https://www.logicspheresolutions.online/" className="text-[#0070F3] underline">https://www.logicspheresolutions.online/</a>) or by requesting an audit or service proposal, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with any part of these terms, you must refrain from using this website and its services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              2. Description of Agency Services
            </h2>
            <p>
              LogicSphere Solutions, founded and led by <strong>Shantono Mitra</strong>, provides specialized digital marketing, media buying, search engine optimization, web development, and custom software engineering services, including:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>High-converting client acquisition systems and lead qualification funnels.</li>
              <li>Google Ads search campaign structure, management, and negative keyword sculpting.</li>
              <li>Meta Ads (Facebook and Instagram) performance media buying and CAPI server-side tracking.</li>
              <li>Technical Search Engine Optimization (SEO) and Schema.org structured data engineering.</li>
              <li>Custom responsive web engineering and conversion landing page development.</li>
              <li>Custom software development: Business Management, Inventory &amp; Stock, POS &amp; Billing, Double-Entry Accounting, Custom CRM/ERP, HR &amp; Payroll, and School/Hospital Management software.</li>
              <li>Strategic consultation, ad account audits, and marketing performance analysis.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              3. Service Engagements & Client Deliverables
            </h2>
            <p>
              Formal client engagements are governed by specific project scopes or statement-of-work agreements detailing deliverables, timelines, and fees. 
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Account Ownership:</strong> Clients retain 100% full ownership of their advertising accounts (Google Ads, Meta Business Manager), custom domain registrations, and client CRM data. LogicSphere Solutions does not hold client assets hostage.
              </li>
              <li>
                <strong>Client Cooperation:</strong> Timely delivery of services depends on prompt client feedback, access permissions to relevant advertising assets, and accurate business information.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              4. Advertising Spend & Third-Party Platform Policies
            </h2>
            <p>
              Clients pay advertising platform fees directly to Google, Meta, or relevant advertising platforms. Agency management fees are separate from ad spend.
            </p>
            <p>
              Clients understand that third-party advertising platforms maintain independent Terms of Service, editorial policies, and algorithmic auction dynamics. While LogicSphere Solutions rigorously enforces policy compliance, we do not control third-party platform policy enforcement or account suspension decisions made by external ad networks.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              5. Intellectual Property Rights
            </h2>
            <p>
              All original content published on this website—including educational articles, guides, custom code snippets, branding, and diagnostic tools—is the intellectual property of LogicSphere Solutions and Shantono Mitra, protected by applicable international copyright and trademark laws. 
            </p>
            <p>
              Upon full payment for custom web development deliverables, clients receive full ownership and usage rights to their specific custom landing page code and marketing assets created for their business.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              6. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, LogicSphere Solutions, its founder, contractors, and partners shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your use of this website, third-party platform algorithm updates, or business outcomes resulting from marketing campaigns.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              7. Governing Law & Dispute Resolution
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws applicable to commercial service providers. Any disputes shall first be addressed through good-faith direct negotiations between the parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              8. Contact Information
            </h2>
            <p>
              If you have any questions regarding these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
              <div><strong>Email:</strong> <a href="mailto:Shantonu.mitra9@gmail.com" className="text-[#0070F3] underline">Shantonu.mitra9@gmail.com</a></div>
              <div><strong>WhatsApp / Call:</strong> <a href="https://wa.me/8801618921651" className="text-[#0070F3] underline">+880 1618-921651</a></div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
