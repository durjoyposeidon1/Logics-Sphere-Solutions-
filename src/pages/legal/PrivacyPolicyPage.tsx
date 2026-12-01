import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, ChevronRight, Mail, Phone, FileText, CheckCircle2, Info } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726] min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-14 sm:py-16 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#2EA8FF]">Privacy Policy</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/10 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Legal Disclosures & Privacy Compliance</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Effective Date: March 15, 2026 • Last Updated: December 1, 2026. This policy outlines how LogicSphere Solutions collects, utilizes, and protects your information, including mandatory Google AdSense and cookie disclosures.
          </p>
        </div>
      </section>

      {/* 2. Main Policy Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white p-6 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">

          {/* Quick Notice Card */}
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#0070F3] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>Summary:</strong> LogicSphere Solutions values your privacy. We never sell your personal information. This Privacy Policy details our data collection practices, our use of Google Analytics and Google AdSense advertising cookies, and your legal rights under GDPR and CCPA.
            </div>
          </div>

          {/* 1. Identification of Data Controller */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              1. Data Controller Identification
            </h2>
            <p>
              This website (<a href="https://www.logicspheresolutions.online/" className="text-[#0070F3] underline">https://www.logicspheresolutions.online/</a>) is owned and operated by <strong>LogicSphere Solutions</strong>, an independent digital marketing and technology consultancy founded and led by <strong>Shantono Mitra</strong>.
            </p>
            <p>
              For any questions, requests, or concerns regarding your privacy and personal data, you may contact the Data Controller directly:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-1">
              <div><strong>Business Entity:</strong> LogicSphere Solutions</div>
              <div><strong>Executive Officer:</strong> Shantono Mitra, Founder & CEO</div>
              <div><strong>Official Email:</strong> <a href="mailto:Shantonu.mitra9@gmail.com" className="text-[#0070F3] underline">Shantonu.mitra9@gmail.com</a></div>
              <div><strong>Contact Telephone / WhatsApp:</strong> <a href="https://wa.me/8801618921651" className="text-[#0070F3] underline">+880 1618-921651</a></div>
            </div>
          </section>

          {/* 2. Information We Collect */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              2. Information We Collect
            </h2>
            <p>
              We collect information in two principal manners:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Information You Voluntarily Provide:</strong> When you complete our consultation inquiry forms, contact us via email, or message us on WhatsApp, we collect information such as your name, business email address, phone number, company name, website URL, and details regarding your advertising or web development objectives.
              </li>
              <li>
                <strong>Automated Device & Technical Information:</strong> When you navigate our website, our servers and analytics partners automatically record standard log data including your Internet Protocol (IP) address, browser type and version, operating system, referring URL, pages visited, time spent on pages, and diagnostic telemetry.
              </li>
            </ul>
          </section>

          {/* 3. Mandatory Google AdSense & Advertising Disclosures */}
          <section className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2 text-[#0070F3] font-bold text-base">
              <Lock className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#071A2F]">
                3. Google AdSense & Third-Party Advertising Disclosures
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              This website displays advertisements served by <strong>Google AdSense</strong> (Google LLC, Publisher ID: <code className="bg-white px-2 py-0.5 rounded border font-mono">ca-pub-8384791503974134</code>). In accordance with Google AdSense Program Policies, we provide the following required disclosures:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
              <li>
                <strong>Use of Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites on the Internet.
              </li>
              <li>
                <strong>Advertising Cookies:</strong> Google’s use of advertising cookies enables it and its partners to serve advertisements to visitors based on their visit to LogicSphere Solutions and/or other sites across the World Wide Web.
              </li>
              <li>
                <strong>Personalized Advertising Opt-Out:</strong> Users may opt out of personalized advertising by visiting Google’s official <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] font-semibold underline">Google Ads Settings</a> page.
              </li>
              <li>
                <strong>Third-Party Vendor Opt-Out:</strong> Alternatively, users may opt out of a third-party vendor's use of cookies for personalized advertising by visiting the Network Advertising Initiative opt-out page at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] font-semibold underline">www.aboutads.info/choices/</a> or the European Interactive Digital Advertising Alliance (EDAA) consumer choice page at <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] font-semibold underline">www.youronlinechoices.eu</a>.
              </li>
            </ul>
          </section>

          {/* 4. Google Analytics 4 & Telemetry */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              4. Google Analytics (GA4) & Tracking Technologies
            </h2>
            <p>
              We use <strong>Google Analytics 4 (Measurement ID: G-ZGBB4LVD4J)</strong> to understand visitor traffic, engagement patterns, and technical performance. Google Analytics collects anonymous information such as pages viewed, session durations, and approximate geographical location (city-level). We have configured IP anonymization where applicable.
            </p>
            <p>
              You can prevent Google Analytics from recognizing you on return visits by disabling cookies in your browser settings or by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] underline">Google Analytics Opt-out Browser Add-on</a>.
            </p>
          </section>

          {/* 5. How We Use Your Data */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              5. Purpose and Legal Basis for Processing
            </h2>
            <p>We process your data for the following lawful purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To evaluate and respond to your inquiries for marketing and web engineering services.</li>
              <li>To provide requested strategic audits, keyword plans, and proposal documents.</li>
              <li>To maintain website security, prevent fraudulent activity, and diagnose technical server defects.</li>
              <li>To comply with applicable legal obligations and industry compliance standards.</li>
            </ul>
          </section>

          {/* 6. Data Retention & Security */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              6. Data Retention & Security Measures
            </h2>
            <p>
              We retain contact information only for as long as necessary to fulfill the commercial purposes outlined in this policy or until you request its deletion. We employ industry-standard technical safeguards, including HTTPS SSL encryption, firewalls, and restricted database access, to protect your information against unauthorized alteration, disclosure, or destruction.
            </p>
          </section>

          {/* 7. Your Legal Rights (GDPR & CCPA) */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              7. Your Legal Rights (GDPR & CCPA/CPRA)
            </h2>
            <p>
              Under global data protection laws including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), you hold the following rights:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Right of Access:</strong> You may request a copy of the personal information we hold about you.</li>
              <li><strong>Right of Rectification:</strong> You may request that we correct any inaccurate or incomplete details.</li>
              <li><strong>Right of Erasure ("Right to be Forgotten"):</strong> You may request that we delete your personal information from our databases.</li>
              <li><strong>Right to Restrict or Object:</strong> You may object to the processing of your data or request restriction of processing.</li>
              <li><strong>Right to Data Portability:</strong> You may request your data in a structured, commonly used format.</li>
            </ul>
            <p>
              To exercise any of these rights, please email us directly at <a href="mailto:Shantonu.mitra9@gmail.com" className="text-[#0070F3] underline font-semibold">Shantonu.mitra9@gmail.com</a>. We will respond to verified requests within thirty (30) days without charge.
            </p>
          </section>

          {/* 8. External Links */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              8. External Third-Party Links
            </h2>
            <p>
              Our website and educational resources may contain links to external websites, including Google Search Central, Meta Business Help, and web standards documentation. LogicSphere Solutions has no control over and assumes no responsibility for the content, privacy policies, or practices of any third-party websites.
            </p>
          </section>

          {/* 9. Updates to This Policy */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#071A2F] border-b border-slate-100 pb-2">
              9. Policy Revisions
            </h2>
            <p>
              We may update this Privacy Policy periodically to reflect changes in our service offerings, legal requirements, or advertising platform standards. Any revisions will be published on this page with an updated "Effective Date."
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};
