import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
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
    { label: 'Contact', to: '/contact' },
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
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 shrink-0">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-xs 2xl:text-sm py-1 whitespace-nowrap relative transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-200 ${
                    isActive
                      ? 'text-[#2EA8FF] font-bold after:w-full after:bg-[#2EA8FF]'
                      : 'text-slate-300 hover:text-[#2EA8FF] font-medium after:w-0 after:bg-[#2EA8FF] hover:after:w-full'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2 2xl:gap-3 shrink-0">
            {/* Phone quick link */}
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

            {/* Google Auth / Client Hub Link */}
            <NavLink
              to="/portal"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all shrink-0 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#153e6b] border-[#2EA8FF] text-white shadow-sm'
                    : 'bg-[#0D2A4A] border-[#2EA8FF]/40 hover:border-[#2EA8FF] text-slate-200 hover:text-white hover:bg-[#11355d]'
                }`
              }
              title="Open Client Hub"
            >
              {currentUser?.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt={currentUser.displayName || 'Client'}
                  className="w-5 h-5 rounded-full border border-[#2EA8FF]"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <UserIcon className="w-3.5 h-3.5 text-[#2EA8FF]" />
              )}
              <span className="max-w-[100px] truncate">
                {currentUser?.displayName ? currentUser.displayName.split(' ')[0] : 'Client Hub'}
              </span>
            </NavLink>

            {/* Book Strategy Call CTA */}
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
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/portal"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0D2A4A]"
              aria-label="Client Portal"
            >
              <UserIcon className="w-5 h-5 text-[#2EA8FF]" />
            </Link>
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
            <Link
              to="/portal"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#0D2A4A] border border-[#2EA8FF]/40 text-sm font-semibold text-white"
            >
              <UserIcon className="w-4 h-4 text-[#2EA8FF]" />
              <span>{currentUser ? 'My Client Hub Dashboard' : 'Client Sign In (Google)'}</span>
            </Link>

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
