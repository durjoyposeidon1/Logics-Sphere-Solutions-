import React from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import { Phone, Mail, ArrowUp, MessageCircle, ExternalLink } from 'lucide-react';
import { ServiceId } from '../types';

interface FooterProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesList: { label: string; id: ServiceId }[] = [
    { label: 'Google Ads', id: 'google-ads' },
    { label: 'Meta Ads', id: 'meta-ads' },
    { label: 'Lead Generation', id: 'lead-generation' },
    { label: 'Social Media Marketing', id: 'social-media' },
    { label: 'Web Development', id: 'web-development' },
  ];

  const companyLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Process', href: '#process' },
    { label: 'Industries', href: '#industries' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="main-footer" className="bg-[#071A2F] text-white border-t border-[#0D2A4A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="inline-block">
              <LogicSphereLogo variant="light" size="md" />
            </a>

            <p
              className="text-sm font-semibold text-[#2EA8FF] tracking-wide"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Where Strategy Meets Digital Growth.
            </p>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Data-driven digital marketing and technology solutions engineered to help businesses attract the right audience, generate qualified leads, and scale with confidence.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Accepting New Client Engagements</span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => {
                      onSelectService(service.id);
                      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors text-left"
                  >
                    {service.label}
                  </button>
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
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:scale-125 transition-transform" />
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/8801618921651"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] group-hover:scale-125 transition-transform" />
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>

              <li>
                <a
                  href="mailto:shantonomitra@gmail.com"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#2EA8FF] transition-colors group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform" />
                  <span>Email</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 LogicSphere Solutions. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Strategy • Creativity • Technology</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
              title="Back to Top"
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
