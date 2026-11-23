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

  {
    id: 'service-software-development',
    type: 'service',
    title: 'Custom Software Development & ERP/POS Systems',
    subtitle: 'Business Management, Inventory, POS, Accounting, CRM/ERP & HR',
    description: 'Bespoke enterprise web and desktop software including Inventory & Stock Control, POS Billing, Double-Entry Accounting, CRM/ERP, HR Payroll, and School/Hospital Systems.',
    path: '/services/software-development',
    tags: ['software development', 'erp', 'pos', 'inventory', 'accounting', 'crm', 'hr', 'school management', 'hospital management'],
    badge: 'Enterprise Software',
    category: 'Software Engineering',
  },

  // --- Solution Blueprints ---
  {
    id: 'case-real-estate',
    type: 'case-study',
    title: 'Real Estate Buyer Qualification & Tour Funnel Blueprint',
    subtitle: 'High-Intent Local Search + Multi-Step Buyer Screening',
    description: 'Architecture combining localized Google Search campaigns, property walkthrough creatives, budget pre-qualification forms, and instant WhatsApp routing.',
    path: '/case-studies',
    tags: ['real estate', 'property', 'leads', 'meta ads', 'google ads', 'blueprint', 'qualification'],
    badge: 'Blueprint',
    metrics: 'WhatsApp Routing • Budget Screening',
    category: 'Real Estate',
  },
  {
    id: 'case-healthcare',
    type: 'case-study',
    title: 'Medical & Dental Clinic Patient Acquisition Blueprint',
    subtitle: 'Policy-Compliant Local Search & Direct Appointment Booking',
    description: 'Architecture pairing educational physician-led ads with fast mobile scheduling pages and LocalBusiness structured data.',
    path: '/case-studies',
    tags: ['healthcare', 'dental', 'clinic', 'medical', 'appointments', 'local search', 'whatsapp', 'blueprint'],
    badge: 'Blueprint',
    metrics: 'Mobile Booking • Policy Compliant',
    category: 'Healthcare',
  },
  {
    id: 'case-b2b',
    type: 'case-study',
    title: 'B2B Enterprise & Custom ERP/POS Rollout Blueprint',
    subtitle: 'Multi-Branch Inventory, POS, Accounting & CRM Integration',
    description: 'End-to-end engineering blueprint for digitizing multi-branch retail, distribution, and corporate service operations with role-based access control.',
    path: '/case-studies',
    tags: ['b2b', 'erp', 'pos', 'enterprise', 'software', 'lead generation', 'crm', 'blueprint'],
    badge: 'Blueprint',
    metrics: 'Multi-Branch • Role-Based Access',
    category: 'B2B & Software',
  },
  {
    id: 'case-ecommerce',
    type: 'case-study',
    title: 'D2C E-Commerce Server-Side Attribution & Creative Blueprint',
    subtitle: 'Meta CAPI + Google Shopping Feed Hygiene',
    description: 'Server-side event deduplication with Google Tag Manager and Meta Conversions API paired with rapid weekly creative iteration.',
    path: '/case-studies',
    tags: ['ecommerce', 'd2c', 'meta capi', 'shopping ads', 'attribution', 'blueprint'],
    badge: 'Blueprint',
    metrics: 'Server-Side CAPI • GA4 Telemetry',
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
    title: 'Website Sitemap & Architecture Directory',
    subtitle: 'XML and HTML Crawl Directory',
    description: 'Complete list of all website routes and resources across LogicSphere Solutions.',
    path: '/sitemap',
    tags: ['sitemap', 'seo', 'index', 'robots', 'xml', 'directory'],
    badge: 'Index',
    category: 'Navigation',
  },
  {
    id: 'page-dashboard',
    type: 'page',
    title: 'Executive Dashboard (Leads & Blog Manager)',
    subtitle: 'View Client Leads, Inquiries & Write Blog Articles',
    description: 'Access the Firestore leads CRM, publish or edit blog posts, and manage cloud media assets.',
    path: '/dashboard',
    tags: ['dashboard', 'admin', 'leads', 'inquiries', 'write blog', 'publish blog', 'crm'],
    badge: 'Admin Portal',
    category: 'Dashboard',
  },
];

export const POPULAR_SEARCH_PROMPTS = [
  'Software & ERP Solutions',
  'Google Ads Strategy',
  'Real Estate Lead Funnel',
  'Meta CAPI Retargeting',
  'POS & Inventory Software',
  'Conversion Landing Pages',
  'Shantono Mitra',
  'Solution Blueprints',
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
