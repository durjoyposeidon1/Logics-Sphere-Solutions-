import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Target,
  TrendingUp,
  BookOpen,
  Building,
  Compass,
  ArrowRight,
  CornerDownLeft,
  Sparkles,
  Command,
  Hash,
  ExternalLink,
  Zap,
  Tag,
  CheckCircle2,
} from 'lucide-react';
import {
  SearchResultItem,
  SearchResultType,
  searchAllItems,
  POPULAR_SEARCH_PROMPTS,
} from '../services/globalSearchData';
import { BlogPost, subscribeAllBlogs, getCachedBlogs } from '../services/blogService';
import { useTheme } from '../contexts/ThemeContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: () => void;
}

const CATEGORY_TABS: { id: string; label: string; icon: React.ElementType }[] = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'service', label: 'Services', icon: Target },
  { id: 'case-study', label: 'Case Studies', icon: TrendingUp },
  { id: 'blog', label: 'Blog Posts', icon: BookOpen },
  { id: 'industry', label: 'Industries', icon: Building },
];

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
}) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(getCachedBlogs);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsListRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const themeContext = useTheme();
  const isDark = themeContext?.theme !== 'light';

  // Listen to Firestore blog updates for dynamic indexing
  useEffect(() => {
    const unsubscribe = subscribeAllBlogs((posts) => {
      setBlogPosts(posts.filter((p) => p.published !== false));
    });
    return () => unsubscribe();
  }, []);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K and / to open, Esc to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for Cmd+K / Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or state, but if already open, toggle
          setQuery('');
          setSelectedIndex(0);
        }
      }

      // If open, handle Arrow Navigation, Enter, Escape
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelect(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
      setActiveTab('all');
    }
  }, [isOpen]);

  // Keep selected index within bounds
  const filteredResults = searchAllItems(query, activeTab, blogPosts);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeTab]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (resultsListRef.current) {
      const activeElement = resultsListRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      ) as HTMLElement | null;
      if (activeElement) {
        activeElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  const handleSelect = (item: SearchResultItem) => {
    onClose();
    if (item.path.startsWith('/')) {
      navigate(item.path);
    } else {
      window.location.href = item.path;
    }
  };

  const getItemIcon = (type: SearchResultType) => {
    switch (type) {
      case 'service':
        return <Target className="w-4 h-4 text-[#2EA8FF]" />;
      case 'case-study':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'blog':
        return <BookOpen className="w-4 h-4 text-purple-400" />;
      case 'industry':
        return <Building className="w-4 h-4 text-amber-400" />;
      case 'page':
      default:
        return <Compass className="w-4 h-4 text-sky-400" />;
    }
  };

  const getItemBadgeStyle = (type: SearchResultType) => {
    switch (type) {
      case 'service':
        return 'bg-[#2EA8FF]/15 text-[#2EA8FF] border-[#2EA8FF]/30';
      case 'case-study':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'blog':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      case 'industry':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'page':
      default:
        return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
    }
  };

  const highlightMatches = (text: string, highlightQuery: string) => {
    if (!highlightQuery.trim()) return text;
    const parts = text.split(new RegExp(`(${highlightQuery})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === highlightQuery.toLowerCase() ? (
        <span
          key={i}
          className="text-[#2EA8FF] font-bold underline underline-offset-2 decoration-[#2EA8FF]/40"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-3 sm:px-4 pb-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Search Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border flex flex-col max-h-[82vh] z-10 ${
            isDark
              ? 'bg-[#071A2F] border-[#0D2A4A] text-slate-100 shadow-black/80'
              : 'bg-white border-slate-200 text-slate-900 shadow-slate-400/30'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Global Search"
        >
          {/* Top Search Input Bar */}
          <div
            className={`p-4 sm:p-5 border-b flex items-center gap-3 ${
              isDark ? 'border-[#0D2A4A] bg-[#051424]' : 'border-slate-100 bg-slate-50/80'
            }`}
          >
            <Search className="w-5 h-5 text-[#2EA8FF] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, case studies, blogs, or industries..."
              className={`w-full bg-transparent border-none text-base sm:text-lg focus:outline-none placeholder-slate-400 font-medium ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs px-2 py-1 rounded-md text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors shrink-0"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className={`p-1.5 rounded-xl transition-colors shrink-0 ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
              }`}
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Filter Pills Bar */}
          <div
            className={`px-4 sm:px-5 py-2.5 border-b flex items-center gap-2 overflow-x-auto scrollbar-none ${
              isDark ? 'border-[#0D2A4A] bg-[#071A2F]/90' : 'border-slate-100 bg-white'
            }`}
          >
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
              Filter:
            </span>
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const count =
                tab.id === 'all'
                  ? searchAllItems(query, 'all', blogPosts).length
                  : searchAllItems(query, tab.id, blogPosts).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#2EA8FF] text-[#071A2F] font-bold shadow-sm shadow-[#2EA8FF]/30'
                      : isDark
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800 bg-[#0D2A4A]/60 border border-slate-800'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-slate-100/70 border border-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive
                        ? 'bg-[#071A2F]/20 text-[#071A2F]'
                        : isDark
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results List or Empty State */}
          <div
            ref={resultsListRef}
            className="flex-grow overflow-y-auto p-3 sm:p-4 space-y-2 max-h-[50vh]"
          >
            {filteredResults.length > 0 ? (
              filteredResults.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={item.id}
                    data-index={index}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`group relative p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all duration-150 border flex items-start gap-3.5 ${
                      isSelected
                        ? isDark
                          ? 'bg-[#0D2A4A] border-[#2EA8FF]/60 shadow-md shadow-[#2EA8FF]/10'
                          : 'bg-blue-50/80 border-[#0070F3]/50 shadow-sm'
                        : isDark
                        ? 'bg-[#071A2F] border-slate-800/70 hover:border-slate-700 hover:bg-[#0A223D]'
                        : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {/* Icon Column */}
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
                        isSelected
                          ? isDark
                            ? 'bg-[#071A2F] border-[#2EA8FF]/40 text-[#2EA8FF]'
                            : 'bg-white border-[#0070F3]/30 text-[#0070F3]'
                          : isDark
                          ? 'bg-[#051424] border-slate-800'
                          : 'bg-slate-100 border-slate-200'
                      }`}
                    >
                      {getItemIcon(item.type)}
                    </div>

                    {/* Content Column */}
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getItemBadgeStyle(
                            item.type
                          )}`}
                        >
                          {item.badge || item.type}
                        </span>

                        {item.category && (
                          <span className="text-[11px] text-slate-400 font-medium">
                            {item.category}
                          </span>
                        )}

                        {item.metrics && (
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            {item.metrics}
                          </span>
                        )}
                      </div>

                      <h4
                        className={`text-sm sm:text-base font-bold transition-colors leading-snug ${
                          isSelected
                            ? isDark
                              ? 'text-white'
                              : 'text-[#0070F3]'
                            : isDark
                            ? 'text-slate-200'
                            : 'text-slate-900'
                        }`}
                      >
                        {highlightMatches(item.title, query)}
                      </h4>

                      {item.subtitle && (
                        <p className="text-xs text-[#2EA8FF] font-medium mt-0.5 line-clamp-1">
                          {item.subtitle}
                        </p>
                      )}

                      <p
                        className={`text-xs mt-1 line-clamp-2 leading-relaxed ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {highlightMatches(item.description, query)}
                      </p>
                    </div>

                    {/* Action Arrow / Enter Key Indicator */}
                    <div className="shrink-0 flex items-center gap-1.5 self-center">
                      {isSelected ? (
                        <span
                          className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded border ${
                            isDark
                              ? 'bg-[#071A2F] text-[#2EA8FF] border-[#2EA8FF]/40'
                              : 'bg-white text-[#0070F3] border-[#0070F3]/30'
                          }`}
                        >
                          <span>Open</span>
                          <CornerDownLeft className="w-3 h-3" />
                        </span>
                      ) : (
                        <ArrowRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                            isDark ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        />
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              // Empty Search Result View
              <div className="text-center py-12 px-4">
                <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                <h4 className="text-base font-bold text-white mb-1">
                  No matching results for &ldquo;{query}&rdquo;
                </h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
                  Try refining your search terms or select from one of our popular topics below.
                </p>

                {onOpenConsultation && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenConsultation();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2EA8FF] text-[#071A2F] text-xs font-bold hover:bg-[#1f96eb] transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask Our Growth Strategists Directly</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Popular Search Suggestions Footer (Shown when query is empty or few results) */}
          <div
            className={`px-4 sm:px-5 py-3 border-t text-xs ${
              isDark
                ? 'border-[#0D2A4A] bg-[#051424] text-slate-400'
                : 'border-slate-100 bg-slate-50 text-slate-500'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-400 text-[11px] mr-1">
                  Popular:
                </span>
                {POPULAR_SEARCH_PROMPTS.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setQuery(prompt)}
                    className={`text-[11px] px-2.5 py-0.5 rounded-md border transition-colors ${
                      isDark
                        ? 'bg-[#071A2F] hover:bg-[#0D2A4A] text-slate-300 border-slate-800 hover:text-[#2EA8FF]'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 hover:text-[#0070F3]'
                    }`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Keyboard Shortcuts Hint */}
              <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono text-slate-400 shrink-0">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">
                    ↑
                  </kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">
                    ↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">
                    ↵
                  </kbd>{' '}
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">
                    ESC
                  </kbd>{' '}
                  Close
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
