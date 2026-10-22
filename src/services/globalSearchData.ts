import { BlogPost } from './blogService';

export type SearchResultType = 'service' | 'case-study' | 'blog' | 'industry' | 'page';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
  description: string;
  path: string;
  tags: string[];
  badge?: string;
  metrics?: string;
  category?: string;
}

export const STATIC_SEARCH_ITEMS: SearchResultItem[] = [
  // --- Services ---
  {
    id: 'service-digital-marketing',
    type: 'service',
    title: 'Full-Funnel Digital Marketing',
    subtitle: 'Synchronized Acquisition Architecture That Converts',
    description: 'Coordinated acquisition systems combining paid search, performance social ads, conversion landing pages, and qualification funnels.',
    path: '/services/digital-marketing',
    tags: ['digital marketing', 'marketing strategy', 'acquisition', 'funnel', 'growth', 'b2b', 'multi-channel'],
    badge: 'Holistic Growth',
    category: 'Digital Marketing',
  },
  {
    id: 'service-lead-gen',
    type: 'service',
    title: 'High-Converting Lead Generation',
    subtitle: 'Predictable Inbound Client Pipelines',
    description: 'Automated acquisition systems capturing qualified buyers with survey gating, CRM routing, and instant WhatsApp alerts.',
    path: '/services/lead-generation',
    tags: ['lead gen', 'funnel', 'crm', 'zapier', 'conversion', 'b2b', 'leads', 'inbound'],
    badge: 'Popular Service',
    category: 'Full-Funnel Acquisition',
  },
  {
    id: 'service-google-ads',
    type: 'service',
    title: 'Google Ads & High-Intent Search',
    subtitle: 'Capture Active Buyers at the Exact Moment of Intent',
    description: 'Precision search query harvesting, Performance Max asset management, Single-Theme Ad Groups (STAG), and negative keyword pruning.',
    path: '/services?service=google-ads',
    tags: ['google ads', 'adwords', 'ppc', 'search ads', 'pmax', 'performance max', 'roas', 'cpc'],
    badge: 'High Intent',
    category: 'Paid Search',
  },
  {
    id: 'service-meta-ads',
    type: 'service',
    title: 'Meta Ads (Facebook & Instagram)',
    subtitle: 'Scalable Brand Awareness & Dynamic Retargeting',
    description: 'High-converting video reels, carousels, Advantage+ shopping campaigns, Meta Conversions API (CAPI), and lookalike scaling.',
    path: '/services?service=meta-ads',
    tags: ['meta ads', 'facebook ads', 'instagram ads', 'capi', 'retargeting', 'creatives', 'ugc'],
    badge: 'Scale Engine',
    category: 'Paid Social',
  },
  {
    id: 'service-web-development',
    type: 'service',
    title: 'Conversion Web & Landing Page Engineering',
    subtitle: 'Sub-Second Speeds & High-Conversion Architectures',
    description: 'Custom React & TypeScript landing pages engineered for 95+ PageSpeed scores, zero friction, and high conversion rates.',
    path: '/services?service=web-development',
    tags: ['web development', 'landing page', 'react', 'typescript', 'speed', 'design', 'conversion rate'],
    badge: 'Technical Asset',
    category: 'Web Engineering',
  },
  {
    id: 'service-social-media',
    type: 'service',
    title: 'Strategic Social Media & Content Growth',
    subtitle: 'Build Long-Term Digital Brand Equity & Community Trust',
    description: 'Organic content distribution, executive LinkedIn branding, and multi-platform authority positioning.',
    path: '/services/social-media',
    tags: ['social media', 'organic', 'content', 'branding', 'linkedin', 'instagram', 'community'],
    badge: 'Brand Authority',
    category: 'Organic Growth',
  },
  {
    id: 'service-seo',
    type: 'service',
    title: 'Search Engine Optimization (SEO)',
    subtitle: 'Technical Cleanliness, Topical Authority & Sustainable Rankings',
    description: 'Technical site audits, Schema JSON-LD structured data, on-page semantic architecture, and Google Business Profile local dominance.',
    path: '/services/seo',
    tags: ['seo', 'search engine optimization', 'technical seo', 'schema', 'google maps', 'local seo', 'rankings'],
    badge: 'Organic Growth',
    category: 'SEO',
  },

  // --- Case Studies ---
  {
    id: 'case-real-estate',
    type: 'case-study',
    title: 'Apex Horizon Properties — $3.2M+ Real Estate Pipeline',
    subtitle: 'Dhaka & Dubai Luxury Real Estate Expansion',
    description: 'Generated $3,240,000+ in verified property pipeline, cut Cost Per Qualified Lead by 64%, and booked 78 qualified site showings in 60 days.',
    path: '/case-studies',
    tags: ['real estate', 'dubai', 'dhaka', 'luxury property', 'leads', 'meta ads', 'google ads', 'case study', 'roi'],
    badge: '$3.2M Pipeline',
    metrics: '78 Showings • $22.40 CPL',
    category: 'Real Estate',
  },
  {
    id: 'case-healthcare',
    type: 'case-study',
    title: 'NovaCare Dental — +310% Cosmetic Dentistry Bookings',
    subtitle: 'Specialty Healthcare & Implant Appointments',
    description: 'Scaled cosmetic dental bookings by 310% in 90 days, reduced cost-per-booking by 68% to $34.50, and achieved 4.8x Google Search ROAS.',
    path: '/case-studies',
    tags: ['healthcare', 'dental', 'clinic', 'medical', 'appointments', 'local search', 'whatsapp', 'case study'],
    badge: '+310% Bookings',
    metrics: '4.8x ROAS • 91% Show Rate',
    category: 'Healthcare',
  },
  {
    id: 'case-b2b',
    type: 'case-study',
    title: 'Strata Cloud Solutions — Enterprise IT Inbound Contracts',
    subtitle: 'Full-Funnel LinkedIn & High-Intent Search Funnels',
    description: 'Generated 42 qualified enterprise discovery calls, built an $840,000 corporate pipeline, and added $210,000 in closed ARR.',
    path: '/case-studies',
    tags: ['b2b', 'it consultancy', 'enterprise', 'saas', 'pipeline', 'lead generation', 'arr', 'case study'],
    badge: '$840K Pipeline',
    metrics: '42 Enterprise Calls • 28.4% Opt-in',
    category: 'B2B Services',
  },
  {
    id: 'case-ecommerce',
    type: 'case-study',
    title: 'Aura Lifestyle — 4.2x Blended ROAS & 185% Revenue Surge',
    subtitle: 'D2C E-Commerce Q4 Scaling Sprint',
    description: 'Implemented Meta Conversions API (CAPI), video UGC creative testing sprints, and recovered 22.3% abandoned carts to surge quarterly revenue by 185%.',
    path: '/case-studies',
    tags: ['ecommerce', 'roas', 'fashion', 'd2c', 'meta capi', 'revenue', 'ugc', 'case study'],
    badge: '4.2x ROAS',
    metrics: '+185% Growth • 22.3% Recovery',
    category: 'E-Commerce',
  },

  // --- Industries ---
  {
    id: 'industry-real-estate',
    type: 'industry',
    title: 'Real Estate & Property Developers',
    subtitle: 'High-Net-Worth Investor Acquisition',
    description: 'Qualification surveys filtering pre-approved luxury buyers and automated WhatsApp tour scheduling.',
    path: '/industries',
    tags: ['real estate', 'property', 'developers', 'apartments', 'investors', 'industry'],
    badge: 'Vertical Playbook',
    metrics: '$18 - $35 CPL',
    category: 'Industries',
  },
  {
    id: 'industry-healthcare',
    type: 'industry',
    title: 'Healthcare, Dental & Specialized Clinics',
    subtitle: 'Patient Acquisition & Doctor Appointment Systems',
    description: 'HIPAA-conscious messaging, single-theme local search campaigns, and one-tap WhatsApp instant booking.',
    path: '/industries',
    tags: ['healthcare', 'clinic', 'dentist', 'doctors', 'patients', 'medical', 'industry'],
    badge: 'Vertical Playbook',
    metrics: '$25 - $45 CPL',
    category: 'Industries',
  },
  {
    id: 'industry-b2b',
    type: 'industry',
    title: 'B2B & Professional Consultancies',
    subtitle: 'Executive Decision Maker Targeting',
    description: 'Gated benchmark reports, high-intent Google search for software terms, and dynamic retargeting sequences.',
    path: '/industries',
    tags: ['b2b', 'consulting', 'corporate', 'executives', 'cto', 'enterprise', 'industry'],
    badge: 'Vertical Playbook',
    metrics: '$45 - $95 Discovery Call',
    category: 'Industries',
  },
  {
    id: 'industry-ecommerce',
    type: 'industry',
    title: 'E-Commerce & High-Growth D2C Brands',
    subtitle: 'Omnichannel Media Buying & Conversion Architecture',
    description: 'Advantage+ creative sprints, server-side tracking, and sub-second headless storefront optimization.',
    path: '/industries',
    tags: ['ecommerce', 'd2c', 'retail', 'shopify', 'online store', 'shopping', 'industry'],
    badge: 'Vertical Playbook',
    metrics: '3.5x - 5.0x Target ROAS',
    category: 'Industries',
  },

  // --- Pages & Hubs ---
  {
    id: 'page-process',
    type: 'page',
    title: '5-Stage Growth Methodology (Think to Grow)',
    subtitle: 'Systematic Execution Framework',
    description: 'From initial audit and strategy design to campaign deployment, algorithmic optimization, and compounding scaling.',
    path: '/process',
    tags: ['process', 'methodology', 'framework', 'think to grow', 'stages', 'strategy'],
    badge: 'Our Protocol',
    category: 'Methodology',
  },
  {
    id: 'page-about',
    type: 'page',
    title: 'About Shantono Mitra & LogicSphere Solutions',
    subtitle: 'Founder Leadership & Agency Philosophy',
    description: 'The story and performance-first commitment of LogicSphere Solutions, founded by Shantono Mitra.',
    path: '/about',
    tags: ['about', 'shantono mitra', 'founder', 'ceo', 'team', 'agency', 'leadership'],
    badge: 'Leadership',
    category: 'Agency',
  },
  {
    id: 'page-contact',
    type: 'page',
    title: 'Contact Us & Free Strategic Audit',
    subtitle: 'Schedule a 1-on-1 Growth Discovery Call',
    description: 'Direct inquiry channel to discuss ad campaigns, landing page builds, or custom marketing audits with our strategists.',
    path: '/contact',
    tags: ['contact', 'audit', 'consultation', 'phone', 'email', 'meeting', 'quote'],
    badge: 'Get In Touch',
    category: 'Contact',
  },
  {
    id: 'page-sitemap',
    type: 'page',
    title: 'Website Sitemap & SEO Architecture Directory',
    subtitle: 'XML and HTML Crawl Directory',
    description: 'Complete list of all website routes, priority indexes, and Google Search Console submission instructions.',
    path: '/sitemap',
    tags: ['sitemap', 'seo', 'index', 'robots', 'xml', 'directory'],
    badge: 'SEO Index',
    category: 'Navigation',
  },
  {
    id: 'page-seo-tools',
    type: 'page',
    title: 'Free SEO Tools Suite',
    subtitle: 'Free Technical SEO & Performance Toolkit',
    description: 'Central suite for website SEO auditing, Schema.org JSON-LD generation, and Google PageSpeed Core Web Vitals diagnostics.',
    path: '/seo-tools',
    tags: ['seo tools', 'free seo', 'tools', 'schema', 'pagespeed', 'audit', 'fixes', 'generator'],
    badge: 'Tool Suite',
    category: 'Free Tools',
  },
  {
    id: 'page-seo-audit',
    type: 'page',
    title: 'Website SEO Auditor & Fix Center',
    subtitle: 'Multi-Page Crawler & Automated Remediation',
    description: 'Crawl and audit up to 10 pages for 25+ ranking signals, duplicate titles, canonical tags, and mobile readiness with copy-paste code fixes.',
    path: '/seo-tools/audit',
    tags: ['seo', 'seo audit', 'audit', 'fix', 'meta tags', 'schema', 'headings', 'code fix', 'crawler', 'tool'],
    badge: 'Auditor',
    category: 'Free Tools',
  },
  {
    id: 'page-schema-generator',
    type: 'page',
    title: 'Schema Markup Generator (JSON-LD)',
    subtitle: 'Structured Data for Rich Snippets',
    description: 'Generate valid Schema.org structured data for Organizations, Local Businesses, Articles, Products, FAQs, and Breadcrumbs.',
    path: '/seo-tools/schema-generator',
    tags: ['schema', 'json-ld', 'structured data', 'rich snippets', 'organization', 'faq', 'product', 'generator'],
    badge: 'Generator',
    category: 'Free Tools',
  },
  {
    id: 'page-pagespeed',
    type: 'page',
    title: 'Google PageSpeed & Core Web Vitals Analyzer',
    subtitle: 'Lighthouse Performance & Speed Metrics',
    description: 'Analyze real Google PageSpeed Insights, LCP, INP, CLS, and actionable high-impact speed optimizations.',
    path: '/seo-tools/page-speed',
    tags: ['pagespeed', 'core web vitals', 'lcp', 'cls', 'inp', 'speed', 'performance', 'lighthouse'],
    badge: 'Speed Tool',
    category: 'Free Tools',
  },
  {
    id: 'page-dashboard',
    type: 'page',
    title: 'Admin Leads & Inquiries Dashboard',
    subtitle: 'Secure Client Inquiries Management',
    description: 'Real-time database portal for viewing incoming consultation requests, filter leads, and track pipeline status.',
    path: '/dashboard',
    tags: ['dashboard', 'admin', 'leads', 'inquiries', 'crm', 'database'],
    badge: 'Portal',
    category: 'Admin',
  },
];

export const POPULAR_SEARCH_PROMPTS = [
  'Free SEO Audit Tool',
  'Google Ads ROAS',
  'Real Estate Pipeline',
  'Meta CAPI Retargeting',
  'Dental Leads',
  'Conversion Landing Pages',
  'Shantono Mitra',
  'B2B Discovery Calls',
];

/**
 * Searches across static catalog items and dynamic blog posts
 */
export function searchAllItems(
  query: string,
  categoryFilter: string = 'all',
  blogPosts: BlogPost[] = []
): SearchResultItem[] {
  const cleanQuery = query.trim().toLowerCase();

  // Map dynamic blogs to SearchResultItem format
  const blogItems: SearchResultItem[] = blogPosts.map((blog) => ({
    id: `blog-${blog.id || blog.slug}`,
    type: 'blog',
    title: blog.title,
    subtitle: `${blog.category} • ${blog.readingTime}`,
    description: blog.excerpt,
    path: `/blog/${encodeURIComponent(blog.slug || blog.id)}`,
    tags: [
      'blog',
      'article',
      'insights',
      blog.category.toLowerCase(),
      ...(blog.tags || []).map((t) => t.toLowerCase()),
      blog.author?.name?.toLowerCase() || '',
    ],
    badge: 'Blog Post',
    category: blog.category,
  }));

  const allItems: SearchResultItem[] = [...STATIC_SEARCH_ITEMS, ...blogItems];

  if (!cleanQuery) {
    if (categoryFilter === 'all') return allItems;
    return allItems.filter((item) => item.type === categoryFilter);
  }

  const queryTerms = cleanQuery.split(/\s+/).filter(Boolean);

  const scoredItems = allItems
    .map((item) => {
      // Filter by category if specified
      if (categoryFilter !== 'all' && item.type !== categoryFilter) {
        return { item, score: -1 };
      }

      let score = 0;
      const titleLower = item.title.toLowerCase();
      const subtitleLower = (item.subtitle || '').toLowerCase();
      const descLower = item.description.toLowerCase();
      const tagsJoined = item.tags.join(' ').toLowerCase();
      const categoryLower = (item.category || '').toLowerCase();

      // Exact title match
      if (titleLower === cleanQuery) {
        score += 250;
      } else if (titleLower.startsWith(cleanQuery)) {
        score += 150;
      } else if (titleLower.includes(cleanQuery)) {
        score += 100;
      }

      // Exact phrase match in subtitle or description
      if (subtitleLower.includes(cleanQuery)) {
        score += 60;
      }
      if (descLower.includes(cleanQuery)) {
        score += 40;
      }
      if (tagsJoined.includes(cleanQuery)) {
        score += 50;
      }
      if (categoryLower.includes(cleanQuery)) {
        score += 45;
      }

      // Check each term match
      let termMatches = 0;
      for (const term of queryTerms) {
        let matchedThisTerm = false;
        if (titleLower.includes(term)) {
          score += 35;
          matchedThisTerm = true;
        }
        if (tagsJoined.includes(term)) {
          score += 20;
          matchedThisTerm = true;
        }
        if (subtitleLower.includes(term)) {
          score += 15;
          matchedThisTerm = true;
        }
        if (descLower.includes(term)) {
          score += 10;
          matchedThisTerm = true;
        }
        if (categoryLower.includes(term)) {
          score += 15;
          matchedThisTerm = true;
        }

        if (matchedThisTerm) {
          termMatches++;
        }
      }

      // Bonus if all terms matched
      if (termMatches === queryTerms.length) {
        score += 50;
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  return scoredItems;
}
