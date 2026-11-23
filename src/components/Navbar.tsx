import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LogicSphereLogo } from './LogicSphereLogo';
import { ThemeToggleButton } from './ThemeToggleButton';
import { useTheme } from '../contexts/ThemeContext';
import { Phone, Menu, X, MessageCircle, Search, Command, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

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
    { label: 'Blueprints', to: '/case-studies' },
    { label: 'Industries', to: '/industries' },
    { label: 'Process', to: '/process' },
    { label: 'About', to: '/about' },
    { label: 'Resources', to: '/blog' },
    { label: 'Contact', to: '/contact' },
    { label: 'Dashboard', to: '/dashboard' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#061426]/85 backdrop-blur-md shadow-lg shadow-black/40 border-b border-white/15'
            : 'bg-[#061426]/35 backdrop-blur-md border-b border-white/10'
          : scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/90 text-slate-900'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/60 text-slate-900'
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
            <LogicSphereLogo variant={isDark ? 'light' : 'dark'} size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 2xl:gap-5 shrink-0">
            {navLinks.map((link) => {
              const isDashboard = link.label === 'Dashboard';
              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    isDashboard
                      ? `text-xs 2xl:text-sm py-1.5 px-3 rounded-xl border transition-all whitespace-nowrap ${
                          isActive
                            ? isDark
                              ? 'bg-[#38A8FF]/20 border-[#38A8FF] text-[#38A8FF] font-bold shadow-[0_0_12px_rgba(56,168,255,0.3)]'
                              : 'bg-[#0070F3]/15 border-[#0070F3] text-[#0070F3] font-bold'
                            : isDark
                              ? 'border-[#38A8FF]/20 text-slate-300 hover:text-[#38A8FF] hover:border-[#38A8FF]/50 bg-[#0A1F3D]/60 font-semibold'
                              : 'border-slate-200 text-slate-700 hover:text-[#0070F3] hover:border-[#0070F3]/40 bg-slate-100 font-semibold'
                        }`
                      : `text-xs 2xl:text-sm py-1 whitespace-nowrap relative transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-200 ${
                          isActive
                            ? isDark
                              ? 'text-[#38A8FF] font-bold after:w-full after:bg-[#38A8FF]'
                              : 'text-[#0070F3] font-bold after:w-full after:bg-[#0070F3]'
                            : isDark
                              ? 'text-slate-300 hover:text-[#38A8FF] font-medium after:w-0 after:bg-[#38A8FF] hover:after:w-full'
                              : 'text-slate-700 hover:text-[#0070F3] font-medium after:w-0 after:bg-[#0070F3] hover:after:w-full'
                        }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2 2xl:gap-2.5 shrink-0">
            {/* Global Search Button */}
            <button
              id="nav-search-btn"
              onClick={onOpenSearch}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#0A1F3D] text-slate-300 hover:text-white border-[#38A8FF]/25 hover:border-[#38A8FF]/60 hover:bg-[#0E2850]'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200 hover:border-[#0070F3]/40 hover:bg-slate-200/80'
              }`}
              title="Search services, case studies, blogs (Cmd+K)"
              aria-label="Open global search"
            >
              <Search className={`w-3.5 h-3.5 ${isDark ? 'text-[#38A8FF]' : 'text-[#0070F3]'}`} />
              <span className="hidden xl:inline text-slate-400">Search...</span>
              <kbd
                className={`hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded border ${
                  isDark
                    ? 'bg-[#061426] text-slate-400 border-[#38A8FF]/20'
                    : 'bg-white text-slate-500 border-slate-300'
                }`}
              >
                <Command className="w-2.5 h-2.5 inline" />K
              </kbd>
            </button>

            {/* Dark/Light Theme Mode Toggle Button */}
            <ThemeToggleButton />

            {/* Phone quick link */}
            <a
              id="nav-phone-quick-link"
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border transition-all whitespace-nowrap ${
                isDark
                  ? 'text-slate-300 hover:text-white bg-[#0A1F3D] border-[#38A8FF]/25 hover:border-[#38A8FF]/60'
                  : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200 hover:border-[#0070F3]/40'
              }`}
              title="Chat on WhatsApp / Call: +880 1618-921651"
            >
              <Phone className={`w-3.5 h-3.5 ${isDark ? 'text-[#38A8FF]' : 'text-[#0070F3]'}`} />
              <span className="hidden xl:inline">+880 1618-921651</span>
            </a>

            {/* WhatsApp Inquiry Direct CTA */}
            <button
              id="nav-consultation-btn"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20ba59] px-4 2xl:px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap border border-emerald-400/30"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Inquiry</span>
            </button>
          </div>

          {/* Mobile Right Controls: Search + Theme Toggle + Dashboard + Hamburger Toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={onOpenSearch}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#0D2A4A] border-slate-700 text-slate-200 hover:text-[#2EA8FF]'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-[#0070F3]'
              }`}
              aria-label="Open search dialog"
              title="Search (Cmd+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            <ThemeToggleButton />

            <Link
              to="/dashboard"
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                location.pathname === '/dashboard' || location.pathname === '/admin'
                  ? isDark
                    ? 'bg-[#38A8FF]/20 border-[#38A8FF] text-[#38A8FF]'
                    : 'bg-[#0070F3]/15 border-[#0070F3] text-[#0070F3]'
                  : isDark
                    ? 'bg-[#0D2A4A] border-slate-700 text-slate-200 hover:text-[#2EA8FF]'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-[#0070F3]'
              }`}
              aria-label="Open Dashboard"
              title="Dashboard (Leads & Blog Manager)"
            >
              <LayoutDashboard className="w-4 h-4" />
            </Link>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none cursor-pointer ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-[#0D2A4A]'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200 shadow-2xl ${
            isDark
              ? 'bg-[#061426] border-[#38A8FF]/20 shadow-black/80'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Mobile Search Bar Trigger */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className={`w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer mb-2 ${
              isDark
                ? 'bg-[#0A1F3D] border-[#38A8FF]/20 text-slate-300 hover:text-white hover:border-[#38A8FF]/50'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Search className={`w-4 h-4 ${isDark ? 'text-[#38A8FF]' : 'text-[#0070F3]'}`} />
              <span>Search services, blogs, case studies...</span>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/20 text-slate-400">
              ⌘K
            </span>
          </button>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? isDark
                        ? 'bg-[#38A8FF]/20 text-[#38A8FF] border border-[#38A8FF]/40'
                        : 'bg-[#0070F3] text-white shadow-sm'
                      : isDark
                        ? 'text-slate-200 hover:text-[#38A8FF] hover:bg-[#0A1F3D]'
                        : 'text-slate-700 hover:text-[#0070F3] hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div
            className={`pt-4 border-t space-y-2.5 ${
              isDark ? 'border-[#38A8FF]/15' : 'border-slate-200'
            }`}
          >
            {/* Mobile Theme Toggle Full Width */}
            <ThemeToggleButton showLabel className="w-full justify-center min-h-[44px] py-2.5 rounded-xl" />

            <a
              href="https://wa.me/8801618921651"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full text-center text-sm font-medium min-h-[44px] py-2.5 rounded-xl border ${
                isDark
                  ? 'text-slate-200 bg-[#0A1F3D] border-[#38A8FF]/20'
                  : 'text-slate-700 bg-slate-100 border-slate-200'
              }`}
            >
              <Phone className={`w-4 h-4 ${isDark ? 'text-[#38A8FF]' : 'text-[#0070F3]'}`} />
              <span>WhatsApp: +880 1618-921651</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#25D366] hover:bg-[#20ba59] py-3 rounded-xl shadow-lg shadow-emerald-600/30 cursor-pointer"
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
