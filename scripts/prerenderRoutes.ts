import fs from 'node:fs';
import path from 'node:path';
import { COMPREHENSIVE_BLOG_ARTICLES } from '../src/data/blogArticlesData';

const SITE_ORIGIN = 'https://www.logicspheresolutions.online';

interface PrerenderRouteEntry {
  route: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  sections: { heading: string; body: string }[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getStaticRoutes(): PrerenderRouteEntry[] {
  const coreRoutes: PrerenderRouteEntry[] = [
    {
      route: '/services',
      title: 'Digital Marketing & Web Development Services | LogicSphere Solutions',
      description:
        'Explore comprehensive growth services: Google Ads management, Meta Ads campaigns, custom full-stack web engineering, custom ERP/POS software, SEO optimization, and lead generation.',
      heading: 'Digital Marketing, Web Engineering & Software Services',
      lead: 'LogicSphere Solutions delivers full-funnel performance marketing, custom conversion websites, technical SEO, and enterprise Business Management / ERP / POS software solutions.',
      sections: [
        {
          heading: 'Paid Search & Performance Social Advertising',
          body: 'Targeted Google Ads Search, Performance Max, and Meta Ads (Facebook & Instagram) acquisition frameworks backed by server-side Google Tag Manager and Meta Conversions API attribution.',
        },
        {
          heading: 'Conversion Web & Custom Software Engineering',
          body: 'High-speed React landing pages, custom CRM & ERP platforms, Inventory & Stock Management, POS & Billing, Accounting Systems, HR & Payroll, and School/Hospital Management Software.',
        },
      ],
    },
    {
      route: '/about',
      title: 'About Us & Executive Leadership | Shantono Mitra — LogicSphere Solutions',
      description:
        'Discover the story behind LogicSphere Solutions, founded by Shantono Mitra. Learn about our ROI-first execution protocol, values, and client acquisition philosophy.',
      heading: 'About LogicSphere Solutions & Leadership',
      lead: 'Founded by Shantono Mitra, LogicSphere Solutions bridges disciplined performance media buying with clean full-stack software and conversion engineering.',
      sections: [
        {
          heading: 'Execution Philosophy',
          body: 'Every campaign and custom software deployment is engineered around transparent data governance, full client account ownership, and measurable pipeline growth.',
        },
      ],
    },
    {
      route: '/case-studies',
      title: 'Growth Blueprints & Implementation Architectures | LogicSphere Solutions',
      description:
        'Examine structured client acquisition blueprints, tracking architectures, conversion funnels, and custom ERP/POS software engineering frameworks.',
      heading: 'Client Acquisition & Software Implementation Blueprints',
      lead: 'Explore technical architectures covering Google Ads STAG segmentation, Meta CAPI tracking pipelines, conversion landing pages, and modular ERP/POS software systems.',
      sections: [
        {
          heading: 'Technical Blueprints & Architecture',
          body: 'Our blueprints detail negative keyword sculpting, lead qualification workflows, database schemas, and multi-tenant role-based access control systems.',
        },
      ],
    },
    {
      route: '/industries',
      title: 'Tailored Industry Growth Solutions | LogicSphere Solutions',
      description:
        'Specialized performance marketing and technology implementations for Healthcare, Real Estate, E-Commerce, Retail POS, Education, and B2B Services.',
      heading: 'Industry-Specific Digital Growth & Software Solutions',
      lead: 'Vertical-tailored acquisition funnels and operational software for Healthcare Clinics, Real Estate Developers, Retail & POS Chains, Schools, and B2B Enterprises.',
      sections: [
        {
          heading: 'Vertical Expertise',
          body: 'From real estate buyer qualification funnels and clinic patient booking pipelines to multi-branch retail inventory and school/hospital management portals.',
        },
      ],
    },
    {
      route: '/process',
      title: 'Our 5-Stage Growth Methodology (Think to Grow) | LogicSphere Solutions',
      description:
        'Learn how our systematic 5-stage framework—Think, Strategize, Execute, Optimize, and Grow—transforms ad spend into compounding enterprise revenue.',
      heading: 'Our 5-Stage Methodology: Think to Grow',
      lead: 'A disciplined five-stage execution protocol covering audit intelligence, funnel architecture, cross-channel deployment, algorithmic optimization, and sustainable scaling.',
      sections: [
        {
          heading: 'Think, Strategize, Execute, Optimize, Grow',
          body: 'We eliminate guesswork through competitor audit mapping, server-side conversion tracking, weekly CPA optimization, and modular software iteration.',
        },
      ],
    },
    {
      route: '/contact',
      title: 'Contact LogicSphere Solutions | Request a Free Strategic Audit',
      description:
        'Connect with our digital marketing and engineering strategists. Schedule a 1-on-1 discovery call or request a comprehensive ad account audit.',
      heading: 'Contact LogicSphere Solutions',
      lead: 'Schedule a strategy consultation with Founder & CEO Shantono Mitra via direct email (Shantonu.mitra9@gmail.com) or WhatsApp (+880 1618-921651).',
      sections: [
        {
          heading: 'Direct Consultation Channels',
          body: 'Available Monday through Saturday, 9:00 AM – 8:00 PM (GMT+6) for digital marketing audits, web engineering projects, and custom software requirements.',
        },
      ],
    },
    {
      route: '/blog',
      title: 'Growth Insights, Media Buying & Strategy Blog | LogicSphere Solutions',
      description:
        'Explore actionable guides, Google Ads & Meta Ads benchmarks, conversion web engineering techniques, and ERP/POS scaling frameworks from Shantono Mitra.',
      heading: 'LogicSphere Growth Insights & Editorial Blog',
      lead: 'In-depth educational articles covering Google Ads vs. Meta Ads, Real Estate Lead Generation, Technical SEO, Website Conversion Optimization, and Custom ERP/POS Software.',
      sections: COMPREHENSIVE_BLOG_ARTICLES.map((a) => ({
        heading: a.title,
        body: a.excerpt,
      })),
    },
    {
      route: '/resources',
      title: 'Resources, Practical Guides & Growth Insights | LogicSphere Solutions',
      description:
        'Practical guides and articles covering Google Ads, Meta Ads, SEO, website conversion engineering, software architecture, and lead generation from LogicSphere Solutions.',
      heading: 'Resources, Practical Guides & Growth Library',
      lead: 'Comprehensive educational resources published by LogicSphere Solutions to help business owners and marketing teams build profitable acquisition and software systems.',
      sections: COMPREHENSIVE_BLOG_ARTICLES.map((a) => ({
        heading: a.title,
        body: a.excerpt,
      })),
    },
    {
      route: '/services/digital-marketing',
      title: 'Full-Funnel Digital Marketing Services | LogicSphere Solutions',
      description:
        'Synchronized digital marketing combining paid search, performance social ads, conversion landing pages, and lead qualification funnels.',
      heading: 'Full-Funnel Digital Marketing Services',
      lead: 'Unified client acquisition systems integrating Google Search, Meta Ads, conversion landing pages, and CRM pipeline attribution.',
      sections: [
        {
          heading: 'End-to-End Campaign Governance',
          body: 'Multi-channel strategy roadmaps, pre-screened lead qualification funnels, server-side GTM telemetry, and transparent weekly performance reviews.',
        },
      ],
    },
    {
      route: '/services/google-ads',
      title: 'Google Ads & Search Acquisition Management | LogicSphere Solutions',
      description:
        'Capture active buyers with high-intent Google Search and Performance Max campaigns featuring negative keyword sculpting and server-side conversion tracking.',
      heading: 'Google Ads & Search Acquisition Management',
      lead: 'Capture buyers actively searching for your products and services through Single-Theme Ad Groups (STAG), negative keyword sculpting, and Enhanced Conversions.',
      sections: [
        {
          heading: 'Precision Search Intent Engineering',
          body: 'We audit wasted search terms weekly, optimize Quality Score through tightly matched landing pages, and align smart bidding with verified qualified leads.',
        },
      ],
    },
    {
      route: '/services/meta-ads',
      title: 'Meta Ads (Facebook & Instagram) Management | LogicSphere Solutions',
      description:
        'Scalable paid social advertising using custom lookalikes, hook-driven creative frameworks, and server-side Meta Conversions API (CAPI).',
      heading: 'Meta Ads (Facebook & Instagram) Management',
      lead: 'Build brand demand and lower cost-per-lead across Facebook and Instagram using hook-tested creative sprints and server-side Meta CAPI attribution.',
      sections: [
        {
          heading: 'Creative Testing & CAPI Attribution',
          body: 'Structured creative testing matrices paired with dynamic retargeting and server-side deduplication protect your ROAS against browser signal loss.',
        },
      ],
    },
    {
      route: '/services/lead-generation',
      title: 'High-Converting Lead Generation Systems | LogicSphere Solutions',
      description:
        'Automated client acquisition funnels that capture high-intent buyers, filter unqualified inquiries, and route booked calls directly to your team.',
      heading: 'High-Converting Lead Generation Systems',
      lead: 'Engineered lead acquisition funnels that replace low-intent form spam with qualified, budget-verified sales conversations.',
      sections: [
        {
          heading: 'Multi-Step Lead Qualification',
          body: 'Dedicated high-speed landing pages, conditional qualification steps, instant CRM/WhatsApp notifications, and automated follow-up sequences.',
        },
      ],
    },
    {
      route: '/services/seo',
      title: 'Technical SEO & Search Engine Optimization | LogicSphere Solutions',
      description:
        'Technical cleanliness, Schema.org JSON-LD structured data, on-page semantic architecture, Core Web Vitals, and Google Business Profile local authority.',
      heading: 'Technical SEO & Search Engine Optimization',
      lead: 'Strengthen organic visibility with semantic HTML architecture, JSON-LD structured data, Core Web Vitals tuning, and authoritative local SEO.',
      sections: [
        {
          heading: 'Crawlability, Speed & Semantic Authority',
          body: 'Clean XML sitemaps, canonical hygiene, structured Schema markup, internal topic clusters, and Google Business Profile optimization.',
        },
      ],
    },
    {
      route: '/services/web-development',
      title: 'Conversion Web Engineering & High-Speed Landing Pages | LogicSphere Solutions',
      description:
        'Sub-second custom landing pages and web applications built with React, TypeScript, and Tailwind CSS to maximize conversion rates.',
      heading: 'Conversion Web Engineering & High-Speed Websites',
      lead: 'Custom responsive websites and dedicated campaign landing pages built for sub-second speed, mobile clarity, and measurable conversion lift.',
      sections: [
        {
          heading: 'Modern Full-Stack Frontend Architecture',
          body: 'Engineered with React, TypeScript, and clean semantic HTML to pass Core Web Vitals and turn paid and organic traffic into qualified inquiries.',
        },
      ],
    },
    {
      route: '/services/software-development',
      title: 'Custom Software Development, POS & ERP Systems | LogicSphere Solutions',
      description:
        'Custom Business Management, Inventory & Stock, POS & Billing, Accounting Systems, ERP, CRM, HR & Employee Management, and School/Hospital Management Software.',
      heading: 'Custom Software Development & Enterprise ERP/POS Systems',
      lead: 'Tailor-made software engineered around your operational workflows—eliminating manual spreadsheets and rigid off-the-shelf SaaS bottlenecks.',
      sections: [
        {
          heading: 'Business Management, POS, Inventory & Accounting',
          body: 'Unified Business Management Software, Real-Time Inventory & Stock Ledgers, Barcode POS & Billing, and Double-Entry Accounting & Invoicing.',
        },
        {
          heading: 'Custom CRM, ERP, HR, School & Hospital Platforms',
          body: 'Role-based CRM & ERP suites, Biometric HR & Payroll systems, School Student/Fee Portals, and Hospital HMS/OPD/Pharmacy management software.',
        },
      ],
    },
    {
      route: '/services/social-media',
      title: 'Strategic Social Media & Content Growth | LogicSphere Solutions',
      description:
        'Build long-term brand authority and community trust with structured content pillars, founder thought leadership, and consistent visual branding.',
      heading: 'Strategic Social Media & Brand Content Growth',
      lead: 'Build compounding brand trust across LinkedIn, Facebook, and Instagram through educational content pillars and cohesive visual storytelling.',
      sections: [
        {
          heading: 'Consistent Authority & Audience Trust',
          body: 'Editorial calendars, executive positioning, and creative formats designed to support paid acquisition and shorten B2B/B2C sales cycles.',
        },
      ],
    },
    {
      route: '/privacy-policy',
      title: 'Privacy Policy & Google AdSense Disclosures | LogicSphere Solutions',
      description:
        'Detailed privacy disclosures covering Google AdSense advertising cookies, Google Analytics 4, contact form data handling, and GDPR/CCPA user rights.',
      heading: 'Privacy Policy & Cookie Disclosures',
      lead: 'LogicSphere Solutions respects visitor privacy and maintains full transparency regarding contact inquiry data, Google Analytics 4 measurement, and Google AdSense cookie usage.',
      sections: [
        {
          heading: 'Information We Collect',
          body: 'We collect contact details voluntarily submitted via consultation or inquiry forms (name, business email, phone/WhatsApp number, and project scope) solely to respond to service requests.',
        },
        {
          heading: 'Google AdSense, Third-Party Cookies & Analytics',
          body: 'Third-party vendors including Google use cookies to serve relevant advertisements and analyze aggregate site traffic (Google Analytics 4). Visitors may manage personalized ad preferences via Google Ad Settings.',
        },
      ],
    },
    {
      route: '/terms-of-service',
      title: 'Terms and Conditions | LogicSphere Solutions',
      description:
        'Terms of service governing client engagements, digital marketing deliverables, intellectual property, billing schedules, and account ownership.',
      heading: 'Terms of Service & Client Engagement Standards',
      lead: 'These Terms of Service govern website usage and professional digital marketing, web engineering, and custom software development agreements with LogicSphere Solutions.',
      sections: [
        {
          heading: 'Client Account Ownership & Deliverables',
          body: 'Clients retain 100% ownership of their ad accounts, Google Analytics properties, custom domains, and contracted deliverables upon full settlement.',
        },
        {
          heading: 'Acceptable Use & Intellectual Property',
          body: 'All original editorial guides, design frameworks, and trademarks published on logicspheresolutions.online remain the intellectual property of LogicSphere Solutions.',
        },
      ],
    },
    {
      route: '/terms',
      title: 'Terms and Conditions | LogicSphere Solutions',
      description:
        'Terms of service governing client engagements, digital marketing deliverables, intellectual property, and account ownership.',
      heading: 'Terms of Service',
      lead: 'Governing policies for digital marketing, web engineering, and custom software engagements with LogicSphere Solutions.',
      sections: [
        {
          heading: 'Service Terms & Account Ownership',
          body: 'Complete terms detailing scope clarity, ad account ownership, confidentiality, and intellectual property rights.',
        },
      ],
    },
    {
      route: '/disclaimer',
      title: 'Website & Marketing Performance Disclaimer | LogicSphere Solutions',
      description:
        'Transparency and regulatory disclosures regarding advertising performance, business projections, educational content, and Google AdSense compliance.',
      heading: 'Website & Marketing Performance Disclaimer',
      lead: 'Educational insights, strategy blueprints, and advertising examples published on LogicSphere Solutions are provided for informational and strategic guidance.',
      sections: [
        {
          heading: 'No Guaranteed Financial Outcomes',
          body: 'Advertising performance (CPC, CPA, ROAS) depends on market demand, budget, offer competitiveness, and landing page conversion behavior. Past implementation blueprints do not guarantee identical future results.',
        },
        {
          heading: 'Editorial Integrity & Advertising Transparency',
          body: 'This website complies with Google AdSense publisher policies and clearly separates independent educational content from display advertisements.',
        },
      ],
    },
    {
      route: '/sitemap',
      title: 'Visual HTML Sitemap & SEO Index | LogicSphere Solutions',
      description:
        'Explore the complete sitemap directory for LogicSphere Solutions. Direct access to all services, blueprints, industries, blog articles, sitemap.xml, and legal pages.',
      heading: 'Complete Website Directory & HTML Sitemap',
      lead: 'Navigate every core page, dedicated service guide, educational blog article, and legal compliance page across LogicSphere Solutions.',
      sections: [
        {
          heading: 'Indexed Site Architecture',
          body: 'Includes Core Agency Pages, 8 Service Landing Pages, 10 Long-Form Educational Guides, Legal Compliance Disclosures, and XML Sitemap access.',
        },
      ],
    },
  ];

  const blogRoutes: PrerenderRouteEntry[] = COMPREHENSIVE_BLOG_ARTICLES.flatMap((article) => {
    const entryBase = {
      title: `${article.title} | LogicSphere Solutions Resources`,
      description: article.metaDescription || article.excerpt,
      heading: article.title,
      lead: article.excerpt,
      sections: article.keyTakeaways.slice(0, 4).map((takeaway, index) => ({
        heading: `Key Takeaway ${index + 1}`,
        body: takeaway,
      })),
    };

    return [
      { route: `/blog/${article.slug}`, ...entryBase },
      { route: `/resources/${article.slug}`, ...entryBase },
    ];
  });

  return [...coreRoutes, ...blogRoutes];
}

function buildFallbackMainHtml(entry: PrerenderRouteEntry): string {
  const sectionsHtml = entry.sections
    .map(
      (sec) => `
            <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
              <h2 style="font-size: 20px; margin-top: 0; color: #071A2F;">${escapeHtml(sec.heading)}</h2>
              <p style="font-size: 15px; color: #334155; margin-bottom: 0;">${escapeHtml(sec.body)}</p>
            </div>`
    )
    .join('\n');

  return `<main style="max-width: 1200px; margin: 40px auto; padding: 0 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6;">
        <article>
          <h1 style="font-size: 36px; font-weight: 800; color: #071A2F; margin-bottom: 16px;">
            ${escapeHtml(entry.heading)}
          </h1>
          <p style="font-size: 18px; color: #475569; margin-bottom: 30px;">
            ${escapeHtml(entry.lead)}
          </p>
          <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-bottom: 40px;">
            ${sectionsHtml}
          </section>
          <section style="padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="font-size: 20px; color: #071A2F; margin-top: 0;">LogicSphere Solutions</h2>
            <p style="color: #475569; margin: 0;">
              Founder &amp; CEO: Shantono Mitra &bull; Email: <a href="mailto:Shantonu.mitra9@gmail.com" style="color: #0066CC;">Shantonu.mitra9@gmail.com</a> &bull; <a href="/contact" style="color: #0066CC;">Schedule a Consultation</a>
            </p>
          </section>
        </article>
      </main>`;
}

export function prerenderPublicRoutes(distDir: string): number {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    return 0;
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const routes = getStaticRoutes();
  let generatedCount = 0;

  for (const entry of routes) {
    const cleanRoute = entry.route.replace(/^\/+/, '');
    const canonicalUrl = `${SITE_ORIGIN}/${cleanRoute}`;
    const safeTitle = escapeHtml(entry.title);
    const safeDesc = escapeHtml(entry.description);

    let html = templateHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(/<main[\s\S]*?<\/main>/i, buildFallbackMainHtml(entry));

    const outFilePath = path.join(distDir, `${cleanRoute}.html`);
    fs.mkdirSync(path.dirname(outFilePath), { recursive: true });
    fs.writeFileSync(outFilePath, html, 'utf-8');
    generatedCount++;
  }

  return generatedCount;
}
