import React from 'react';
import { Link } from 'react-router-dom';
import { LogicSphereLogo } from './LogicSphereLogo';
import { ThemeToggleButton } from './ThemeToggleButton';
import { Phone, Mail, ArrowUp, MessageCircle, ExternalLink, ShieldCheck, Database, Search } from 'lucide-react';
import { ServiceId } from '../types';

interface FooterProps {
  onSelectService?: (serviceId: ServiceId) => void;
  onOpenSearch?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService, onOpenSearch }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesList: { label: string; to: string }[] = [
    { label: 'Full-Funnel Digital Marketing', to: '/services/digital-marketing' },
    { label: 'Google Search Ads & PMax', to: '/services/google-ads' },
    { label: 'Meta & Instagram Direct Ads', to: '/services/meta-ads' },
    { label: 'High-Converting Lead Funnels', to: '/services/lead-generation' },
    { label: 'Search Engine Optimization (SEO)', to: '/services/seo' },
    { label: 'Conversion Web Engineering', to: '/services/web-development' },
    { label: 'Strategic Social Media Growth', to: '/services/social-media' },
  ];

  const companyLinks = [
    { label: 'About & Leadership', to: '/about' },
    { label: 'Case Studies & Results', to: '/case-studies' },
    { label: 'Industries We Serve', to: '/industries' },
    { label: 'Our 5-Stage Process', to: '/process' },
    { label: 'Growth & Strategy Blog', to: '/blog' },
    { label: 'Free SEO Tools Hub', to: '/seo-tools' },
    { label: 'Website SEO Auditor', to: '/seo-tools/audit' },
    { label: 'Schema Generator', to: '/seo-tools/schema-generator' },
    { label: 'PageSpeed & Web Vitals', to: '/seo-tools/page-speed' },
    { label: 'HTML & XML Sitemap', to: '/sitemap' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-of-service' },
    { label: 'Disclaimer', to: '/disclaimer' },
    { label: 'Contact & Consultation', to: '/contact' },
  ];

  return (
    <footer id="main-footer" className="bg-[#061426]/75 backdrop-blur-md text-white border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#38A8FF]/15">
          
          {/* Brand Info (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block" aria-label="LogicSphere Home">
              <LogicSphereLogo variant="light" size="md" />
            </Link>

            <p
              className="text-sm font-semibold text-[#38A8FF] tracking-wide"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets Digital Growth.
            </p>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Data-driven digital marketing and technology solutions engineered to help businesses attract high-intent buyers, generate qualified leads, and scale with confidence.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Accepting New Client Engagements Globally</span>
            </div>

            <div className="text-xs text-slate-400 pt-1">
              <span>Executive Leadership: </span>
              <strong className="text-white">Shantono Mitra, Founder & CEO</strong>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Services & Funnels
            </h4>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors text-left block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Company & Agency
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Communication Column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Direct Connect
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:Shantonu.mitra9@gmail.com"
                className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-[#2EA8FF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2EA8FF] shrink-0" />
                <span className="truncate">Shantonu.mitra9@gmail.com</span>
              </a>

              <a
                href="https://wa.me/8801618921651"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>+880 1618-921651</span>
              </a>

              <div className="pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl bg-[#0D2A4A] hover:bg-[#153e6b] text-white text-xs font-bold border border-slate-700/60 transition-colors text-center"
                >
                  Schedule Strategy Call
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} <strong>LogicSphere Solutions</strong>. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <ThemeToggleButton showLabel className="py-1 px-2.5 text-xs" />
            <Link to="/about" className="hover:text-slate-200 transition-colors">
              Leadership
            </Link>
            <Link to="/services" className="hover:text-slate-200 transition-colors">
              Services
            </Link>
            <Link to="/case-studies" className="hover:text-slate-200 transition-colors">
              Results
            </Link>
            <Link to="/contact" className="hover:text-slate-200 transition-colors">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-slate-200 transition-colors">
              Terms
            </Link>
            <Link to="/disclaimer" className="hover:text-slate-200 transition-colors">
              Disclaimer
            </Link>
            <Link to="/sitemap" className="hover:text-[#2EA8FF] text-slate-300 transition-colors font-medium">
              Sitemap
            </Link>
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className="hover:text-[#2EA8FF] text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 cursor-pointer font-medium"
                title="Search services, case studies, blogs (Cmd+K)"
              >
                <Search className="w-3 h-3 text-[#2EA8FF]" />
                <span>Search (⌘K)</span>
              </button>
            )}
            <Link to="/admin" className="text-slate-500 hover:text-[#2EA8FF] transition-colors flex items-center gap-1 font-medium">
              <Database className="w-3 h-3 text-[#2EA8FF]" />
              <span>Admin Database</span>
            </Link>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#2EA8FF] transition-colors cursor-pointer ml-2"
              title="Scroll to Top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
