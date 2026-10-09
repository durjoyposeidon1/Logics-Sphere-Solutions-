import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LogicSphereLogo } from './LogicSphereLogo';
import { Phone, Menu, X, ArrowRight, MessageCircle, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Case Studies', to: '/case-studies' },
    { label: 'Industries', to: '/industries' },
    { label: 'Process', to: '/process' },
    { label: 'About', to: '/about' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' },
    { label: 'Dashboard', to: '/dashboard' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A2F]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-[#0D2A4A]'
          : 'bg-[#071A2F]/85 backdrop-blur-sm border-b border-[#0D2A4A]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-5 2xl:gap-8 h-20">
          {/* Brand Logo */}
          <Link
            id="nav-brand-logo"
            to="/"
            className="flex items-center shrink-0 group focus:outline-none mr-2 sm:mr-3 2xl:mr-6"
            aria-label="LogicSphere Solutions Home"
          >
            <LogicSphereLogo variant="light" size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-4 2xl:gap-5 shrink-0">
            {navLinks.map((link) => {
              const isDashboard = link.label === 'Dashboard';
              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    isDashboard
                      ? `text-xs 2xl:text-sm py-1 px-2.5 rounded-lg border transition-all whitespace-nowrap ${
                          isActive
                            ? 'bg-[#2EA8FF]/20 border-[#2EA8FF] text-[#2EA8FF] font-bold'
                            : 'border-slate-700 text-slate-300 hover:text-[#2EA8FF] hover:border-[#2EA8FF]/50 bg-[#0D2A4A]/60 font-semibold'
                        }`
                      : `text-xs 2xl:text-sm py-1 whitespace-nowrap relative transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-200 ${
                          isActive
                            ? 'text-[#2EA8FF] font-bold after:w-full after:bg-[#2EA8FF]'
                            : 'text-slate-300 hover:text-[#2EA8FF] font-medium after:w-0 after:bg-[#2EA8FF] hover:after:w-full'
                        }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2.5 2xl:gap-3 shrink-0">
            {/* Phone quick link */}
            <a
              id="nav-phone-quick-link"
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg bg-[#0D2A4A] border border-slate-700/60 hover:border-[#2EA8FF]/50 transition-all whitespace-nowrap"
              title="Chat on WhatsApp / Call: +880 1618-921651"
            >
              <Phone className="w-3.5 h-3.5 text-[#2EA8FF]" />
              <span>+880 1618-921651</span>
            </a>

            {/* WhatsApp Inquiry Direct CTA */}
            <button
              id="nav-consultation-btn"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20ba59] px-4 2xl:px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Inquiry</span>
            </button>
          </div>

          {/* Mobile Right Controls: Direct Dashboard Button + Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2EA8FF]/15 border border-[#2EA8FF]/40 text-[#2EA8FF] text-xs font-bold transition-all active:scale-95"
              aria-label="Admin Dashboard"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0D2A4A] focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071A2F] border-b border-[#0D2A4A] px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200 shadow-2xl">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0070F3] text-white'
                      : 'text-slate-200 hover:text-[#2EA8FF] hover:bg-[#0D2A4A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-[#0D2A4A] space-y-2.5">
            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full text-center text-sm font-medium text-slate-200 py-2.5 rounded-lg bg-[#0D2A4A] border border-slate-700/60"
            >
              <Phone className="w-4 h-4 text-[#2EA8FF]" />
              <span>WhatsApp: +880 1618-921651</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#25D366] hover:bg-[#20ba59] py-3 rounded-xl shadow-lg shadow-emerald-600/30 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Inquiry Form</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
