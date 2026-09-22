import React, { useState, useEffect } from 'react';
import { LogicSphereLogo } from './LogicSphereLogo';
import { Phone, Menu, X, ArrowRight, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenClientPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
  onOpenClientPortal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, signInWithGoogle } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Process', href: '#process' },
    { label: 'Industries', href: '#industries' },
    { label: 'Approach', href: '#approach' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A2F]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-[#0D2A4A]'
          : 'bg-[#071A2F]/80 backdrop-blur-sm border-b border-[#0D2A4A]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-6 2xl:gap-8 h-20">
          {/* Brand Logo */}
          <a
            id="nav-brand-logo"
            href="#"
            className="flex items-center shrink-0 group focus:outline-none mr-2 sm:mr-4 2xl:mr-8"
            aria-label="LogicSphere Solutions Home"
          >
            <LogicSphereLogo variant="light" size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs 2xl:text-sm font-medium text-slate-300 hover:text-[#2EA8FF] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#2EA8FF] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2.5 2xl:gap-3 shrink-0">
            {/* Phone quick link: Full badge on 2xl, compact icon on xl */}
            <a
              id="nav-phone-quick-link"
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden 2xl:inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg bg-[#0D2A4A] border border-slate-700/60 hover:border-[#2EA8FF]/50 transition-all whitespace-nowrap"
              title="Chat on WhatsApp / Call"
            >
              <Phone className="w-3.5 h-3.5 text-[#2EA8FF]" />
              <span>+880 1618-921651</span>
            </a>

            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex 2xl:hidden p-2 rounded-lg bg-[#0D2A4A] border border-slate-700/60 hover:border-[#2EA8FF]/50 text-[#2EA8FF] hover:text-white transition-all shrink-0"
              title="WhatsApp / Call: +880 1618-921651"
              aria-label="Call or WhatsApp LogicSphere"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Google Auth / Client Hub Button */}
            {currentUser ? (
              <button
                type="button"
                onClick={onOpenClientPortal}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0D2A4A] border border-[#2EA8FF]/40 hover:border-[#2EA8FF] text-white text-xs font-semibold transition-all hover:bg-[#11355d] cursor-pointer shrink-0 whitespace-nowrap"
                title="Open Client Hub"
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Client'}
                    className="w-5 h-5 rounded-full border border-[#2EA8FF]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-5 h-5 rounded-full bg-[#2EA8FF] text-white flex items-center justify-center font-bold text-[10px]">
                    {currentUser.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="max-w-[100px] truncate">{currentUser.displayName?.split(' ')[0] || 'Client Hub'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenClientPortal}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0D2A4A]/80 border border-slate-700 hover:border-[#2EA8FF]/50 text-slate-200 hover:text-white text-xs font-semibold transition-all cursor-pointer shrink-0 whitespace-nowrap"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Client Sign In</span>
              </button>
            )}

            <button
              id="nav-consultation-btn"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#2EA8FF] to-[#0070F3] hover:from-[#2595e8] hover:to-[#0060d0] px-3.5 sm:px-4 2xl:px-5 py-2.5 rounded-xl shadow-md shadow-[#2EA8FF]/20 hover:shadow-[#2EA8FF]/40 transition-all active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={onOpenClientPortal}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0D2A4A]"
              aria-label="Client Portal"
            >
              <UserIcon className="w-5 h-5 text-[#2EA8FF]" />
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0D2A4A] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#071A2F] border-b border-[#0D2A4A] px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:text-[#2EA8FF] hover:bg-[#0D2A4A]/80 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[#0D2A4A] space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenClientPortal();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#0D2A4A] border border-[#2EA8FF]/40 text-sm font-semibold text-white"
            >
              <UserIcon className="w-4 h-4 text-[#2EA8FF]" />
              <span>{currentUser ? 'Open Client Hub' : 'Client Sign In (Google)'}</span>
            </button>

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
              className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#2EA8FF] hover:bg-[#2595e8] py-3 rounded-lg shadow-lg shadow-[#2EA8FF]/20 cursor-pointer"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
