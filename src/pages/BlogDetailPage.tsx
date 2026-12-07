import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogBySlug, getBlogBySlugRemote, getAllBlogs, subscribeAllBlogs, BlogPost } from '../services/blogService';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { FloatingTableOfContents } from '../components/FloatingTableOfContents';
import {
  ChevronRight,
  Clock,
  Calendar,
  Share2,
  Check,
  ArrowLeft,
  ArrowRight,
  User,
  Tag,
  CheckCircle2,
  BookOpen,
  MessageCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  FileText
} from 'lucide-react';

interface BlogDetailPageProps {
  onOpenConsultation: () => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onOpenConsultation }) => {
  const { slug } = useParams<{ slug: string }>();
  const [copiedShare, setCopiedShare] = useState(false);
  const [post, setPost] = useState<BlogPost | null>(() => (slug ? getBlogBySlug(slug) || null : null));
  const [notFound, setNotFound] = useState<boolean>(false);
  const [allBlogs, setAllBlogs] = useState<BlogPost[]>(getAllBlogs);
  const articleContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!slug) return;
    let isCancelled = false;
    setNotFound(false);

    const cached = getBlogBySlug(slug);
    if (cached) {
      setPost(cached);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      getBlogBySlugRemote(slug).then((remoteMatch) => {
        if (isCancelled) return;
        if (remoteMatch) {
          setPost(remoteMatch);
          setNotFound(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    let snapshotCount = 0;
    const unsubscribe = subscribeAllBlogs((posts) => {
      if (isCancelled) return;
      snapshotCount++;
      setAllBlogs(posts);
      const match = posts.find((b) => b.slug === slug || b.id === slug);
      if (match) {
        setPost(match);
        setNotFound(false);
      } else if (snapshotCount >= 2 && !getBlogBySlug(slug)) {
        setNotFound(true);
      }
    });

    const fallbackTimer = setTimeout(() => {
      if (isCancelled) return;
      setPost((current) => {
        if (!current) {
          setNotFound(true);
        }
        return current;
      });
    }, 8000);

    return () => {
      isCancelled = true;
      clearTimeout(fallbackTimer);
      unsubscribe();
    };
  }, [slug]);

  // Dynamic SEO & Structured Data updates for the specific article
  useEffect(() => {
    if (notFound) {
      document.title = 'Article Not Found | LogicSphere Solutions';
      let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
      return;
    }

    if (!post) return;

    const pageTitle = `${post.title} | LogicSphere Solutions Resources`;
    const pageDescription = post.metaDescription || post.excerpt;
    const currentUrl = `https://www.logicspheresolutions.online/blog/${post.slug}`;
    const rawCover = post.coverImage || '/images/blog/paid-search.jpg';
    const resolvedCoverImage = rawCover.startsWith('http')
      ? rawCover
      : rawCover.startsWith('data:')
        ? 'https://www.logicspheresolutions.online/images/blog/paid-search.jpg'
        : `https://www.logicspheresolutions.online${rawCover}`;

    document.title = pageTitle;

    // Helper to safely set meta tags
    const updateOrCreateMeta = (key: 'name' | 'property', attr: string, value: string) => {
      let el = document.querySelector(`meta[${key}="${attr}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(key, attr);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    updateOrCreateMeta('name', 'description', pageDescription);
    updateOrCreateMeta('property', 'og:title', pageTitle);
    updateOrCreateMeta('property', 'og:description', pageDescription);
    updateOrCreateMeta('property', 'og:url', currentUrl);
    updateOrCreateMeta('property', 'og:type', 'article');
    updateOrCreateMeta('property', 'og:image', resolvedCoverImage);
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', pageTitle);
    updateOrCreateMeta('name', 'twitter:description', pageDescription);
    updateOrCreateMeta('name', 'twitter:image', resolvedCoverImage);

    // Canonical link tag
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // Article & Breadcrumb Schema.org JSON-LD
    const articleSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${currentUrl}#article`,
          isPartOf: {
            '@type': 'WebSite',
            '@id': 'https://www.logicspheresolutions.online/#website',
            name: 'LogicSphere Solutions',
            url: 'https://www.logicspheresolutions.online',
          },
          headline: post.title,
          description: pageDescription,
          url: currentUrl,
          image: resolvedCoverImage,
          datePublished: post.createdAt,
          dateModified: post.updatedAt,
          inLanguage: 'en-US',
          author: {
            '@type': 'Person',
            name: post.author.name,
            jobTitle: post.author.title,
            url: 'https://www.logicspheresolutions.online/about',
          },
          publisher: {
            '@type': 'Organization',
            name: 'LogicSphere Solutions',
            url: 'https://www.logicspheresolutions.online',
            logo: 'https://www.logicspheresolutions.online/logo.svg',
          },
          mainEntityOfPage: currentUrl,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${currentUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.logicspheresolutions.online/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Resources & Blog',
              item: 'https://www.logicspheresolutions.online/blog',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: currentUrl,
            },
          ],
        },
      ],
    };

    let schemaTag = document.getElementById('article-jsonld') as HTMLScriptElement | null;
    if (!schemaTag) {
      schemaTag = document.createElement('script');
      schemaTag.id = 'article-jsonld';
      schemaTag.type = 'application/ld+json';
      document.head.appendChild(schemaTag);
    }
    schemaTag.textContent = JSON.stringify(articleSchema, null, 2);

    return () => {
      if (schemaTag && schemaTag.parentNode) {
        schemaTag.parentNode.removeChild(schemaTag);
      }
    };
  }, [post, notFound]);

  if (notFound) {
    return (
      <section className="pt-32 pb-24 min-h-screen bg-[#F7FAFC] text-[#0B1726] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center">
          <h1 className="text-2xl font-extrabold text-[#071A2F] mb-3">
            Article Not Found
          </h1>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            The requested guide could not be found or may have been moved. Browse all published digital marketing and software engineering articles in our editorial library.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white font-bold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Editorial Library</span>
          </Link>
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F7FAFC] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#0070F3]" />
      </div>
    );
  }

  const relatedPosts = allBlogs
    .filter((b) => b.id !== post.id && (b.category === post.category || b.published))
    .slice(0, 3);

  const handleShare = (network?: 'twitter' | 'linkedin' | 'whatsapp') => {
    const currentUrl = `https://www.logicspheresolutions.online/blog/${post.slug}`;
    const text = `${post.title} — via LogicSphere Solutions`;

    if (network === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(currentUrl)}`, '_blank');
      return;
    }
    if (network === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
      return;
    }
    if (network === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${currentUrl}`)}`, '_blank');
      return;
    }

    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: currentUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(currentUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <article className="pt-24 pb-20 bg-[#F7FAFC] text-[#0B1726] min-h-screen">
      {/* 1. Header & Breadcrumb Strip */}
      <section className="bg-gradient-to-b from-[#071A2F] via-[#0A223E] to-[#071A2F] text-white py-14 sm:py-18 border-b border-[#0D2A4A] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#2EA8FF]/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-24 w-80 h-80 bg-[#0070F3]/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#2EA8FF] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <Link to="/blog" className="hover:text-[#2EA8FF] transition-colors">Resources</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-400 hidden sm:inline">{post.category}</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" />
            <span className="text-[#2EA8FF] truncate max-w-xs">{post.title}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EA8FF]/15 border border-[#2EA8FF]/30 text-xs font-bold text-[#2EA8FF] uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>

          <h1
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            {post.title}
          </h1>

          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#2EA8FF] text-[#071A2F] font-bold text-sm flex items-center justify-center">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <span className="font-bold text-white block">{post.author.name}</span>
                <span className="text-[11px] text-slate-400">{post.author.title}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-slate-400 ml-auto">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#2EA8FF]" />
                <span>{post.readingTime}</span>
              </span>
              <span>&middot;</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2EA8FF]" />
                <span>Published {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
              </span>
              {post.updatedAt && (
                <>
                  <span>&middot;</span>
                  <span className="text-slate-300 font-medium">
                    Updated {new Date(post.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid with Floating Table of Contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 min-w-0">
            {/* Cover Image */}
            {post.coverImage && (
              <div className="rounded-3xl overflow-hidden aspect-video bg-slate-100 shadow-xl border border-slate-200 mb-8">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Lead Excerpt */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm mb-8">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {post.excerpt}
              </p>
            </div>

            {/* Tracked Article Scope: Takeaways + Full Body */}
            <div ref={articleContentRef}>
              {/* Key Takeaways Box (AdSense high-value summary) */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="bg-gradient-to-br from-blue-50/70 to-slate-50 p-6 sm:p-8 rounded-3xl border border-blue-100 mb-10 shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-[#0070F3]" />
                    <h2
                      id="key-strategic-takeaways"
                      className="scroll-mt-28 text-base sm:text-lg font-bold text-[#071A2F]"
                    >
                      Key Strategic Takeaways
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {post.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Full Article Body */}
              <div className="bg-white p-6 sm:p-10 xl:p-12 rounded-3xl border border-slate-200 shadow-sm">
                <MarkdownRenderer content={post.content} />
              </div>
            </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="pt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 mr-2">Topics:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-medium shadow-xs"
              >
                <Tag className="w-3 h-3 text-slate-400" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        )}

        {/* Social Share Bar */}
        <div className="mt-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm font-bold text-[#071A2F]">Share this strategic guide:</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleShare('linkedin')}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#0A66C2] hover:text-white text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              LinkedIn
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-black hover:text-white text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              X / Twitter
            </button>
            <button
              onClick={() => handleShare('whatsapp')}
              className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-[#25D366] text-emerald-800 hover:text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={() => handleShare()}
              className="px-3.5 py-2 rounded-xl bg-blue-50 text-[#0070F3] hover:bg-blue-100 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedShare ? 'Copied Link!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Author Credibility Profile Box */}
        <div className="mt-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-[#071A2F] text-[#2EA8FF] flex items-center justify-center font-black text-2xl shrink-0 shadow-md">
            SM
          </div>
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0070F3] uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Reviewed by Agency Leadership</span>
            </div>
            <h3 className="text-lg font-bold text-[#071A2F]">{post.author.name}</h3>
            <p className="text-xs text-slate-500 mb-2">{post.author.title}</p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
              Shantono Mitra is the Founder &amp; CEO of LogicSphere Solutions. He specializes in full-funnel media buying (Google Ads &amp; Meta Ads), high-converting landing page engineering, and custom ERP/POS software architecture.
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              <strong>Editorial Independence Note:</strong> Every guide is reviewed against live ad-platform documentation and technical specifications, updated periodically, and kept independent of automated display advertisements.
            </p>
          </div>
        </div>

        {/* Strategic Next Step CTA Banner */}
        <div className="mt-10 p-8 rounded-3xl bg-gradient-to-r from-[#071A2F] via-[#0D2A4A] to-[#071A2F] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-[#0D2A4A]">
          <div>
            <h4 className="text-xl font-extrabold text-white mb-2">
              Want to Implement These Strategies for Your Business?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Schedule a complimentary 30-minute growth roadmap session with Shantono Mitra. We will inspect your ad accounts or audit your website for free.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-[#2EA8FF] hover:bg-[#2595e6] text-[#071A2F] font-bold text-xs transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              Request Strategy Call
            </button>
            <Link
              to="/services"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors border border-white/15 whitespace-nowrap"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-extrabold text-[#071A2F]">
                Continue Reading
              </h3>
              <Link to="/blog" className="text-xs font-bold text-[#0070F3] hover:underline flex items-center gap-1">
                <span>View All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.slug}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group p-4"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#0070F3] uppercase tracking-wider block mb-1">
                      {related.category}
                    </span>
                    <h4 className="text-sm font-bold text-[#071A2F] group-hover:text-[#0070F3] transition-colors line-clamp-2 mb-2">
                      {related.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 mt-4">
                    <span>{related.readingTime}</span>
                    <span className="text-[#0070F3] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

          </div>

          {/* Floating Sticky Table of Contents Sidebar (Desktop) & Floating Drawer (Mobile/Tablet) */}
          <div className="lg:col-span-4">
            <FloatingTableOfContents
              containerRef={articleContentRef}
              contentKey={post.id}
              mode="sidebar"
              surface="light"
              title="Table of Contents"
            />
          </div>
        </div>
      </div>
    </article>
  );
};
