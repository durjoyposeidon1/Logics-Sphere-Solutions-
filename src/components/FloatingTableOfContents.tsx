import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ListTree, ArrowUp, ChevronRight, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export interface TocHeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
  element: HTMLElement;
}

interface FloatingTableOfContentsProps {
  /** Ref to the container element whose headings (h2, h3) will be tracked */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Changes when article or filtered content updates, triggering heading re-scan */
  contentKey?: string | number;
  /** 'sidebar' renders sticky desktop rail + mobile floating drawer; 'floating' renders compact floating widget */
  mode?: 'sidebar' | 'floating';
  /** Surface styling theme */
  surface?: 'light' | 'dark' | 'auto';
  /** Fixed header clearance offset in px */
  scrollOffset?: number;
  /** Header title for the Table of Contents panel */
  title?: string;
  /** Optional custom scrollable parent container (defaults to window) */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

function slugifyHeadingText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const FloatingTableOfContents: React.FC<FloatingTableOfContentsProps> = ({
  containerRef,
  contentKey,
  mode = 'sidebar',
  surface = 'auto',
  scrollOffset = 112,
  title = 'Table of Contents',
  scrollContainerRef,
}) => {
  const themeContext = useTheme();
  const resolvedSurface: 'light' | 'dark' =
    surface === 'auto'
      ? themeContext?.theme === 'light'
        ? 'light'
        : 'dark'
      : surface;

  const isLight = resolvedSurface === 'light';

  const [headings, setHeadings] = useState<TocHeadingItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [floatingCollapsed, setFloatingCollapsed] = useState<boolean>(true);

  const sidebarNavRef = useRef<HTMLDivElement>(null);
  const drawerNavRef = useRef<HTMLDivElement>(null);
  const manualLockUntilRef = useRef<number>(0);
  const headingsRef = useRef<TocHeadingItem[]>([]);

  // Scan rendered DOM headings inside containerRef
  const scanHeadings = useCallback(() => {
    const root = containerRef.current;
    if (!root) {
      setHeadings([]);
      headingsRef.current = [];
      return;
    }

    const rawNodes = Array.from(root.querySelectorAll('h2, h3')) as HTMLElement[];
    const usedIds = new Set<string>();
    const collected: TocHeadingItem[] = [];

    for (const el of rawNodes) {
      if (el.getAttribute('data-toc-ignore') === 'true') continue;
      // Skip hidden elements
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;

      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text) continue;

      let id = el.id?.trim();
      if (!id) {
        id = slugifyHeadingText(text) || `section-${collected.length + 1}`;
      }

      // Ensure unique IDs across the tracked scope
      let uniqueId = id;
      let suffix = 2;
      while (usedIds.has(uniqueId)) {
        uniqueId = `${id}-${suffix}`;
        suffix++;
      }
      usedIds.add(uniqueId);
      if (el.id !== uniqueId) {
        el.id = uniqueId;
      }

      // Ensure smooth anchor clearance below sticky header
      el.style.scrollMarginTop = `${scrollOffset}px`;

      collected.push({
        id: uniqueId,
        text,
        level: el.tagName === 'H2' ? 2 : 3,
        element: el,
      });
    }

    headingsRef.current = collected;
    setHeadings(collected);
    if (collected.length > 0) {
      setActiveId((prev) =>
        collected.some((item) => item.id === prev) ? prev : collected[0].id
      );
    } else {
      setActiveId('');
    }
  }, [containerRef, scrollOffset]);

  // Compute active heading + reading progress on scroll
  const updateScrollState = useCallback(() => {
    const items = headingsRef.current;
    const root = containerRef.current;
    if (!root || items.length === 0) return;

    const customScroller = scrollContainerRef?.current;
    const thresholdOffset = scrollOffset + 36;

    if (customScroller) {
      const scrollerRect = customScroller.getBoundingClientRect();
      const maxScroll = Math.max(1, customScroller.scrollHeight - customScroller.clientHeight);
      const pct = Math.min(100, Math.max(0, Math.round((customScroller.scrollTop / maxScroll) * 100)));
      setProgress(pct);

      if (Date.now() < manualLockUntilRef.current) return;

      const atBottom = customScroller.scrollTop + customScroller.clientHeight >= customScroller.scrollHeight - 28;
      if (atBottom) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      let currentActive = items[0].id;
      for (const item of items) {
        const relativeTop = item.element.getBoundingClientRect().top - scrollerRect.top;
        if (relativeTop <= 96) {
          currentActive = item.id;
        } else {
          break;
        }
      }
      setActiveId(currentActive);
      return;
    }

    // Standard window scroll tracking
    const rootRect = root.getBoundingClientRect();
    const totalScrollable = Math.max(1, rootRect.height - window.innerHeight * 0.55);
    const scrolledPastRootTop = scrollOffset - rootRect.top;
    const pct = Math.min(100, Math.max(0, Math.round((scrolledPastRootTop / totalScrollable) * 100)));
    setProgress(pct);

    if (Date.now() < manualLockUntilRef.current) return;

    const atPageBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atPageBottom) {
      setActiveId(items[items.length - 1].id);
      return;
    }

    let currentActive = items[0].id;
    for (const item of items) {
      const rect = item.element.getBoundingClientRect();
      if (rect.top <= thresholdOffset) {
        currentActive = item.id;
      } else {
        break;
      }
    }
    setActiveId(currentActive);
  }, [containerRef, scrollContainerRef, scrollOffset]);

  // Initial scan + DOM mutation observation for dynamic Firestore/Markdown content
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      scanHeadings();
      updateScrollState();
    });

    const timerId = window.setTimeout(() => {
      scanHeadings();
      updateScrollState();
    }, 250);

    const root = containerRef.current;
    let observer: MutationObserver | null = null;
    if (root && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        scanHeadings();
        updateScrollState();
      });
      observer.observe(root, { childList: true, subtree: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [containerRef, contentKey, scanHeadings, updateScrollState]);

  // Scroll & resize listener (rAF-throttled)
  useEffect(() => {
    let ticking = false;
    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateScrollState();
        ticking = false;
      });
    };

    const target: Window | HTMLElement = scrollContainerRef?.current || window;
    target.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      target.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [scrollContainerRef, updateScrollState]);

  // Handle initial URL #hash jump after headings mount
  useEffect(() => {
    if (headings.length === 0 || scrollContainerRef?.current) return;
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash) return;

    const target = headings.find((h) => h.id === rawHash);
    if (target) {
      const timer = window.setTimeout(() => {
        const y = window.scrollY + target.element.getBoundingClientRect().top - scrollOffset + 8;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        setActiveId(target.id);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [headings, scrollOffset, scrollContainerRef]);

  // Keep active TOC link visible inside scrollable TOC nav container without hijacking page scroll
  useEffect(() => {
    const syncNavContainer = (navEl: HTMLDivElement | null) => {
      if (!navEl || !activeId) return;
      const activeBtn = navEl.querySelector(`[data-toc-id="${CSS.escape(activeId)}"]`) as HTMLElement | null;
      if (!activeBtn) return;

      const btnTop = activeBtn.offsetTop;
      const btnBottom = btnTop + activeBtn.offsetHeight;
      const viewTop = navEl.scrollTop;
      const viewBottom = viewTop + navEl.clientHeight;

      if (btnTop < viewTop + 12) {
        navEl.scrollTo({ top: Math.max(0, btnTop - 12), behavior: 'smooth' });
      } else if (btnBottom > viewBottom - 12) {
        navEl.scrollTo({ top: btnBottom - navEl.clientHeight + 12, behavior: 'smooth' });
      }
    };

    syncNavContainer(sidebarNavRef.current);
    if (drawerOpen || !floatingCollapsed) {
      syncNavContainer(drawerNavRef.current);
    }
  }, [activeId, drawerOpen, floatingCollapsed]);

  const handleJumpTo = (item: TocHeadingItem) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    manualLockUntilRef.current = Date.now() + 650;
    setActiveId(item.id);
    setDrawerOpen(false);

    const customScroller = scrollContainerRef?.current;
    if (customScroller) {
      const scrollerRect = customScroller.getBoundingClientRect();
      const elRect = item.element.getBoundingClientRect();
      const targetTop = customScroller.scrollTop + (elRect.top - scrollerRect.top) - 24;
      customScroller.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const rect = item.element.getBoundingClientRect();
    const targetTop = window.scrollY + rect.top - scrollOffset + 8;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    try {
      window.history.replaceState(null, '', `#${item.id}`);
    } catch {
      // ignore history errors
    }
  };

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setDrawerOpen(false);
    const customScroller = scrollContainerRef?.current;
    if (customScroller) {
      customScroller.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  if (headings.length === 0) {
    return null;
  }

  const hasH2 = headings.some((h) => h.level === 2);
  const hasH3 = headings.some((h) => h.level === 3);
  const hasMixedLevels = hasH2 && hasH3;
  const activeIndex = Math.max(0, headings.findIndex((h) => h.id === activeId));
  const activeHeading = headings[activeIndex] || headings[0];

  const cardSurfaceClass = isLight
    ? 'bg-white/95 backdrop-blur-md border border-slate-200/90 text-[#0B1726] shadow-sm'
    : 'bg-[#071A2F]/92 backdrop-blur-xl border border-white/15 text-white shadow-2xl shadow-black/50';

  const headerBorderClass = isLight ? 'border-slate-100' : 'border-white/10';
  const trackBorderClass = isLight ? 'border-slate-200' : 'border-white/12';
  const mutedTextClass = isLight ? 'text-slate-500' : 'text-slate-400';

  const renderTocList = (navRef: React.RefObject<HTMLDivElement | null>, maxHeightClass: string) => (
    <div
      ref={navRef}
      className={`relative overflow-y-auto pr-1 ${maxHeightClass}`}
    >
      <ul className={`relative border-l ${trackBorderClass} ml-1.5 space-y-0.5`}>
        {headings.map((item) => {
          const isActive = item.id === activeId;
          const isSubHeading = hasMixedLevels && item.level === 3;

          return (
            <li key={item.id} className="relative">
              {/* Active hairline segment along the left vertical track */}
              <span
                aria-hidden="true"
                className={`absolute -left-px top-1.5 bottom-1.5 w-0.5 rounded-full transition-all duration-150 ${
                  isActive
                    ? isLight
                      ? 'bg-[#0070F3] opacity-100 scale-y-100'
                      : 'bg-[#38A8FF] opacity-100 scale-y-100'
                    : 'bg-transparent opacity-0 scale-y-50'
                }`}
              />

              <button
                type="button"
                data-toc-id={item.id}
                onClick={() => handleJumpTo(item)}
                aria-current={isActive ? 'location' : undefined}
                className={`w-full text-left py-2 pr-2.5 rounded-r-lg transition-colors duration-150 cursor-pointer flex items-start gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA8FF] ${
                  isSubHeading ? 'pl-5 text-xs' : 'pl-3 text-[13px]'
                } ${
                  isActive
                    ? isLight
                      ? 'bg-blue-50/90 text-[#0070F3] font-semibold'
                      : 'bg-[#38A8FF]/15 text-[#48D8FF] font-semibold'
                    : isLight
                      ? 'text-slate-600 hover:text-[#071A2F] hover:bg-slate-50 font-medium'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 font-medium'
                }`}
              >
                <span className="leading-snug line-clamp-2">{item.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  // Floating-only mode (for Resource Hub / Modal Reader where sidebar grid isn't used)
  if (mode === 'floating') {
    return (
      <div className="fixed bottom-5 left-5 z-40 max-w-[calc(100vw-6.5rem)] sm:max-w-xs">
        {!floatingCollapsed && (
          <div
            role="region"
            aria-label={title}
            className={`mb-2.5 rounded-2xl overflow-hidden transition-all duration-200 ${cardSurfaceClass}`}
          >
            <div className={`px-4 py-3 border-b ${headerBorderClass} flex items-center justify-between gap-3`}>
              <div className="flex items-center gap-2 min-w-0">
                <ListTree className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0070F3]' : 'text-[#38A8FF]'}`} />
                <span className="text-xs font-bold tracking-tight truncate">{title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[11px] font-mono tabular-nums ${mutedTextClass}`}>
                  {activeIndex + 1}/{headings.length}
                </span>
                <button
                  type="button"
                  onClick={() => setFloatingCollapsed(true)}
                  aria-label="Close Table of Contents"
                  className={`p-1 rounded-lg transition-colors cursor-pointer ${
                    isLight ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Progress track */}
            <div className={`h-0.5 w-full ${isLight ? 'bg-slate-100' : 'bg-white/10'}`}>
              <div
                className={`h-full transition-all duration-150 ${isLight ? 'bg-[#0070F3]' : 'bg-[#38A8FF]'}`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-3">
              {renderTocList(drawerNavRef, 'max-h-64')}
            </div>

            <div className={`px-3 py-2 border-t ${headerBorderClass} flex items-center justify-between text-[11px]`}>
              <span className={`tabular-nums ${mutedTextClass}`}>{progress}% read</span>
              <button
                type="button"
                onClick={handleScrollToTop}
                className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isLight ? 'text-[#0070F3] hover:text-[#0052A3]' : 'text-[#48D8FF] hover:text-white'
                }`}
              >
                <ArrowUp className="w-3 h-3" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setFloatingCollapsed((prev) => !prev)}
          aria-expanded={!floatingCollapsed}
          className={`inline-flex items-center gap-2.5 h-10 px-4 rounded-xl shadow-lg transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA8FF] max-w-full ${
            isLight
              ? 'bg-white/95 border border-slate-200 text-[#071A2F] hover:border-[#0070F3]/50 shadow-slate-900/10'
              : 'bg-[#071A2F]/92 border border-[#38A8FF]/35 text-white hover:border-[#38A8FF]/70 shadow-black/45'
          } backdrop-blur-md`}
        >
          <ListTree className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0070F3]' : 'text-[#38A8FF]'}`} />
          <span className="text-xs font-bold whitespace-nowrap shrink-0">Contents</span>
          {activeHeading && (
            <>
              <span className={`text-xs ${mutedTextClass} hidden sm:inline`} aria-hidden="true">·</span>
              <span className={`text-xs truncate max-w-[140px] sm:max-w-[180px] hidden sm:inline ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                {activeHeading.text}
              </span>
            </>
          )}
          <span className={`text-[11px] font-mono tabular-nums shrink-0 ${isLight ? 'text-slate-500' : 'text-[#48D8FF]'}`}>
            {activeIndex + 1}/{headings.length}
          </span>
        </button>
      </div>
    );
  }

  // Sidebar Mode: Sticky floating desktop rail + Mobile/Tablet bottom-left floating drawer
  return (
    <>
      {/* Desktop Sticky Floating Rail */}
      <aside
        aria-label={title}
        className="hidden lg:block sticky top-28 z-20"
      >
        <div className={`rounded-2xl overflow-hidden ${cardSurfaceClass}`}>
          <div className={`px-5 py-3.5 border-b ${headerBorderClass} flex items-center justify-between gap-2`}>
            <div className="flex items-center gap-2 min-w-0">
              <ListTree className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0070F3]' : 'text-[#38A8FF]'}`} />
              <h2
                data-toc-ignore="true"
                className="text-sm font-bold tracking-tight truncate"
              >
                {title}
              </h2>
            </div>
            <span className={`text-xs font-mono tabular-nums shrink-0 ${mutedTextClass}`}>
              {progress}%
            </span>
          </div>

          {/* Reading Progress Hairline */}
          <div className={`h-0.5 w-full ${isLight ? 'bg-slate-100' : 'bg-white/10'}`}>
            <div
              className={`h-full transition-all duration-150 ${isLight ? 'bg-[#0070F3]' : 'bg-[#38A8FF]'}`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-4">
            {renderTocList(sidebarNavRef, 'max-h-[calc(100vh-16rem)]')}
          </div>

          <div className={`px-5 py-3 border-t ${headerBorderClass} flex items-center justify-between text-xs`}>
            <span className={`tabular-nums ${mutedTextClass}`}>
              Section {activeIndex + 1} of {headings.length}
            </span>
            <button
              type="button"
              onClick={handleScrollToTop}
              className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isLight ? 'text-[#0070F3] hover:text-[#0052A3]' : 'text-[#48D8FF] hover:text-white'
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet Floating Bottom-Left Trigger + Popover Drawer */}
      <div className="lg:hidden fixed bottom-5 left-5 z-40 max-w-[calc(100vw-6.5rem)]">
        {drawerOpen && (
          <div
            role="dialog"
            aria-label={title}
            className={`mb-2.5 w-[min(86vw,22rem)] rounded-2xl overflow-hidden shadow-2xl ${cardSurfaceClass}`}
          >
            <div className={`px-4 py-3 border-b ${headerBorderClass} flex items-center justify-between gap-2`}>
              <div className="flex items-center gap-2 min-w-0">
                <ListTree className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0070F3]' : 'text-[#38A8FF]'}`} />
                <span className="text-xs font-bold truncate">{title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[11px] font-mono tabular-nums ${mutedTextClass}`}>
                  {progress}%
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Table of Contents"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isLight ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`h-0.5 w-full ${isLight ? 'bg-slate-100' : 'bg-white/10'}`}>
              <div
                className={`h-full transition-all duration-150 ${isLight ? 'bg-[#0070F3]' : 'bg-[#38A8FF]'}`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-3">
              {renderTocList(drawerNavRef, 'max-h-72')}
            </div>

            <div className={`px-4 py-2.5 border-t ${headerBorderClass} flex items-center justify-between text-xs`}>
              <span className={`tabular-nums ${mutedTextClass}`}>
                Section {activeIndex + 1} of {headings.length}
              </span>
              <button
                type="button"
                onClick={handleScrollToTop}
                className={`inline-flex items-center gap-1 font-semibold cursor-pointer whitespace-nowrap ${
                  isLight ? 'text-[#0070F3]' : 'text-[#48D8FF]'
                }`}
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          className={`inline-flex items-center gap-2 h-11 px-4 rounded-xl shadow-lg transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA8FF] max-w-full ${
            isLight
              ? 'bg-white/95 border border-slate-200 text-[#071A2F] hover:border-[#0070F3]/50 shadow-slate-900/15'
              : 'bg-[#071A2F]/92 border border-[#38A8FF]/35 text-white hover:border-[#38A8FF]/70 shadow-black/45'
          } backdrop-blur-md`}
        >
          <ListTree className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0070F3]' : 'text-[#38A8FF]'}`} />
          <span className="text-xs font-bold whitespace-nowrap shrink-0">Contents</span>
          <ChevronRight
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${drawerOpen ? '-rotate-90' : 'rotate-90'} ${mutedTextClass}`}
          />
          {activeHeading && (
            <span className={`text-xs truncate max-w-[130px] sm:max-w-[200px] hidden sm:inline ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              {activeHeading.text}
            </span>
          )}
          <span className={`text-[11px] font-mono tabular-nums shrink-0 ${isLight ? 'text-slate-500' : 'text-[#48D8FF]'}`}>
            {activeIndex + 1}/{headings.length}
          </span>
        </button>
      </div>
    </>
  );
};
