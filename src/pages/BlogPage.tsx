import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  subscribeAllBlogs,
  BlogPost,
  BLOG_CATEGORIES,
  getCachedBlogs
} from '../services/blogService';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { FloatingTableOfContents } from '../components/FloatingTableOfContents';
import {
  BookOpen,
  Search,
  Clock,
  User,
  ArrowRight,
  Share2,
  X,
  MessageCircle,
  Sparkles,
  Calendar,
  Tag,
  CheckCircle2,
  TrendingUp,
  ChevronRight
} from 'lucide-react';

interface BlogPageProps {
  onOpenConsultation: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenConsultation }) => {
  const [blogs, setBlogs] = useState<BlogPost[]>(getCachedBlogs);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const resourcesContentRef = useRef<HTMLDivElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const modalArticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = subscribeAllBlogs((data) => {
      // Filter for published posts on public view
      setBlogs(data.filter((b) => b.published !== false));
    });
    return () => unsubscribe();
  }, []);

  // Check URL parameters on load or blogs update to auto-open shared blog article
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const targetId = params.get('post') || params.get('id');
      if (targetId && blogs.length > 0) {
        const found = blogs.find((b) => b.id === targetId);
        if (found) {
          setReadingPost(found);
        }
      }
    } catch (e) {
      console.warn('URL param parse error:', e);
    }
  }, [blogs]);

  const filteredBlogs = blogs.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      post.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      selectedCategory.toLowerCase().includes(post.category.toLowerCase());

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      (post.tags && post.tags.some((t) => t.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const standardPosts = filteredBlogs.length > 0 ? filteredBlogs.slice(1) : [];

  const handleShare = (post: BlogPost) => {
    const postUrl = `${window.location.origin}/blog/${encodeURIComponent(post.slug)}`;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: postUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(postUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-transparent text-white">
      {/* 1. Header Banner */}
      <section className="bg-transparent text-white py-14 sm:py-18 border-b border-white/10 relative overflow-hidden backdrop-blur-[2px]">
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#38A8FF]/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-24 w-80 h-80 bg-[#48D8FF]/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38A8FF]/15 border border-[#38A8FF]/30 text-xs font-bold text-[#48D8FF] uppercase tracking-wider mb-4 shadow-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>LogicSphere Growth Insights</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-md"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            Strategy, Media Buying & Growth Engineering
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed drop-shadow-sm">
            Data-backed perspectives on scaling Google & Meta Ads, conversion-optimized landing pages, and predictable client acquisition frameworks.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title, topic, or keyword..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38A8FF] shadow-lg"
            />
          </div>

          {/* Quick link to interactive unit economics calculator */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 hover:text-[#48D8FF] transition-all"
            >
              <span>Open Break-Even ROAS Calculator &amp; Study Tracks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Tracked Resources & Editorial Content */}
      <div ref={resourcesContentRef}>
        {/* Category Filter Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
          <h2 id="topic-categories" className="sr-only">
            Browse by Topic
          </h2>
          <div className="bg-transparent backdrop-blur-md rounded-2xl p-3 shadow-md border border-white/15 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#38A8FF] text-[#061426] shadow-md font-extrabold'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Main Articles Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-transparent rounded-3xl border border-white/15 p-8 shadow-sm backdrop-blur-[2px]">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No Articles Found</h3>
            <p className="text-sm text-slate-300 mt-1">
              Try selecting a different category or adjusting your search keywords.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* Featured Hero Article */}
            {featuredPost && (
              <div>
                <h2
                  id="featured-strategy"
                  className="text-xl font-extrabold text-white mb-5 flex items-center gap-2 drop-shadow-sm scroll-mt-28"
                >
                  <Sparkles className="w-5 h-5 text-[#38A8FF]" />
                  <span>Featured Strategy Guide</span>
                </h2>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="bg-transparent rounded-3xl border border-white/15 overflow-hidden shadow-sm hover:border-[#38A8FF]/50 hover:shadow-xl transition-all duration-300 block group backdrop-blur-[2px]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
                    <div className="lg:col-span-7 aspect-video lg:aspect-auto lg:h-[380px] overflow-hidden relative">
                      <img
                        src={featuredPost.coverImage}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#061426]/80 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider">
                        Featured Strategy
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 text-xs text-slate-300 font-semibold mb-3">
                          <span className="text-[#48D8FF] bg-[#38A8FF]/15 px-2.5 py-1 rounded-full border border-[#38A8FF]/20">
                            {featuredPost.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {featuredPost.readingTime}
                          </span>
                        </div>

                        <h3
                          data-toc-ignore="true"
                          className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#48D8FF] transition-colors leading-tight mb-4 drop-shadow-sm"
                          style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                        >
                          {featuredPost.title}
                        </h3>

                      <p className="text-sm text-slate-200 line-clamp-3 leading-relaxed mb-6">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#38A8FF]/20 text-[#48D8FF] border border-[#38A8FF]/30 flex items-center justify-center font-bold text-xs">
                          {featuredPost.author.name.charAt(0)}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white block">
                            {featuredPost.author.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            {featuredPost.author.title}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#48D8FF] group-hover:translate-x-1 transition-transform">
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Grid of Remaining Articles */}
            {standardPosts.length > 0 && (
              <div>
                <h2
                  id="latest-perspectives"
                  className="text-xl font-extrabold text-white mb-6 flex items-center gap-2 drop-shadow-sm scroll-mt-28"
                >
                  <TrendingUp className="w-5 h-5 text-[#38A8FF]" />
                  <span>Latest Agency Perspectives</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {standardPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      className="bg-transparent rounded-3xl border border-white/15 overflow-hidden shadow-sm hover:border-[#38A8FF]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group backdrop-blur-[2px]"
                    >
                      <div>
                        <div className="aspect-video overflow-hidden relative">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#061426]/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold">
                            {post.category}
                          </span>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold mb-2">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {post.readingTime}
                            </span>
                            <span>&middot;</span>
                            <span>
                              Updated {new Date(post.updatedAt || post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>

                          <h4
                            className="text-lg font-bold text-white group-hover:text-[#48D8FF] transition-colors line-clamp-2 leading-snug mb-3 drop-shadow-sm"
                            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
                          >
                            {post.title}
                          </h4>

                          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0 border-t border-white/10 flex items-center justify-between mt-4">
                        <span className="text-xs font-semibold text-slate-300">
                          {post.author.name}
                        </span>

                        <span className="text-xs font-bold text-[#48D8FF] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>Read</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            </div>
          )}

          {/* Topic Index & Editorial Consultation Band */}
          <section className="mt-14 pt-10 border-t border-white/10">
            <h2
              id="topic-directory"
              className="text-xl font-extrabold text-white mb-3 scroll-mt-28"
            >
              Core Knowledge Disciplines
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mb-6">
              Filter articles by focus area or open any guide to explore structured step-by-step frameworks and interactive section navigation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {BLOG_CATEGORIES.filter((cat) => cat !== 'All').slice(0, 8).map((cat) => {
                const count = blogs.filter(
                  (b) =>
                    b.category.toLowerCase().includes(cat.toLowerCase()) ||
                    cat.toLowerCase().includes(b.category.toLowerCase())
                ).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      window.scrollTo({ top: 320, behavior: 'smooth' });
                    }}
                    className="text-left p-4 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#38A8FF]/45 transition-all cursor-pointer group"
                  >
                    <span className="text-sm font-bold text-white group-hover:text-[#48D8FF] transition-colors block">
                      {cat}
                    </span>
                    <span className="text-xs text-slate-400 tabular-nums mt-1 block">
                      {count} {count === 1 ? 'article' : 'articles'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Floating Table of Contents on Blog & Resources Hub */}
      {!readingPost && (
        <FloatingTableOfContents
          containerRef={resourcesContentRef}
          contentKey={`${selectedCategory}-${filteredBlogs.length}`}
          mode="floating"
          surface="auto"
          title="Resources Contents"
        />
      )}

      {/* 4. Full Article Reader Modal */}
      {readingPost && (
        <div className="fixed inset-0 z-50 bg-[#071A2F]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div
            ref={modalScrollRef}
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative my-auto"
          >
            
            {/* Top Close Bar */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 p-4 px-6 flex items-center justify-between z-20">
              <span className="text-xs font-bold text-[#0070F3] uppercase tracking-wider">
                {readingPost.category}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleShare(readingPost)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5"
                  title="Share Article"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{copiedShare ? 'Copied Link!' : 'Share'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReadingPost(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Close Reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-6 sm:p-10 space-y-6">
              <h1
                className="text-2xl sm:text-4xl font-extrabold text-[#071A2F] tracking-tight leading-tight"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                {readingPost.title}
              </h1>

              {/* Author & Meta */}
              <div className="flex items-center gap-3 py-3 border-y border-slate-100 text-xs text-slate-500">
                <div className="w-9 h-9 rounded-full bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center font-bold text-sm">
                  {readingPost.author.name.charAt(0)}
                </div>
                <div>
                  <span className="font-bold text-[#071A2F] block">
                    {readingPost.author.name}
                  </span>
                  <span>{readingPost.author.title}</span>
                </div>
                <div className="ml-auto text-right">
                  <span className="block font-medium">{readingPost.readingTime}</span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(readingPost.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Featured Image */}
              {readingPost.coverImage && (
                <div className="rounded-2xl overflow-hidden aspect-video bg-slate-100 shadow-md">
                  <img
                    src={readingPost.coverImage}
                    alt={readingPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Excerpt Lead */}
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed italic border-l-4 border-[#2EA8FF] pl-4 py-1 bg-slate-50 rounded-r-xl">
                {readingPost.excerpt}
              </p>

              {/* Full Article Body */}
              <div ref={modalArticleRef}>
                <MarkdownRenderer content={readingPost.content} />
              </div>

              {/* Tags */}
              {readingPost.tags && readingPost.tags.length > 0 && (
                <div className="pt-4 flex flex-wrap gap-2">
                  {readingPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
                    >
                      <Tag className="w-3 h-3 text-slate-400" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Bottom Conversion Callout */}
              <div className="mt-10 p-6 rounded-2xl bg-[#071A2F] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                <div>
                  <h4 className="text-base font-bold text-white">
                    Want to apply these strategies to your business?
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Schedule a 1-on-1 strategy call with Shantono Mitra or send an inquiry directly on WhatsApp.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => {
                      setReadingPost(null);
                      onOpenConsultation();
                    }}
                    className="px-5 py-2.5 rounded-xl font-bold text-[#071A2F] bg-white hover:bg-slate-100 text-xs transition-colors cursor-pointer"
                  >
                    Request Strategy Call
                  </button>

                  <a
                    href="https://wa.me/8801618921651"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors flex items-center justify-center"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                  </a>
                </div>
              </div>

            </div>

            <FloatingTableOfContents
              containerRef={modalArticleRef}
              scrollContainerRef={modalScrollRef}
              contentKey={readingPost.id}
              mode="floating"
              surface="light"
              title="Article Contents"
            />
          </div>
        </div>
      )}

    </div>
  );
};
