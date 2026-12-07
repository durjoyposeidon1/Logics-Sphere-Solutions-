import { ServiceId } from '../types';

export interface DetailedService {
  id: ServiceId;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  badge: string;
  iconName: string;
  description: string;
  targetAudience: string;
  deliverables: { title: string; desc: string }[];
  processSteps: { step: string; title: string; desc: string }[];
  techStack: string[];
  timeline: string;
  faqs: { q: string; a: string }[];
  metrics: { value: string; label: string }[];
  relatedArticles: { title: string; slug: string }[];
}

export const WEB_DEVELOPMENT_FAQS = [
  {
    q: 'What makes LogicSphere Solutions a reliable website development company for businesses in the USA, UK, Canada, and worldwide?',
    a: 'We build websites around clear business outcomes rather than bloated themes. Every project combines custom responsive frontend engineering, semantic SEO structure, clean conversion paths, and direct communication with Founder & CEO Shantono Mitra.',
  },
  {
    q: 'What is included in your custom website development services?',
    a: 'Our custom website development services cover discovery and sitemap planning, UX wireframing, clean React and TypeScript implementation, mobile-responsive layout engineering, on-page SEO metadata, analytics setup, and post-launch maintenance guidance.',
  },
  {
    q: 'Do you offer small business website development for startups and local service companies?',
    a: 'Yes. We work closely with startups, entrepreneurs, and small business owners to design professional websites that explain your services clearly, build visitor trust, and capture qualified leads through contact forms and WhatsApp.',
  },
  {
    q: 'Can you handle e-commerce website development and conversion tracking?',
    a: 'Yes. We engineer fast product catalogs, intuitive filtering, streamlined checkout flows, and server-side conversion event tracking (GA4 and Meta Conversions API) tailored to online stores.',
  },
  {
    q: 'Will I own my domain, website code, and analytics accounts after launch?',
    a: 'Yes, 100%. Clients retain full ownership of their domain registrations, hosting accounts, Google Analytics properties, and contracted website source code with zero vendor lock-in.',
  },
  {
    q: 'Do you provide website speed optimization and ongoing website maintenance and support?',
    a: 'Yes. We optimize image formats (such as WebP), script bundling, lazy loading, and responsive stability during development, and offer ongoing maintenance and technical updates after launch.',
  },
];

export const DETAILED_SERVICES: Record<string, DetailedService> = {
  'digital-marketing': {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Full-Funnel Digital Marketing',
    category: 'Holistic Growth',
    tagline: 'Synchronized Acquisition Architecture That Converts',
    badge: 'Comprehensive',
    iconName: 'Globe',
    description: 'We architect and execute synchronized digital marketing systems combining paid search, performance social ads, conversion landing pages, and lead qualification funnels into one predictable revenue engine.',
    targetAudience: 'Growth-minded small to midsize businesses, service providers, clinics, and B2B firms looking to replace disjointed marketing tasks with a unified acquisition strategy.',
    deliverables: [
      {
        title: 'Multi-Channel Strategy Roadmap',
        desc: 'Comprehensive market and competitor intelligence mapping your audience’s buying journey across Google, Meta, and organic channels.',
      },
      {
        title: 'Unified Lead Qualification Funnels',
        desc: 'Interactive qualification forms and landing pages that pre-screen leads by budget, timeline, and decision authority.',
      },
      {
        title: 'Full-Stack Tracking & Attribution',
        desc: 'Server-side Google Tag Manager (GTM) telemetry, Meta CAPI, and CRM integration delivering 100% transparent reporting.',
      },
      {
        title: 'Weekly Performance Synthesis',
        desc: 'Direct weekly video and data summaries analyzing CPA, qualified lead flow, and pipeline value with founder Shantono Mitra.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Audience & Competitor Intelligence',
        desc: 'We reverse-engineer competitor search spending, ad copy hooks, and industry benchmarks before allocating your budget.',
      },
      {
        step: '02',
        title: 'Funnel & Asset Engineering',
        desc: 'We construct high-speed landing pages, qualification forms, and server-side tracking pipelines.',
      },
      {
        step: '03',
        title: 'Cross-Channel Launch',
        desc: 'We activate coordinated campaigns on Google and Meta, driving high-intent traffic to dedicated landing pages.',
      },
      {
        step: '04',
        title: 'Algorithmic Optimization',
        desc: 'Daily bid adjustments, negative keyword scrubbing, creative testing, and lead quality scoring to decrease CAC over time.',
      },
    ],
    techStack: ['Google Ads', 'Meta Ads', 'Google Tag Manager', 'GA4', 'Looker Studio', 'Zapier', 'React'],
    timeline: 'Campaign live in 5–7 business days',
    faqs: [
      {
        q: 'What makes full-funnel digital marketing different from buying random ads?',
        a: 'Random ads send visitors to unoptimized homepages where leads leak away. Full-funnel digital marketing aligns the ad message, landing page, lead qualification questionnaire, and CRM follow-up into a single cohesive pipeline.',
      },
      {
        q: 'Do I retain ownership of our marketing accounts and data?',
        a: 'Yes, 100%. You retain full ownership of all ad accounts, custom domains, tracking telemetry, and creative assets.',
      },
      {
        q: 'How soon can we expect qualified leads?',
        a: 'Because we target active buyer intent through Google Search and calibrated Meta campaigns, our clients typically start receiving qualified inquiries within the first 7 to 10 days of campaign activation.',
      },
    ],
    metrics: [
      { value: 'Full-Funnel', label: 'Search + Social' },
      { value: 'Server-Side', label: 'GTM & CAPI Sync' },
      { value: '100%', label: 'Account Ownership' },
      { value: '< 7 Days', label: 'Deployment Time' },
    ],
    relatedArticles: [
      { title: 'Google Ads vs. Meta Ads: Which Is Better for Small Businesses?', slug: 'google-ads-vs-meta-ads-for-small-businesses' },
      { title: 'How to Measure Digital Marketing Campaign Performance', slug: 'how-to-measure-digital-marketing-campaign-performance' },
    ],
  },

  'google-ads': {
    id: 'google-ads',
    slug: 'google-ads',
    title: 'Google Ads & Search Acquisition',
    category: 'Paid Search Marketing',
    tagline: 'Capture Active Buyers at the Exact Moment of Intent',
    badge: 'Intent Driven',
    iconName: 'Search',
    description: 'We build and manage high-intent Google Search, Performance Max, and remarketing campaigns engineered to convert active searches into paying customers while aggressively eliminating wasted ad spend.',
    targetAudience: 'Businesses where prospects actively search with urgent buying intent—including medical clinics, commercial contractors, real estate brokers, and B2B professional services.',
    deliverables: [
      {
        title: 'High-Intent Keyword Harvesting',
        desc: 'Exhaustive keyword research focusing strictly on transactional, bottom-of-funnel search terms with verified buying intent.',
      },
      {
        title: 'Aggressive Negative Keyword Sculpting',
        desc: 'Daily search term query audits to block irrelevant, non-commercial searches, saving up to 35% of ad spend.',
      },
      {
        title: 'Conversion-Engineered Ad Copy',
        desc: 'Persuasive ad headlines and descriptions using Single-Theme Ad Groups (STAG) for maximum Quality Score and lower CPCs.',
      },
      {
        title: 'Server-Side Enhanced Conversion Tracking',
        desc: 'Google Tag Manager server-side implementation ensuring accurate conversion attribution and automated Smart Bidding calibration.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Account Audit & Search Query Analysis',
        desc: 'We analyze your market search volume, competitor ad positions, and identify wasted spend in previous campaigns.',
      },
      {
        step: '02',
        title: 'Campaign Architecture & Message Match',
        desc: 'We structure Single-Theme Ad Groups and craft tailored ad copy matching the exact intent of each search phrase.',
      },
      {
        step: '03',
        title: 'Conversion Telemetry & Launch',
        desc: 'We verify that Google Enhanced Conversions are recording qualified lead submissions before activating ads.',
      },
      {
        step: '04',
        title: 'Weekly Auction & Bid Calibration',
        desc: 'Continuous keyword bid adjustments, negative keyword additions, and device/location optimization.',
      },
    ],
    techStack: ['Google Ads', 'Google Tag Manager', 'Google Analytics 4', 'Looker Studio', 'Search Console'],
    timeline: 'Campaign live in 4–6 business days',
    faqs: [
      {
        q: 'Why do many small businesses waste money on Google Ads?',
        a: 'The most common mistake is using broad match keywords without negative keyword lists. Google matches broad keywords with informational or irrelevant searches, burning budget without producing leads.',
      },
      {
        q: 'What is a realistic starting ad spend for Google Ads?',
        a: 'We typically recommend a minimum ad budget of $1,000 to $2,500/month to allow Google’s Smart Bidding algorithms to gather sufficient conversion data.',
      },
      {
        q: 'Will you manage Google Performance Max (PMax) as well as Search?',
        a: 'Yes, when appropriate. We often deploy Search for high-intent queries and targeted PMax campaigns for broader automated reach once baseline conversion data is established.',
      },
    ],
    metrics: [
      { value: 'STAG', label: 'Exact-Intent Clusters' },
      { value: 'Weekly', label: 'Search Term Pruning' },
      { value: '100%', label: 'Enhanced Conversions' },
      { value: '24/7', label: 'Looker Reporting' },
    ],
    relatedArticles: [
      { title: 'Google Ads vs. Meta Ads: Which Is Better for Small Businesses?', slug: 'google-ads-vs-meta-ads-for-small-businesses' },
      { title: "A Beginner's Guide to Landing Pages and Lead Generation", slug: 'beginners-guide-to-landing-pages-and-lead-generation' },
    ],
  },

  'meta-ads': {
    id: 'meta-ads',
    slug: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram)',
    category: 'Paid Social Performance',
    tagline: 'Scalable Brand Awareness & Dynamic Retargeting',
    badge: 'Scale Engine',
    iconName: 'Share2',
    description: 'Generate qualified demand through laser-focused Facebook and Instagram campaigns using hook-focused creative assets, lookalike audiences, and high-converting lead funnels.',
    targetAudience: 'Brands that need visual storytelling, luxury appeal, lifestyle positioning, and hyper-targeted demographic reach.',
    deliverables: [
      {
        title: 'Custom & Lookalike Audience Modeling',
        desc: 'Curating segmented customer lists and training Meta’s AI algorithms to target lookalike prospects matching your best buyers.',
      },
      {
        title: 'Hook-Retain-Convert Creative Framework',
        desc: 'Multi-format creative production including vertical Reels, carousel walk-throughs, and testimonial story graphics.',
      },
      {
        title: 'Meta Conversions API (CAPI) Integration',
        desc: 'Server-side tracking protocol to bypass iOS tracking loss and ensure accurate lead attribution.',
      },
      {
        title: 'Full-Funnel Retargeting Architecture',
        desc: 'Multi-stage retargeting campaigns serving social proof and FAQs to previous landing page visitors who did not yet convert.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Creative Angle & Hook Formulation',
        desc: 'We brainstorm 3 to 5 psychological angles targeting your audience’s core desires and objections.',
      },
      {
        step: '02',
        title: 'Asset Design & Video Production',
        desc: 'We design high-converting visual and video assets tailored for mobile feeds and Instagram Reels.',
      },
      {
        step: '03',
        title: 'Pixel & CAPI Server Verification',
        desc: 'We establish server-to-server tracking between your website and Meta Ads Manager.',
      },
      {
        step: '04',
        title: 'Creative Sprints & Scaling',
        desc: 'Weekly testing of new visual hooks and progressive budget scaling on winning ad sets.',
      },
    ],
    techStack: ['Meta Ads Manager', 'Meta Conversions API (CAPI)', 'Figma', 'Canva Pro', 'Zapier', 'GA4'],
    timeline: 'Campaign live in 5 business days',
    faqs: [
      {
        q: 'How does Meta Ads work after Apple iOS 14 privacy changes?',
        a: 'Standard browser pixels lost tracking capability. We implement Meta Conversions API (CAPI) server-side tracking to send verified server events directly to Meta, restoring 95%+ attribution accuracy.',
      },
      {
        q: 'Do you create the ad graphics and video edits?',
        a: 'Yes. We produce high-converting graphic carousels, video reel cuts, copy variations, and headline combinations as part of our management.',
      },
      {
        q: 'Can Meta Ads generate B2B or high-ticket leads?',
        a: 'Absolutely. By using multi-step qualification surveys and video testimonials, Meta Ads is exceptionally effective for high-ticket services and real estate.',
      },
    ],
    metrics: [
      { value: 'Server-Side', label: 'Meta CAPI Sync' },
      { value: 'Hook-First', label: 'Creative Matrix' },
      { value: '10+', label: 'Creatives Tested/Mo' },
      { value: '5 Days', label: 'Turnaround' },
    ],
    relatedArticles: [
      { title: 'How to Generate Quality Real Estate Leads Through Digital Marketing', slug: 'how-to-generate-quality-real-estate-leads' },
      { title: 'Google Ads vs. Meta Ads: Which Is Better for Small Businesses?', slug: 'google-ads-vs-meta-ads-for-small-businesses' },
    ],
  },

  'lead-generation': {
    id: 'lead-generation',
    slug: 'lead-generation',
    title: 'High-Converting Lead Generation Systems',
    category: 'Full-Funnel Acquisition',
    tagline: 'Predictable Inbound Client Pipelines',
    badge: 'Most Popular',
    iconName: 'Target',
    description: 'We engineer automated client acquisition pipelines that capture high-intent buyers, filter unqualified tire-kickers with multi-step qualification surveys, and route booked meetings directly to your sales team.',
    targetAudience: 'Real estate developers, medical clinics, luxury services, and B2B firms requiring high-ticket leads.',
    deliverables: [
      {
        title: 'Multi-Stage Qualification Surveys',
        desc: 'Interactive question funnels that screen prospects by budget, timeline, and decision authority before they submit contact details.',
      },
      {
        title: 'Sub-Second Conversion Landing Pages',
        desc: 'Custom-coded responsive landing pages with zero navigational leaks and high-contrast CTAs.',
      },
      {
        title: 'Instant WhatsApp & SMS Alert Triggers',
        desc: 'Automated webhook routing sending instant lead alerts to your sales team’s smartphones within seconds.',
      },
      {
        title: 'CRM Handshake & Follow-Up Automation',
        desc: 'Integration with HubSpot, Calendly, or custom CRMs to ensure zero lead slip-through.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Offer Architecture & Qualification Criteria',
        desc: 'We define the exact traits of your ideal client and build qualification questions to filter out unqualified inquiries.',
      },
      {
        step: '02',
        title: 'Landing Page & Webhook Construction',
        desc: 'We engineer a sub-second landing page with direct CRM and WhatsApp notification hooks.',
      },
      {
        step: '03',
        title: 'Multi-Channel Traffic Activation',
        desc: 'We direct targeted traffic from Google Search and Meta Ads straight to the qualification funnel.',
      },
      {
        step: '04',
        title: 'Speed-to-Lead Optimization',
        desc: 'We refine automated confirmation messages and calendar booking sequences to maximize show-up rates.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Zapier', 'Make', 'WhatsApp Business API', 'GA4'],
    timeline: 'Deployment in 5–7 business days',
    faqs: [
      {
        q: 'Why do standard contact forms produce low-quality leads?',
        a: 'Standard forms require zero commitment. Visitors enter careless details without qualifying their budget or intent. Multi-step surveys introduce constructive friction that weeds out tire-kickers.',
      },
      {
        q: 'How fast will my team receive new lead notifications?',
        a: 'Instantly. As soon as a qualified lead submits the survey, an automated webhook sends an SMS or WhatsApp notification directly to your phone with full lead responses.',
      },
      {
        q: 'Can this integrate with our existing CRM?',
        a: 'Yes. We seamlessly connect with HubSpot, Salesforce, GoHighLevel, Google Sheets, and custom database webhooks.',
      },
    ],
    metrics: [
      { value: 'Multi-Step', label: 'Budget Pre-Screening' },
      { value: '< 5 Min', label: 'Webhook Routing' },
      { value: '100%', label: 'CRM Integration' },
      { value: 'Sub-2s', label: 'Landing Page Load' },
    ],
    relatedArticles: [
      { title: 'How to Generate Quality Real Estate Leads Through Digital Marketing', slug: 'how-to-generate-quality-real-estate-leads' },
      { title: "A Beginner's Guide to Landing Pages and Lead Generation", slug: 'beginners-guide-to-landing-pages-and-lead-generation' },
    ],
  },

  'social-media': {
    id: 'social-media',
    slug: 'social-media',
    title: 'Strategic Social Media & Content Growth',
    category: 'Organic Authority',
    tagline: 'Build Long-Term Digital Brand Equity & Community Trust',
    badge: 'Brand Authority',
    iconName: 'MessagesSquare',
    description: 'Position your business as the recognized market authority. We establish structured content calendars, executive thought leadership, and trust-building social touchpoints across LinkedIn, Meta, and X.',
    targetAudience: 'Businesses wanting to build authority, nurture prospects, and create organic referral loops.',
    deliverables: [
      {
        title: 'Editorial Content Calendar & Pillars',
        desc: 'Strategic monthly content plans aligned with your key business services and customer pain points.',
      },
      {
        title: 'Founder & Executive Thought Leadership',
        desc: 'Ghostwriting insightful, data-backed perspectives highlighting your real-world business expertise.',
      },
      {
        title: 'High-Impact Visual Assets & Carousels',
        desc: 'Custom-designed infographics, educational carousels, and video clips that command attention in feeds.',
      },
      {
        title: 'Community Interaction & Sentiment Tracking',
        desc: 'Proactive engagement with prospective partners, industry peers, and customer comments.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Brand Voice & Audience Diagnosis',
        desc: 'We define your brand tone, core messaging pillars, and competitor content differentiation.',
      },
      {
        step: '02',
        title: 'Monthly Editorial Sprint Creation',
        desc: 'We draft monthly graphics, copywriting, and video hooks for executive review and approval.',
      },
      {
        step: '03',
        title: 'Multi-Channel Publishing',
        desc: 'Scheduled distribution across LinkedIn, Meta, and X at peak engagement hours.',
      },
      {
        step: '04',
        title: 'Engagement & Lead Routing',
        desc: 'Monitoring comments and direct messages to route warm business inquiries straight to consultation bookings.',
      },
    ],
    techStack: ['Meta Business Suite', 'Buffer', 'Figma', 'Canva Pro', 'Notion', 'LinkedIn Analytics'],
    timeline: 'Ongoing bi-weekly sprint cycles',
    faqs: [
      {
        q: 'Does organic social media still drive real business inquiries?',
        a: 'Yes, when it is educational and authoritative. Prospects research your company profile before signing contracts; an active, expert social presence validates your credibility and closes deals faster.',
      },
      {
        q: 'Do I have to spend hours writing posts myself?',
        a: 'No. Our team interviews your leadership for 30 minutes each month and translates your knowledge into structured, engaging content for your approval.',
      },
      {
        q: 'Which platforms should my business focus on?',
        a: 'B2B companies and professional services focus primarily on LinkedIn. Consumer-facing brands, clinics, and real estate excel on Instagram and Facebook.',
      },
    ],
    metrics: [
      { value: '3–5 / Wk', label: 'Publishing Cadence' },
      { value: '100%', label: 'Brand Consistency' },
      { value: 'Bi-Weekly', label: 'Sprint Reviews' },
      { value: 'Cross-Net', label: 'LinkedIn & Meta' },
    ],
    relatedArticles: [
      { title: 'How Local Businesses Can Build a Strong Online Presence in 2026', slug: 'how-local-businesses-can-build-strong-online-presence' },
      { title: 'Common Website Design Mistakes That Reduce Conversions', slug: 'common-website-design-mistakes-that-reduce-conversions' },
    ],
  },

  'seo': {
    id: 'seo',
    slug: 'seo',
    title: 'Search Engine Optimization (SEO)',
    category: 'Organic Growth',
    tagline: 'Technical Cleanliness, Topical Authority & Sustainable Rankings',
    badge: 'Long-Term ROI',
    iconName: 'TrendingUp',
    description: 'We implement rigorous technical SEO, semantic Schema.org structured data, on-page content architecture, and local citation optimization to earn sustainable top rankings on Google without risky shortcuts.',
    targetAudience: 'Companies seeking sustainable organic traffic, local market dominance, and long-term search engine visibility.',
    deliverables: [
      {
        title: 'Comprehensive Technical Site Audit',
        desc: 'Diagnosing 25+ ranking signals including crawl errors, canonical tag mismatches, and Core Web Vitals defects.',
      },
      {
        title: 'Schema.org JSON-LD Structured Data',
        desc: 'Implementing rich entity markup for Organizations, Services, FAQs, Local Businesses, and Articles.',
      },
      {
        title: 'Semantic On-Page Architecture',
        desc: 'Re-structuring headings, meta tags, and internal link silos to maximize topical authority.',
      },
      {
        title: 'Google Business Profile & Local Citation Tuning',
        desc: 'Harmonizing Name, Address, and Phone (NAP) citations to dominate the local Google Map Pack.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Deep Technical Crawl',
        desc: 'We crawl your entire website to identify broken links, redirect chains, indexation blocks, and speed bottlenecks.',
      },
      {
        step: '02',
        title: 'Semantic Content & Keyword Mapping',
        desc: 'We assign primary transactional keywords to dedicated pages and eliminate internal keyword cannibalization.',
      },
      {
        step: '03',
        title: 'Structured Data & Code Optimization',
        desc: 'We inject error-free JSON-LD schemas and optimize Core Web Vitals (LCP, INP, CLS).',
      },
      {
        step: '04',
        title: 'Search Console Monitoring & Refinement',
        desc: 'We track keyword position movements, organic impression gains, and click-through rates monthly.',
      },
    ],
    techStack: ['Google Search Console', 'Schema.org', 'Lighthouse', 'Looker Studio', 'Screaming Frog', 'GTM'],
    timeline: 'Technical fixes in 7 days; compounding ranking results in 60–90 days',
    faqs: [
      {
        q: 'How long does SEO take to produce measurable results?',
        a: 'Technical SEO fixes and indexation corrections often produce noticeable ranking improvements within 3 to 6 weeks. Broad competitive keyword expansion typically compounds over 3 to 6 months.',
      },
      {
        q: 'Do you guarantee #1 ranking on Google?',
        a: 'No reputable SEO professional guarantees #1 rankings because Google’s algorithms are proprietary. We do guarantee complete adherence to Google Search Central guidelines, pristine technical execution, and verifiable traffic growth.',
      },
      {
        q: 'How do you audit a website’s technical SEO and Core Web Vitals?',
        a: 'We combine live Google Search Console crawl diagnostics, PageSpeed Insights lab and field metrics, and Schema.org validation through Google’s Rich Results Test to pinpoint indexation, heading, and speed bottlenecks.',
      },
    ],
    metrics: [
      { value: '25+', label: 'Audit Signals Checked' },
      { value: '0', label: 'Spam Shortcuts' },
      { value: '100%', label: 'Google Compliant' },
      { value: 'JSON-LD', label: 'Structured Schemas' },
    ],
    relatedArticles: [
      { title: 'A Practical SEO Guide for Small Business Websites', slug: 'practical-seo-guide-for-small-business-websites' },
      { title: 'How to Improve Website Speed and Mobile User Experience', slug: 'how-to-improve-website-speed-and-mobile-user-experience' },
    ],
  },

  'web-development': {
    id: 'web-development',
    slug: 'web-development',
  title: 'Website Development Services',
  category: 'Technical Solutions',
  tagline: 'Custom, Responsive & SEO-Ready Business Websites',
  badge: 'Core Asset',
  iconName: 'Code2',
  description:
    'LogicSphere Solutions is a website development company building custom, mobile-responsive, and SEO-friendly websites for small businesses, startups, and e-commerce brands across the USA, UK, Canada, and all over the world.',
  targetAudience:
    'Small business owners, startups, entrepreneurs, and e-commerce companies looking for custom website development and stronger conversion performance.',
  deliverables: [
    {
      title: 'Custom Website Development (React & TypeScript)',
      desc: 'Modular frontend architecture engineered with React, TypeScript, and Tailwind CSS without bloated page-builder plugins.',
    },
    {
      title: 'Small Business & E-commerce Website Design',
      desc: 'Responsive layouts, clear service pages, streamlined checkout UX, and conversion-focused inquiry flows tailored to your audience.',
    },
    {
      title: 'Integrated Lead Capture & WhatsApp Triggers',
      desc: 'Clean inquiry forms, request-a-quote workflows, and direct WhatsApp or CRM routing.',
    },
    {
      title: 'Website Speed Optimization & Analytics Instrumentation',
      desc: 'WebP imagery, lazy loading, semantic HTML5 structure, Schema.org markup, GA4, and Google Tag Manager configuration.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Discovery & Scope Alignment',
      desc: 'We review your business goals, target buyers, competitor positioning, and required pages before writing code.',
    },
    {
      step: '02',
      title: 'UX Wireframing & SEO Structure',
      desc: 'We organize intuitive navigation, H1–H3 heading hierarchy, and clear conversion calls to action.',
    },
    {
      step: '03',
      title: 'Custom Frontend Engineering',
      desc: 'We build responsive React, TypeScript, and Tailwind CSS components with accessibility and clean asset delivery.',
    },
    {
      step: '04',
      title: 'Launch, Tracking & Maintenance',
      desc: 'Production deployment with verified analytics, contact routing, and ongoing website maintenance support.',
    },
  ],
  techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare', 'GTM', 'Google Analytics 4'],
  timeline: 'Scoped per project milestones during discovery',
  faqs: WEB_DEVELOPMENT_FAQS,
  metrics: [
      { value: 'Custom', label: 'React + TypeScript' },
      { value: '100%', label: 'Client Ownership' },
      { value: 'SEO-Ready', label: 'Semantic HTML5' },
      { value: 'Responsive', label: 'Mobile-First UX' },
    ],
    relatedArticles: [
      { title: 'Common Website Design Mistakes That Reduce Conversions', slug: 'common-website-design-mistakes-that-reduce-conversions' },
      { title: 'How to Improve Website Speed and Mobile User Experience', slug: 'how-to-improve-website-speed-and-mobile-user-experience' },
      { title: "A Beginner's Guide to Landing Pages and Lead Generation", slug: 'beginners-guide-to-landing-pages-and-lead-generation' },
      { title: 'E-Commerce Checkout Optimization & Unit Economics Guide', slug: 'ecommerce-checkout-cro-and-unit-economics-guide' },
    ],
  },
  'software-development': {
    id: 'software-development',
    slug: 'software-development',
    title: 'Custom Software Development & ERP/POS Systems',
    category: 'Enterprise Engineering',
    tagline: 'Custom Business Software, POS, Inventory & ERP Automation Built for Scale',
    badge: 'Enterprise Grade',
    iconName: 'Cpu',
    description: 'We architect and build tailored, high-performance software systems designed specifically for your operational workflows. From high-speed retail POS & billing, multi-branch inventory tracking, automated accounting, and custom ERP/CRM to specialized school and hospital management platforms.',
    targetAudience: 'Growing enterprises, retail chains, wholesalers, educational institutions, healthcare clinics, and service organizations looking to automate manual workflows and eliminate operational bottlenecks.',
    deliverables: [
      {
        title: 'Business Management & Executive Dashboards',
        desc: 'Centralized operational command centers with real-time KPI graphs, multi-branch reporting, and customizable visual analytics.',
      },
      {
        title: 'Inventory & Stock Management System',
        desc: 'Real-time multi-warehouse tracking, automated low-stock reorder alerts, batch/expiry monitoring, barcode scanner integration, and supplier purchase orders.',
      },
      {
        title: 'POS & Billing Software (Point of Sale)',
        desc: 'Lightning-fast checkout interface with thermal receipt printing, offline-first billing sync, barcode support, customer loyalty points, and multiple payment gateway integrations.',
      },
      {
        title: 'Automated Accounting & Financial Management',
        desc: 'Automated profit/loss calculation, balance sheets, expense categorization, invoicing & receivables, VAT/Tax compliance, and automated bank reconciliation.',
      },
      {
        title: 'Custom CRM & ERP Architecture',
        desc: 'Unified customer database, multi-department enterprise resource planning, automated sales pipelines, task tracking, and role-based permissions (RBAC).',
      },
      {
        title: 'HR & Employee Attendance/Payroll Management',
        desc: 'Biometric device & RFID attendance integration, automated monthly salary calculation, leave approval workflows, employee documentation, and tax deductions.',
      },
      {
        title: 'School & Hospital Specialized Management',
        desc: 'Patient EHR & clinical appointment management, bed/cabin tracking, prescription builder, student admissions, fee collection, gradebooks, and automated parent SMS notifications.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Operational Workflow & Requirement Mapping',
        desc: 'We conduct a deep operational audit of your daily manual bottlenecks, data flow, and user roles to draft an airtight functional specification document.',
      },
      {
        step: '02',
        title: 'Relational Database & System Architecture',
        desc: 'We engineer scalable, normalized database schemas (PostgreSQL / Cloud SQL) with ACID compliance, role-based access controls, and modular API architecture.',
      },
      {
        step: '03',
        title: 'UI/UX Design & High-Speed Development',
        desc: 'We build ultra-fast, responsive web and desktop interfaces using React, TypeScript, and modern backend frameworks with sub-100ms response times.',
      },
      {
        step: '04',
        title: 'Security Hardening, Testing & Deployment',
        desc: 'Rigorous penetration testing, automated database backups, multi-user load testing, production cloud server deployment, and staff training.',
      },
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Express',
      'Redis',
      'Tailwind CSS',
      'Docker',
      'Electron',
      'REST APIs',
    ],
    timeline: 'Deployment in 2–5 weeks based on module complexity',
    faqs: [
      {
        q: 'Can the software be customized to our exact company workflow?',
        a: 'Yes, 100%. Unlike rigid off-the-shelf software where you are forced to change your business rules, we build bespoke modules that fit your exact invoicing rules, multi-warehouse hierarchy, discount policies, and approval chains.',
      },
      {
        q: 'Can the POS and Billing system work offline if the internet drops?',
        a: 'Yes. We engineer offline-first data caching with automatic background synchronization as soon as internet connectivity is restored, ensuring your counters never stop billing.',
      },
      {
        q: 'Do we own the software and database, or is it a recurring locked-in subscription?',
        a: 'You retain full ownership of your data, accounts, and application deployment. We deploy directly to your private cloud server or local server with zero vendor lock-in.',
      },
      {
        q: 'Do you integrate with thermal printers, barcode scanners, and biometric devices?',
        a: 'Yes. We natively support standard thermal receipt printers (ESC/POS), handheld 1D/2D barcode scanners, digital weight scales, and ZKTeco/biometric attendance hardware.',
      },
      {
        q: 'How do you handle data security and daily backups?',
        a: 'We implement AES-256 server-side encryption, granular Role-Based Access Control (RBAC), session tokens, and automated daily cloud database backups to prevent any data loss.',
      },
    ],
    metrics: [
      { value: '100%', label: 'Custom Tailored' },
      { value: 'PostgreSQL', label: 'ACID-Safe Ledger' },
      { value: 'Offline', label: 'POS Billing Sync' },
      { value: 'Unlimited', label: 'Roles & Branches' },
    ],
    relatedArticles: [
      { title: 'How Custom ERP, POS & Inventory Software Transforms Growing Businesses', slug: 'how-custom-erp-pos-inventory-software-transforms-businesses' },
      { title: 'A Practical Guide to School, Hospital & HR Management Software Architecture', slug: 'guide-to-school-hospital-hr-management-software' },
    ],
  },
};
