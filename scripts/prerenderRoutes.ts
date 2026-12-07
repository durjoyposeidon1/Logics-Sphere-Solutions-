import fs from 'node:fs';
import path from 'node:path';
import { COMPREHENSIVE_BLOG_ARTICLES, type BlogArticle } from '../src/data/blogArticlesData';
import { DETAILED_SERVICES, WEB_DEVELOPMENT_FAQS } from '../src/data/servicesData';
import firebaseConfig from '../firebase-applet-config.json';

const SITE_ORIGIN = 'https://www.logicspheresolutions.online';

interface PrerenderRouteEntry {
  route: string;
  canonicalRoute?: string;
  title: string;
  description: string;
  image?: string;
  mainHtml: string;
  jsonLdScript?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineMarkdown(rawText: string): string {
  let escaped = escapeHtml(rawText);

  // Markdown links: [label](url)
  escaped = escaped.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
    (_, label: string, url: string) => {
      const safeUrl = url.replace(/"/g, '&quot;');
      const isExternal = safeUrl.startsWith('http');
      return `<a href="${safeUrl}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''} style="color:#0066CC;text-decoration:underline;">${label}</a>`;
    }
  );

  // Inline code
  escaped = escaped.replace(
    /`([^`]+)`/g,
    '<code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-family:ui-monospace,monospace;font-size:0.9em;color:#0f172a;">$1</code>'
  );

  // Bold & italic
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  escaped = escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  return escaped;
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const htmlBlocks: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(escapeHtml(lines[i]));
        i++;
      }
      i++;
      htmlBlocks.push(
        `<pre style="background:#0f172a;color:#e2e8f0;padding:16px;border-radius:10px;overflow-x:auto;font-size:13px;line-height:1.6;margin:20px 0;"><code>${codeLines.join('\n')}</code></pre>`
      );
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      htmlBlocks.push('<hr style="border:0;border-top:1px solid #e2e8f0;margin:28px 0;" />');
      i++;
      continue;
    }

    // Markdown headings
    if (trimmed.startsWith('### ')) {
      htmlBlocks.push(
        `<h3 style="font-size:20px;font-weight:700;color:#071A2F;margin:24px 0 10px;">${formatInlineMarkdown(trimmed.slice(4))}</h3>`
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      htmlBlocks.push(
        `<h2 style="font-size:24px;font-weight:800;color:#071A2F;margin:32px 0 12px;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">${formatInlineMarkdown(trimmed.slice(3))}</h2>`
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('# ')) {
      htmlBlocks.push(
        `<h2 style="font-size:26px;font-weight:800;color:#071A2F;margin:32px 0 12px;">${formatInlineMarkdown(trimmed.slice(2))}</h2>`
      );
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const headerCells = trimmed
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      i += 2; // Skip header + separator row

      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const rowCells = lines[i]
          .trim()
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
        bodyRows.push(rowCells);
        i++;
      }

      const theadHtml = `<thead><tr style="background:#f8fafc;">${headerCells
        .map(
          (cell) =>
            `<th style="text-align:left;padding:10px 14px;border:1px solid #cbd5e1;font-size:14px;color:#071A2F;">${formatInlineMarkdown(cell)}</th>`
        )
        .join('')}</tr></thead>`;
      const tbodyHtml = `<tbody>${bodyRows
        .map(
          (row) =>
            `<tr>${row
              .map(
                (cell) =>
                  `<td style="padding:10px 14px;border:1px solid #cbd5e1;font-size:14px;color:#334155;">${formatInlineMarkdown(cell)}</td>`
              )
              .join('')}</tr>`
        )
        .join('')}</tbody>`;

      htmlBlocks.push(
        `<div style="overflow-x:auto;margin:22px 0;"><table style="width:100%;border-collapse:collapse;background:#ffffff;">${theadHtml}${tbodyHtml}</table></div>`
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(formatInlineMarkdown(lines[i].trim().slice(2)));
        i++;
      }
      htmlBlocks.push(
        `<blockquote style="border-left:4px solid #0066CC;background:#f8fafc;padding:14px 18px;margin:20px 0;color:#1e293b;border-radius:0 8px 8px 0;">${quoteLines.join(' ')}</blockquote>`
      );
      continue;
    }

    // Unordered list (including checklists)
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const rawItem = lines[i].trim().replace(/^[-*]\s+/, '');
        const normalized = rawItem
          .replace(/^\[ \]\s*/, 'Check: ')
          .replace(/^\[x\]\s*/i, 'Completed: ');
        items.push(`<li style="margin-bottom:8px;">${formatInlineMarkdown(normalized)}</li>`);
        i++;
      }
      htmlBlocks.push(`<ul style="padding-left:22px;margin:16px 0;color:#334155;">${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const rawItem = lines[i].trim().replace(/^\d+\.\s+/, '');
        items.push(`<li style="margin-bottom:8px;">${formatInlineMarkdown(rawItem)}</li>`);
        i++;
      }
      htmlBlocks.push(`<ol style="padding-left:22px;margin:16px 0;color:#334155;">${items.join('')}</ol>`);
      continue;
    }

    // Standard paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,3}\s|```|---+$|> |[-*]\s+|\d+\.\s+|\|)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    htmlBlocks.push(
      `<p style="font-size:16px;color:#334155;line-height:1.75;margin:14px 0;">${formatInlineMarkdown(paraLines.join(' '))}</p>`
    );
  }

  return htmlBlocks.join('\n');
}

function wrapArticlePage(heading: string, lead: string, bodyHtml: string): string {
  return `<main style="max-width: 1120px; margin: 40px auto; padding: 0 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.65; color: #1e293b;">
        <article>
          <header style="margin-bottom: 28px; padding-bottom: 20px; border-bottom: 2px solid #e2e8f0;">
            <h1 style="font-size: 34px; font-weight: 800; color: #071A2F; margin: 0 0 14px; line-height: 1.2;">
              ${escapeHtml(heading)}
            </h1>
            <p style="font-size: 18px; color: #475569; margin: 0;">
              ${escapeHtml(lead)}
            </p>
          </header>
          ${bodyHtml}
          <footer style="margin-top: 40px; padding: 22px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="font-size: 18px; color: #071A2F; margin: 0 0 8px;">LogicSphere Solutions</h2>
            <p style="color: #475569; margin: 0; font-size: 14px;">
              Authored and reviewed by <strong>Shantono Mitra</strong>, Founder &amp; CEO &bull;
              Email: <a href="mailto:Shantonu.mitra9@gmail.com" style="color: #0066CC;">Shantonu.mitra9@gmail.com</a> &bull;
              <a href="/contact" style="color: #0066CC;">Request a Strategy Audit</a> &bull;
              <a href="/blog" style="color: #0066CC;">Editorial Library</a>
            </p>
          </footer>
        </article>
      </main>`;
}

function buildBlogDetailMainHtml(
  article: BlogArticle,
  allArticles: BlogArticle[] = COMPREHENSIVE_BLOG_ARTICLES
): string {
  const takeawaysHtml = article.keyTakeaways?.length
    ? `<section style="padding: 20px 24px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; margin-bottom: 28px;">
        <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 12px;">Key Strategic Takeaways</h2>
        <ul style="padding-left: 20px; margin: 0; color: #1e293b;">
          ${article.keyTakeaways
            .map((t) => `<li style="margin-bottom: 8px; font-size: 15px;">${escapeHtml(t)}</li>`)
            .join('\n          ')}
        </ul>
      </section>`
    : '';

  const metaStrip = `<div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: #475569; margin-bottom: 20px;">
      <span><strong>Category:</strong> ${escapeHtml(article.category)}</span>
      <span><strong>Author:</strong> ${escapeHtml(article.author.name)} (${escapeHtml(article.author.title)})</span>
      <span><strong>Reading Time:</strong> ${escapeHtml(article.readingTime)}</span>
      <span><strong>Published:</strong> ${escapeHtml(article.createdAt.slice(0, 10))}</span>
      <span><strong>Last Updated:</strong> ${escapeHtml(article.updatedAt.slice(0, 10))}</span>
    </div>`;

  const safeCoverSrc =
    article.coverImage && !article.coverImage.startsWith('data:')
      ? article.coverImage
      : '/images/blog/paid-search.jpg';

  const coverHtml = `<figure style="margin: 0 0 24px;">
        <img src="${escapeHtml(safeCoverSrc)}" alt="${escapeHtml(article.title)}" style="width: 100%; max-height: 440px; object-fit: cover; border-radius: 12px;" />
      </figure>`;

  const relatedLinks = allArticles
    .filter((other) => other.slug !== article.slug)
    .slice(0, 4)
    .map(
      (other) =>
        `<li><a href="/blog/${escapeHtml(other.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(other.title)}</a> — ${escapeHtml(other.excerpt)}</li>`
    )
    .join('\n');

  const relatedSection = `<section style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
      <h2 style="font-size: 22px; color: #071A2F; margin: 0 0 12px;">Related Guides &amp; Playbooks</h2>
      <ul style="padding-left: 20px; color: #334155;">
        ${relatedLinks}
      </ul>
    </section>`;

  const editorialBox = `<section style="margin-top: 28px; padding: 18px 22px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
      <h2 style="font-size: 18px; color: #071A2F; margin: 0 0 6px;">Editorial Independence &amp; Review Policy</h2>
      <p style="font-size: 14px; color: #475569; margin: 0;">
        This guide is written and maintained by LogicSphere Solutions using direct ad-platform engineering workflows, GA4/CAPI measurement standards, and production software architecture experience. Editorial content is independent of automated programmatic display advertising.
      </p>
    </section>`;

  const bodyHtml = [
    metaStrip,
    coverHtml,
    takeawaysHtml,
    `<section>${markdownToHtml(article.content)}</section>`,
    editorialBox,
    relatedSection,
  ].join('\n');

  return wrapArticlePage(article.title, article.excerpt, bodyHtml);
}

function buildServiceDetailMainHtml(service: (typeof DETAILED_SERVICES)[string]): string {
  const deliverablesHtml = service.deliverables
    .map(
      (del) => `<div style="padding: 18px; border: 1px solid #e2e8f0; border-radius: 10px; background: #ffffff;">
        <h3 style="font-size: 18px; color: #071A2F; margin: 0 0 8px;">${escapeHtml(del.title)}</h3>
        <p style="font-size: 14px; color: #334155; margin: 0;">${escapeHtml(del.desc)}</p>
      </div>`
    )
    .join('\n');

  const processHtml = service.processSteps
    .map(
      (step) => `<li style="margin-bottom: 12px;">
        <strong>Phase ${escapeHtml(step.step)} — ${escapeHtml(step.title)}:</strong> ${escapeHtml(step.desc)}
      </li>`
    )
    .join('\n');

  const faqsHtml = service.faqs
    .map(
      (faq) => `<div style="margin-bottom: 16px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
        <h3 style="font-size: 16px; color: #071A2F; margin: 0 0 6px;">${escapeHtml(faq.q)}</h3>
        <p style="font-size: 14px; color: #334155; margin: 0;">${escapeHtml(faq.a)}</p>
      </div>`
    )
    .join('\n');

  const relatedHtml = service.relatedArticles
    .map(
      (art) =>
        `<li><a href="/blog/${escapeHtml(art.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(art.title)}</a></li>`
    )
    .join('\n');

  const bodyHtml = `
    <section style="margin-bottom: 28px; padding: 18px 22px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <p style="margin: 0 0 8px;"><strong>Category:</strong> ${escapeHtml(service.category)} &bull; <strong>Typical Deployment:</strong> ${escapeHtml(service.timeline)}</p>
      <p style="margin: 0;"><strong>Who This Is Built For:</strong> ${escapeHtml(service.targetAudience)}</p>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 16px;">Core Deliverables &amp; Engineering Scope</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
        ${deliverablesHtml}
      </div>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">4-Stage Execution Roadmap</h2>
      <ol style="padding-left: 22px; color: #334155;">
        ${processHtml}
      </ol>
      <p style="font-size: 14px; color: #475569;"><strong>Primary Technology Stack:</strong> ${escapeHtml(service.techStack.join(', '))}</p>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Frequently Asked Questions</h2>
      ${faqsHtml}
    </section>

    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 22px; color: #071A2F; margin: 0 0 10px;">Recommended Reading &amp; Strategy Guides</h2>
      <ul style="padding-left: 20px;">
        ${relatedHtml}
      </ul>
    </section>

    <section style="margin-bottom: 24px; padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 10px;">Measurement Standards, Reporting &amp; Client Ownership</h2>
      <p style="font-size: 14px; color: #334155; margin: 0 0 10px;">
        Every ${escapeHtml(service.title)} engagement is anchored to verified unit economics rather than vanity clicks. Before any campaign scales or software module enters production, LogicSphere Solutions configures first-party Google Analytics 4 event schemas, server-side conversion validation, and direct CRM or database audit logging so leadership sees true cost per qualified outcome.
      </p>
      <p style="font-size: 14px; color: #334155; margin: 0;">
        All advertising accounts, domain registrations, analytics properties, and contracted custom software repositories stay permanently under your organization’s direct ownership. To model break-even acquisition targets before launching, visit our <a href="/resources" style="color: #0066CC;">Marketing Economics Toolkit &amp; ROAS Calculator</a> or <a href="/contact" style="color: #0066CC;">request a direct architecture review</a>.
      </p>
    </section>
  `;

  return wrapArticlePage(service.title, `${service.tagline}. ${service.description}`, bodyHtml);
}

function buildWebDevelopmentJsonLd(): string {
  const origin = SITE_ORIGIN;
  const graph = [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${origin}/#organization`,
      name: 'LogicSphere Solutions',
      alternateName: 'LogicSphere',
      slogan: 'Where Logic Meets Digital Growth.',
      url: origin,
      logo: `${origin}/logo.svg`,
      image: `${origin}/images/services/custom-website-development-agency.webp`,
      description:
        'LogicSphere Solutions helps businesses grow with digital marketing, Google Ads, Meta Ads, SEO, lead generation, and professional web development services.',
      founder: {
        '@type': 'Person',
        name: 'Shantono Mitra',
        jobTitle: 'Founder & CEO',
        email: 'Shantonu.mitra9@gmail.com',
        url: `${origin}/about`,
      },
      telephone: '+8801618921651',
      email: 'Shantonu.mitra9@gmail.com',
      areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
      sameAs: ['https://wa.me/8801618921651'],
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'LogicSphere Solutions',
      url: origin,
      description: 'Where Logic Meets Digital Growth.',
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Service',
      '@id': `${origin}/services/web-development#service`,
      url: `${origin}/services/web-development`,
      name: 'Website Development Services',
      serviceType: 'Website Development Company',
      description:
        'LogicSphere Solutions is a trusted website development company offering custom, small business, and e-commerce web services for USA, UK, Canada & worldwide.',
      provider: { '@id': `${origin}/#organization` },
      areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Small business owners, startups, entrepreneurs, and e-commerce companies',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Website Development Capabilities',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Website Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Website Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Responsive Website Design' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-commerce Website Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Landing Page Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Speed Optimization' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Maintenance and Support' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${origin}/services/web-development#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
        { '@type': 'ListItem', position: 3, name: 'Website Development', item: `${origin}/services/web-development` },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${origin}/services/web-development#faq`,
      mainEntity: WEB_DEVELOPMENT_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function buildWebDevelopmentMainHtml(): string {
  const capabilities = [
    {
      title: 'Business Website Development',
      desc: 'Structured corporate and service-business websites designed to clearly communicate your value proposition, showcase capabilities, and convert visitors into qualified inquiries.',
    },
    {
      title: 'Custom Website Development',
      desc: 'Tailor-made web applications and frontends built with React, TypeScript, and Tailwind CSS—free from heavy third-party theme bloat and rigid page-builder constraints.',
    },
    {
      title: 'Responsive Website Design',
      desc: 'Mobile-first layouts tested across smartphones, tablets, and desktop monitors so prospects enjoy readable typography and effortless navigation on every screen size.',
    },
    {
      title: 'E-commerce Website Development',
      desc: 'Clean product architecture, intuitive browsing, mobile-friendly checkout UX, and conversion tracking built to help online stores turn shoppers into customers.',
    },
    {
      title: 'Landing Page Development',
      desc: 'Focused campaign landing pages for Google Ads and Meta Ads designed around clear messaging match, trust signals, and frictionless inquiry forms.',
    },
    {
      title: 'Website Speed Optimization',
      desc: 'Compressed WebP imagery, code splitting, lazy loading below the fold, and explicit layout dimensions engineered for responsive Core Web Vitals.',
    },
    {
      title: 'Website Maintenance and Support',
      desc: 'Ongoing content updates, security checks, technical SEO adjustments, and conversion refinements as your business expands.',
    },
  ];

  const steps = [
    { step: '01', title: 'Discovery & Requirements', desc: 'We review your business model, target buyers in the USA, UK, Canada, and all over the world, competitors, and site objectives.' },
    { step: '02', title: 'Sitemap & UX Planning', desc: 'We organize page structure, navigation paths, heading hierarchy, and clear calls to action before design begins.' },
    { step: '03', title: 'Custom Development', desc: 'We build responsive React, TypeScript, and Tailwind CSS interfaces with clean code, WebP assets, and accessibility.' },
    { step: '04', title: 'QA, SEO & Tracking Setup', desc: 'We verify mobile layouts, contact routing, metadata, Schema.org markup, and GA4 / Google Tag Manager events.' },
    { step: '05', title: 'Launch & Ongoing Support', desc: 'We deploy smoothly to production and remain available for maintenance, speed improvements, and growth expansions.' },
  ];

  const guides = [
    { title: 'Common Website Design Mistakes That Reduce Conversions', slug: 'common-website-design-mistakes-that-reduce-conversions' },
    { title: 'How to Improve Website Speed and Mobile User Experience', slug: 'how-to-improve-website-speed-and-mobile-user-experience' },
    { title: "A Beginner's Guide to Landing Pages and Lead Generation", slug: 'beginners-guide-to-landing-pages-and-lead-generation' },
    { title: 'E-Commerce Checkout Optimization & Unit Economics Guide', slug: 'ecommerce-checkout-cro-and-unit-economics-guide' },
  ];

  const bodyHtml = `
    <nav aria-label="Breadcrumb" style="font-size: 13px; color: #475569; margin-bottom: 16px;">
      <a href="/" style="color: #0066CC;">Home</a> &rsaquo;
      <a href="/services" style="color: #0066CC;">Services</a> &rsaquo;
      <span>Website Development</span>
    </nav>

    <figure style="margin: 0 0 28px;">
      <img src="/images/services/custom-website-development-agency.webp" alt="Custom website development company engineering responsive React and TypeScript business websites" width="960" height="540" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
      <figcaption style="font-size: 13px; color: #475569; margin-top: 8px;">Conversion-focused business website design and custom frontend architecture for USA, UK, Canada, and global clients.</figcaption>
    </figure>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">Website Development Services</h2>
      <p style="color: #334155; margin: 0 0 18px;">Whether you are launching a new venture or replacing an outdated site that fails to convert visitors, our website development services align technical structure, visual clarity, and lead capture around measurable business objectives.</p>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
        ${capabilities
          .map(
            (cap) => `<div style="padding: 18px; border: 1px solid #e2e8f0; border-radius: 10px; background: #ffffff;">
              <h3 style="font-size: 18px; color: #071A2F; margin: 0 0 8px;">${escapeHtml(cap.title)}</h3>
              <p style="font-size: 14px; color: #334155; margin: 0;">${escapeHtml(cap.desc)}</p>
            </div>`
          )
          .join('\n')}
      </div>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">Custom Website Development</h2>
      <p style="color: #334155; margin: 0 0 12px;">Generic page-builder templates often pack dozens of unused scripts, conflicting plugins, and rigid layouts that slow down mobile browsing. As a dedicated website development company, we write clean, modular code using React, TypeScript, and Tailwind CSS tailored to your exact buyer journey, paired seamlessly with our <a href="/services/seo" style="color: #0066CC; font-weight: 600;">technical SEO services</a> and <a href="/services/digital-marketing" style="color: #0066CC; font-weight: 600;">full-funnel digital marketing services</a>.</p>
      <figure style="margin: 18px 0 0;">
        <img src="/images/services/website-speed-technical-seo-optimization.webp" alt="Custom website development architecture focused on technical SEO and Core Web Vitals optimization" width="960" height="540" loading="lazy" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
      </figure>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">Small Business Website Development</h2>
      <p style="color: #334155; margin: 0 0 12px;">When prospective customers in the USA, UK, Canada, or anywhere around the world evaluate a local business or emerging startup, your website is the first proof of credibility. Our small business website development prioritizes clear service explanations, scannable layouts, and straightforward consultation forms across all <a href="/industries" style="color: #0066CC; font-weight: 600;">industries we serve</a>.</p>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">E-commerce Website Development</h2>
      <p style="color: #334155; margin: 0 0 12px;">Online shoppers abandon stores with sluggish product pages and clunky checkout forms. Our e-commerce website development focuses on fast product discovery, mobile checkout UX, purchase tracking, and optional <a href="/services/software-development" style="color: #0066CC; font-weight: 600;">custom inventory, POS, and ERP software</a> integrations.</p>
      <figure style="margin: 18px 0 0;">
        <img src="/images/services/ecommerce-small-business-website-design.webp" alt="E-commerce and small business website development built for mobile shopping and inventory integration" width="960" height="540" loading="lazy" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
      </figure>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">Website Development Process</h2>
      <ol style="padding-left: 22px; color: #334155;">
        ${steps
          .map(
            (s) => `<li style="margin-bottom: 10px;"><strong>Step ${escapeHtml(s.step)} — ${escapeHtml(s.title)}:</strong> ${escapeHtml(s.desc)}</li>`
          )
          .join('\n')}
      </ol>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 26px; color: #071A2F; margin: 0 0 12px;">Why Choose LogicSphere Solutions?</h2>
      <p style="color: #334155; margin: 0 0 12px;">Led by Founder &amp; CEO Shantono Mitra, LogicSphere Solutions unites clean frontend engineering with practical digital acquisition experience—giving you 100% ownership of your domain, hosting, analytics properties, and website code. Learn more <a href="/about" style="color: #0066CC; font-weight: 600;">about our agency</a>, return to our <a href="/" style="color: #0066CC; font-weight: 600;">homepage</a>, or <a href="/contact" style="color: #0066CC; font-weight: 600;">contact us for a quote</a>.</p>
    </section>

    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Recommended Web Design, Speed &amp; SEO Guides</h2>
      <ul style="padding-left: 20px;">
        ${guides
          .map(
            (g) => `<li style="margin-bottom: 6px;"><a href="/blog/${escapeHtml(g.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(g.title)}</a></li>`
          )
          .join('\n')}
      </ul>
    </section>

    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Frequently Asked Questions</h2>
      ${WEB_DEVELOPMENT_FAQS.map(
        (faq) => `<div style="margin-bottom: 14px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h3 style="font-size: 16px; color: #071A2F; margin: 0 0 6px;">${escapeHtml(faq.q)}</h3>
          <p style="font-size: 14px; color: #334155; margin: 0;">${escapeHtml(faq.a)}</p>
        </div>`
      ).join('\n')}
    </section>
  `;

  return wrapArticlePage(
    'Website Development Company for High-Converting Business Websites',
    'LogicSphere Solutions builds fast, mobile-responsive, and SEO-ready websites for small businesses, startups, and e-commerce brands across the USA, UK, Canada, and all over the world.',
    bodyHtml
  );
}

function getStaticRoutes(): PrerenderRouteEntry[] {
  const servicesList = Object.values(DETAILED_SERVICES);

  const servicesOverviewBody = `
    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 16px;">Full-Stack Acquisition &amp; Enterprise Software Services</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px;">
        ${servicesList
          .map(
            (svc) => `<div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
              <h3 style="font-size: 19px; margin: 0 0 8px;"><a href="/services/${escapeHtml(svc.slug)}" style="color: #0066CC;">${escapeHtml(svc.title)}</a></h3>
              <p style="font-size: 14px; color: #334155; margin: 0 0 10px;">${escapeHtml(svc.description)}</p>
              <p style="font-size: 13px; color: #475569; margin: 0;"><strong>Deliverables:</strong> ${escapeHtml(svc.deliverables.map((d) => d.title).join(', '))}</p>
            </div>`
          )
          .join('\n')}
      </div>
    </section>
    <section style="padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="font-size: 22px; color: #071A2F; margin: 0 0 10px;">How Our Services Work Together</h2>
      <p style="color: #334155; margin: 0;">LogicSphere Solutions pairs demand capture (Google Search &amp; Meta Ads) with sub-second React landing pages, clean Schema.org technical SEO, and custom operational software (POS, Inventory, Accounting, CRM/ERP, HR, School, and Hospital systems) so revenue leaks are eliminated from initial click through back-office fulfillment.</p>
    </section>
  `;

  const aboutBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Executive Leadership &amp; Agency Story</h2>
      <p>LogicSphere Solutions was established by <strong>Shantono Mitra</strong> (Founder &amp; CEO) to resolve a persistent gap in digital services: agencies optimizing for superficial clicks and impressions while business owners struggle with unqualified inquiries, broken attribution tracking, and disconnected manual spreadsheets.</p>
      <p>Our team integrates disciplined performance media buying (Google Ads Search, Performance Max, and Meta Conversions API campaigns), sub-second web engineering, and custom ERP, POS, Inventory, and institutional management software.</p>
      <p>Operating globally with responsive scheduling, LogicSphere Solutions partners with retail chains, healthcare clinics, real estate developers, educational institutes, and B2B service firms that require transparent engineering rather than opaque monthly retainers.</p>
    </section>
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Four Core Operational Principles</h2>
      <ul style="padding-left: 20px; color: #334155;">
        <li style="margin-bottom: 10px;"><strong>Intent Over Volume:</strong> Ten qualified inquiries from budget-verified buyers outperform ten thousand accidental clicks. We deploy qualification friction, negative keyword sculpting, and search-term hygiene across every campaign.</li>
        <li style="margin-bottom: 10px;"><strong>Server-Side Attribution &amp; Telemetry:</strong> Client-side browser pixels routinely lose conversion telemetry due to ad blockers and privacy restrictions. We build server-side Google Tag Manager and Meta CAPI pipelines with CRM webhook synchronization.</li>
        <li style="margin-bottom: 10px;"><strong>Complete Client Asset Ownership:</strong> We build campaigns strictly inside each client’s own Google Ads, Meta Business Manager, GA4, and hosting accounts. Clients retain full historical pixel data, domains, and source deliverables.</li>
        <li style="margin-bottom: 10px;"><strong>Direct Senior Accountability:</strong> Prospective clients and retainers work directly with Shantono Mitra and engineering leads—never handed off to unvetted juniors.</li>
      </ul>
    </section>
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Why Marketing and Back-Office Software Belong Together</h2>
      <p>Generating new customer demand is only half of predictable revenue growth. When qualified inquiries arrive on slow web pages or get lost inside unorganized chat threads and fragmented branch spreadsheets, marketing budgets leak profitability. By combining high-speed React acquisition landing pages, CRM pipeline tracking, and custom POS, Inventory, Accounting, HR, School, and Hospital management systems, our engineering practice closes the loop between first ad click and settled invoice.</p>
    </section>
    <section style="margin-bottom: 28px; padding: 20px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px;">
      <h2 style="font-size: 22px; color: #071A2F; margin: 0 0 10px;">Editorial Policy &amp; Content Verification Standards</h2>
      <p style="margin: 0 0 8px;">LogicSphere Solutions publishes original long-form technical guides, financial calculation models, and implementation blueprints for business owners, marketers, and software buyers.</p>
      <p style="margin: 0;">Every article and resource tool is authored, verified against current Google Search, Google Ads, Meta CAPI, and relational database specifications, and periodically updated with visible revision timestamps. We clearly separate independent editorial analysis from automated Google AdSense display advertising and never publish fabricated testimonials or unsubstantiated performance guarantees. Read our latest work in the <a href="/blog" style="color: #0066CC;">Editorial Library</a> or model unit economics in our <a href="/resources" style="color: #0066CC;">ROAS Calculator Toolkit</a>.</p>
    </section>
  `;

  const blueprintsBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 16px;">Verified Implementation Architectures Across Key Verticals</h2>
      <div style="display: grid; gap: 18px;">
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">1. Real Estate Acquisition &amp; Buyer Qualification Blueprint</h3>
          <p><strong>Bottleneck Solved:</strong> Generic native ad forms generate high ratios of invalid contact numbers and unverified browsers.</p>
          <p><strong>Architecture:</strong> High-intent local Search campaigns paired with neighborhood video Reels routing traffic to a 4-step qualification landing page (property tier, purchase timeline, financing readiness) connected via instant WhatsApp and CRM webhooks.</p>
          <p style="margin: 0;"><strong>Verification Controls:</strong> Server-side CRM status webhooks feed qualified site-visit events back to Google Ads Offline Conversions and Meta CAPI so bidding algorithms prioritize real buyers.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">2. Healthcare Clinic &amp; Medical Scheduling System</h3>
          <p><strong>Bottleneck Solved:</strong> Policy disapprovals in medical advertising and slow mobile booking forms causing drop-offs.</p>
          <p><strong>Architecture:</strong> Policy-compliant educational doctor copy, LocalBusiness JSON-LD Schema, Google Business Profile optimization, and sub-second React booking flows.</p>
          <p style="margin: 0;"><strong>Operational Sync:</strong> Optional integration with custom <a href="/services/software-development" style="color: #0066CC;">Hospital Management Software (HMS)</a> modules for OPD slot scheduling, lab invoicing, and diagnostic report portals.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">3. Unified Multi-Branch ERP, POS, Inventory &amp; Accounting Suite</h3>
          <p><strong>Bottleneck Solved:</strong> Stock shrinkage, slow manual counter billing, and fragmented branch spreadsheets.</p>
          <p><strong>Architecture:</strong> Normalized PostgreSQL databases powering barcode POS counters, offline-first billing sync, real-time stock ledgers, double-entry financial accounting, biometric HR payroll, and strict RBAC access logs.</p>
          <p style="margin: 0;"><strong>Auditability:</strong> Immutable stock movement tables prevent silent deletions and reconcile branch cash drawers automatically against daily shift closings.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">4. E-Commerce Server-Side Meta CAPI &amp; Blended MER Measurement</h3>
          <p><strong>Bottleneck Solved:</strong> Missing 20–35% of conversion events due to browser privacy blocks and over-counting platform attribution.</p>
          <p><strong>Architecture:</strong> Deduplicated browser Pixel + server-side Meta Conversions API, Enhanced Conversions for Google Shopping, checkout friction audits, and financial Blended MER dashboards.</p>
          <p style="margin: 0;"><strong>Reference Guide:</strong> Explore full implementation steps in our <a href="/blog/server-side-gtm-and-meta-capi-attribution-guide" style="color: #0066CC;">Server-Side GTM &amp; Meta CAPI Guide</a> and <a href="/blog/ecommerce-checkout-cro-and-unit-economics-guide" style="color: #0066CC;">E-Commerce CRO &amp; Unit Economics Playbook</a>.</p>
        </div>
      </div>
    </section>
    <section style="padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">Engineering Governance Across Every Blueprint</h2>
      <p style="margin: 0;">Every architecture documented above avoids unverified performance promises. Instead, teams implement clean telemetry, strict financial break-even thresholds calculated via our <a href="/resources" style="color: #0066CC;">ROAS Calculator</a>, and full source ownership from day one.</p>
    </section>
  `;

  const industriesBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 16px;">Sector-Specific Acquisition Playbooks &amp; Software Engineering</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px;">
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 19px; color: #071A2F; margin: 0 0 8px;">Luxury &amp; Commercial Real Estate</h3>
          <p style="font-size: 14px; color: #334155;">Qualified property investor and homebuyer pipelines using radius geo-fencing, Single-Theme Search Ad Groups, and WhatsApp CRM routing with income/timeline verification. Read our <a href="/blog/how-to-generate-quality-real-estate-leads" style="color: #0066CC;">Real Estate Lead Qualification Guide</a>.</p>
          <p style="font-size: 13px; color: #475569; margin: 0;"><strong>KPI Focus:</strong> Cost per verified site visit, qualification pass rate, and sales-pipeline velocity.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 19px; color: #071A2F; margin: 0 0 8px;">Healthcare Clinics, Diagnostics &amp; Hospitals</h3>
          <p style="font-size: 14px; color: #334155;">Policy-compliant local search patient acquisition paired with custom Hospital Management Software (HMS) handling OPD scheduling, EMR records, lab billing, and pharmacy stock.</p>
          <p style="font-size: 13px; color: #475569; margin: 0;"><strong>KPI Focus:</strong> Confirmed patient appointments, OPD turnaround speed, and pharmacy expiry control.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 19px; color: #071A2F; margin: 0 0 8px;">B2B &amp; Professional Consultancies</h3>
          <p style="font-size: 14px; color: #334155;">High-intent executive search demand capture, multi-step lead scoring, CRM pipeline automation, and executive authority content designed for longer multi-stakeholder sales cycles.</p>
          <p style="font-size: 13px; color: #475569; margin: 0;"><strong>KPI Focus:</strong> SQL-to-proposal ratio, pipeline dollar coverage, and Customer Acquisition Cost (CAC) payback.</p>
        </div>
        <div style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h3 style="font-size: 19px; color: #071A2F; margin: 0 0 8px;">E-Commerce, Retail Chains &amp; Educational Institutes</h3>
          <p style="font-size: 14px; color: #334155;">Server-side Meta CAPI attribution and checkout CRO for online stores, multi-branch retail POS &amp; inventory ledgers, and school student/fee management portals with guardian communication workflows.</p>
          <p style="font-size: 13px; color: #475569; margin: 0;"><strong>KPI Focus:</strong> Blended Marketing Efficiency Ratio (MER), Contribution Margin per Order, and branch inventory accuracy.</p>
        </div>
      </div>
    </section>
    <section style="margin-bottom: 24px; padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 10px;">How Industry Economics Shape Campaign &amp; Software Architecture</h2>
      <p style="margin: 0 0 10px;">No two sectors share identical buyer urgency or gross margins. A dental clinic acquiring local recurring patients operates under completely different Break-Even CPA rules than a B2B software consultancy or a high-volume retail store. That is why every LogicSphere engagement begins by establishing unit economics thresholds in our <a href="/resources" style="color: #0066CC;">Break-Even ROAS Calculator</a> before selecting media channels or engineering deliverables.</p>
      <p style="margin: 0;">Explore detailed vertical playbooks in our <a href="/services/software-development" style="color: #0066CC;">Custom Software Development</a>, <a href="/services/google-ads" style="color: #0066CC;">Google Ads Management</a>, and <a href="/blog/guide-to-school-hospital-hr-management-software" style="color: #0066CC;">Institutional Software Architecture Guide</a>.</p>
    </section>
  `;

  const processBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Our 5-Stage Growth Engineering Process</h2>
      <ol style="padding-left: 22px; color: #334155;">
        <li style="margin-bottom: 14px;"><strong>Stage 01 — Think &amp; Discover (Days 1–3):</strong> Forensic audit of historical ad waste, competitor bidding analysis, audience persona mapping, unit economics modeling, and operational bottleneck interviews across sales or branch teams.</li>
        <li style="margin-bottom: 14px;"><strong>Stage 02 — Strategize &amp; Architect (Days 4–7):</strong> Custom React landing page construction, Google Tag Manager server-side container setup, Meta Conversions API verification, CRM webhook integration, and relational database ER diagramming for custom software builds.</li>
        <li style="margin-bottom: 14px;"><strong>Stage 03 — Execute &amp; Launch (Days 8–14):</strong> Deployment of Single-Theme Ad Groups (STAG), exhaustive negative keyword lists, structured creative hook variants, and milestone-gated staging environments for software applications.</li>
        <li style="margin-bottom: 14px;"><strong>Stage 04 — Optimize &amp; Refine (Weeks 3–4):</strong> Weekly search-term pruning, creative fatigue replacement, bid calibration, landing page headline and form A/B refinement, and Core Web Vitals profiling.</li>
        <li style="margin-bottom: 14px;"><strong>Stage 05 — Scale &amp; Grow (Month 2+):</strong> Disciplined budget scaling governed by Blended Marketing Efficiency Ratio (MER), Contribution Margin per customer, and verified sales-team or inventory capacity.</li>
      </ol>
    </section>
    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 22px; color: #071A2F; margin: 0 0 10px;">Weekly Cadence &amp; Deliverable Transparency</h2>
      <p>Clients receive structured weekly visibility covering three concrete dimensions: wasted spend eliminated (negative keywords and excluded placements), lead qualification rates recorded inside the CRM, and next-week hypotheses tested across landing pages or creative hooks. Software engagements include milestone staging links, role-based security testing, and clean operator documentation.</p>
    </section>
    <section style="padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 8px;">100% Client Account Ownership Guarantee</h2>
      <p style="margin: 0; color: #334155;">All ad accounts, Analytics properties, custom domains, and bespoke software repositories remain under the client’s direct legal and administrative ownership from day one. Model your campaign budgets beforehand with our <a href="/resources" style="color: #0066CC;">Unit Economics Calculator</a> or read our <a href="/blog/b2b-crm-pipeline-and-pos-inventory-audit-checklist" style="color: #0066CC;">Pre-Development Audit Checklist</a>.</p>
    </section>
  `;

  const contactBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Direct Strategy &amp; Consultation Channels</h2>
      <p>Every project inquiry at LogicSphere Solutions is reviewed directly by Founder &amp; CEO <strong>Shantono Mitra</strong> and senior engineering specialists—never routed to scripted call centers or automated sales bots.</p>
      <ul style="padding-left: 20px; color: #334155;">
        <li style="margin-bottom: 8px;"><strong>Official Email:</strong> <a href="mailto:Shantonu.mitra9@gmail.com" style="color: #0066CC;">Shantonu.mitra9@gmail.com</a> (monitored directly by Founder &amp; CEO Shantono Mitra)</li>
        <li style="margin-bottom: 8px;"><strong>WhatsApp &amp; Direct Phone:</strong> <a href="https://wa.me/8801618921651" style="color: #0066CC;">+880 1618-921651</a></li>
        <li style="margin-bottom: 8px;"><strong>Operating Hours:</strong> Monday – Saturday, 9:00 AM – 8:00 PM (GMT+6), serving domestic and international clients globally</li>
        <li style="margin-bottom: 8px;"><strong>Primary Service Scope:</strong> Google Ads Management, Meta Ads &amp; CAPI Attribution, Technical SEO, Sub-Second React Web Engineering, and Custom ERP/POS/CRM/HR/School/Hospital Software</li>
      </ul>
    </section>
    <section style="margin-bottom: 28px; padding: 20px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px;">
      <h2 style="font-size: 20px; color: #071A2F; margin: 0 0 10px;">What to Prepare for a Productive Discovery Audit</h2>
      <p style="margin: 0 0 8px;">To make your initial 20-minute strategy review immediately actionable, bring your current website URL, monthly advertising spend range (or software user/branch count), average customer order value, and primary operational bottleneck.</p>
      <p style="margin: 0;">Before reaching out, you can also calculate your Break-Even CPA and target ROAS threshold using our free <a href="/resources" style="color: #0066CC;">Marketing Economics Calculator</a> or browse our <a href="/case-studies" style="color: #0066CC;">Solution Blueprints</a>.</p>
    </section>
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Frequently Asked Questions</h2>
      <h3 style="font-size: 17px; color: #071A2F; margin: 14px 0 6px;">How quickly can performance marketing campaigns go live?</h3>
      <p>Most acquisition funnels launch within 4 to 7 business days after initial strategy discovery, server-side pixel telemetry verification, landing page readiness checks, and ad account onboarding.</p>
      <h3 style="font-size: 17px; color: #071A2F; margin: 14px 0 6px;">Do clients retain full ownership of ad accounts and custom software source code?</h3>
      <p>Yes, 100%. Clients always hold root administrative ownership of Google Ads, Meta Business Manager, GA4 properties, custom domains, and contracted custom software assets upon project completion.</p>
      <h3 style="font-size: 17px; color: #071A2F; margin: 14px 0 6px;">How do you prevent unqualified lead form spam?</h3>
      <p>We implement multi-step qualification questionnaires (budget tier, service location, purchase timeline) paired with instant WhatsApp and CRM routing so sales teams focus strictly on vetted prospects.</p>
    </section>
  `;

  const blogHubBody = `
    <section style="margin-bottom: 32px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 16px;">All ${COMPREHENSIVE_BLOG_ARTICLES.length} Original Playbooks &amp; Technical Guides</h2>
      <div style="display: grid; gap: 18px;">
        ${COMPREHENSIVE_BLOG_ARTICLES.map(
          (art) => `<article style="padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
            <div style="font-size: 12px; color: #475569; margin-bottom: 6px;">
              <strong>${escapeHtml(art.category)}</strong> &bull; ${escapeHtml(art.readingTime)} &bull; Updated ${escapeHtml(art.updatedAt.slice(0, 10))}
            </div>
            <h3 style="font-size: 20px; margin: 0 0 8px;">
              <a href="/blog/${escapeHtml(art.slug)}" style="color: #0066CC; text-decoration: none;">${escapeHtml(art.title)}</a>
            </h3>
            <p style="font-size: 14px; color: #334155; margin: 0 0 10px;">${escapeHtml(art.excerpt)}</p>
            <p style="font-size: 13px; color: #475569; margin: 0;"><strong>Key Topics:</strong> ${escapeHtml(art.tags.join(', '))}</p>
          </article>`
        ).join('\n')}
      </div>
    </section>
  `;

  const resourcesBody = `
    <section style="margin-bottom: 28px; padding: 22px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 10px;">Interactive Ad Spend, Break-Even CPA &amp; ROAS Unit Economics Calculator</h2>
      <p>Use our live financial modeling tool on this page to compute your Maximum Allowable CPA (<code>Sale Value × Gross Margin %</code>), Break-Even ROAS (<code>1 / Gross Margin</code>), estimated Cost Per Lead, projected new customers, and Net Contribution Profit across Local Service, High-Ticket Real Estate, and E-Commerce scenarios.</p>
    </section>
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 14px;">Curated Study &amp; Implementation Tracks</h2>
      <h3 style="font-size: 18px; color: #071A2F;">Track 01: Paid Search, Meta CAPI &amp; Server-Side Attribution</h3>
      <ul style="padding-left: 20px;">
        ${COMPREHENSIVE_BLOG_ARTICLES.filter((a) =>
          [
            'server-side-gtm-and-meta-capi-attribution-guide',
            'google-ads-vs-meta-ads-for-small-businesses',
            'how-to-measure-digital-marketing-campaign-performance',
            'how-to-generate-quality-real-estate-leads',
          ].includes(a.slug)
        )
          .map(
            (a) =>
              `<li style="margin-bottom: 6px;"><a href="/blog/${escapeHtml(a.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
          )
          .join('\n')}
      </ul>
      <h3 style="font-size: 18px; color: #071A2F;">Track 02: Conversion Web Engineering, SEO &amp; Core Web Vitals</h3>
      <ul style="padding-left: 20px;">
        ${COMPREHENSIVE_BLOG_ARTICLES.filter((a) =>
          [
            'ecommerce-checkout-cro-and-unit-economics-guide',
            'practical-seo-guide-for-small-business-websites',
            'common-website-design-mistakes-that-reduce-conversions',
            'how-to-improve-website-speed-and-mobile-user-experience',
            'beginners-guide-to-landing-pages-and-lead-generation',
            'how-local-businesses-can-build-strong-online-presence',
          ].includes(a.slug)
        )
          .map(
            (a) =>
              `<li style="margin-bottom: 6px;"><a href="/blog/${escapeHtml(a.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
          )
          .join('\n')}
      </ul>
      <h3 style="font-size: 18px; color: #071A2F;">Track 03: Custom ERP, POS &amp; Institutional Software Systems</h3>
      <ul style="padding-left: 20px;">
        ${COMPREHENSIVE_BLOG_ARTICLES.filter((a) =>
          [
            'b2b-crm-pipeline-and-pos-inventory-audit-checklist',
            'how-custom-erp-pos-inventory-software-transforms-businesses',
            'guide-to-school-hospital-hr-management-software',
          ].includes(a.slug)
        )
          .map(
            (a) =>
              `<li style="margin-bottom: 6px;"><a href="/blog/${escapeHtml(a.slug)}" style="color: #0066CC; font-weight: 600;">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
          )
          .join('\n')}
      </ul>
    </section>
    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Performance Marketing &amp; Engineering Reference Glossary</h2>
      <dl>
        <dt style="font-weight: 700; color: #071A2F;">Break-Even ROAS</dt>
        <dd style="margin: 0 0 10px 0; color: #334155;">Calculated as 1 divided by your Gross Margin Percentage. Indicates the minimum revenue multiple required to recover product costs and ad spend.</dd>
        <dt style="font-weight: 700; color: #071A2F;">Marketing Efficiency Ratio (MER)</dt>
        <dd style="margin: 0 0 10px 0; color: #334155;">Total company revenue divided by total paid advertising spend across all acquisition channels.</dd>
        <dt style="font-weight: 700; color: #071A2F;">Server-Side Meta CAPI &amp; GTM</dt>
        <dd style="margin: 0 0 10px 0; color: #334155;">First-party server container pipeline transmitting deduplicated purchase and lead events to ad networks alongside browser pixels.</dd>
        <dt style="font-weight: 700; color: #071A2F;">Core Web Vitals (LCP, INP, CLS)</dt>
        <dd style="margin: 0 0 10px 0; color: #334155;">Google page experience metrics evaluating visual loading speed, interaction latency, and layout stability.</dd>
      </dl>
    </section>
  `;

  const privacyBody = `
    <p><strong>Effective Date:</strong> March 15, 2026 &bull; <strong>Last Updated:</strong> December 1, 2026.</p>
    <h2>1. Data Controller Identification</h2>
    <p>This website (https://www.logicspheresolutions.online/) is owned and operated by <strong>LogicSphere Solutions</strong>, led by Founder &amp; CEO <strong>Shantono Mitra</strong> (Email: Shantonu.mitra9@gmail.com, Phone/WhatsApp: +880 1618-921651). LogicSphere Solutions acts as the primary data controller responsible for information collected through contact forms, diagnostic inquiries, and analytics telemetry on this domain.</p>
    <h2>2. Information We Collect</h2>
    <ul>
      <li><strong>Voluntarily Submitted Inquiry Data:</strong> Full name, business email address, phone or WhatsApp contact number, company website URL, selected service category, budget indicators, and project descriptions provided voluntarily when you submit a strategy audit or contact form.</li>
      <li><strong>Automated Technical Telemetry:</strong> IP address (anonymized where configured), browser user-agent, operating system, device viewport class, referring URL, visited pages, session timestamps, and Core Web Vitals performance logs.</li>
      <li><strong>Local Browser Preferences:</strong> Strictly functional preferences stored in local browser storage to support user navigation state and interactive calculator presets without collecting sensitive personal profiles.</li>
    </ul>
    <h2>3. Google AdSense &amp; Third-Party Advertising Disclosures</h2>
    <p>This website participates in the Google AdSense publisher program (Publisher ID: <code>ca-pub-8384791503974134</code>). Third-party vendors, including Google, use cookies to serve advertisements based on a user’s prior visits to this website or other websites across the Internet. Google’s use of advertising cookies enables it and its certified partners to serve ads tailored to visitor interests.</p>
    <p>Visitors may review and opt out of personalized advertising at any time via <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, the Digital Advertising Alliance choice tool at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>, or the European Interactive Digital Advertising Alliance portal at <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">youronlinechoices.eu</a>.</p>
    <h2>4. Google Analytics 4 (Measurement ID: G-ZGBB4LVD4J) &amp; Vercel Analytics</h2>
    <p>We use Google Analytics 4 and privacy-respecting Vercel Analytics to evaluate overall readership, guide usefulness, traffic diagnostics, and mobile responsiveness. Visitors may disable analytics cookies in browser settings or install the official Google Analytics Opt-out Browser Add-on.</p>
    <h2>5. Purpose and Legal Basis for Processing</h2>
    <p>We process inquiry data solely to evaluate requested digital marketing or software development proposals, schedule discovery calls, respond to client messages, protect platform security against automated spam, and fulfill applicable legal obligations. LogicSphere Solutions never sells, rents, or trades visitor email addresses or phone numbers to third-party data brokers.</p>
    <h2>6. Data Retention &amp; Security Measures</h2>
    <p>Submitted information is transmitted via HTTPS TLS encryption, stored with strict role-based administrative access controls, and retained only for as long as operationally required to service an inquiry or maintain statutory business records, or until verified deletion is requested by the data subject.</p>
    <h2>7. Your Privacy Rights (GDPR &amp; CCPA/CPRA)</h2>
    <p>Depending on your jurisdiction, you hold rights to access stored personal details, request correction of inaccurate fields, request complete erasure, restrict processing, object to specific telemetry uses, and request data portability. Direct all privacy requests to <a href="mailto:Shantonu.mitra9@gmail.com">Shantonu.mitra9@gmail.com</a>; verified requests are processed promptly within 30 calendar days.</p>
    <h2>8. Children’s Privacy &amp; 9. Policy Revisions</h2>
    <p>Our services, educational guides, and interactive financial calculators are intended exclusively for business professionals and adult users over the age of 16. Any revisions to this Privacy Policy take immediate effect upon publication on this URL with an updated revision date above.</p>
  `;

  const termsBody = `
    <p><strong>Effective Date:</strong> March 15, 2026 &bull; <strong>Last Updated:</strong> December 1, 2026.</p>
    <h2>1. Acceptance of Terms</h2>
    <p>By accessing https://www.logicspheresolutions.online/, reading our technical publications, using our interactive Ad Economics Calculator, or engaging LogicSphere Solutions for consulting or software development services, you agree to comply with these Terms and Conditions and our accompanying <a href="/privacy-policy">Privacy Policy</a>.</p>
    <h2>2. Description of Agency &amp; Custom Software Services</h2>
    <ul>
      <li>Full-funnel digital acquisition systems, Google Ads Search &amp; Performance Max management, and Meta Ads with server-side Conversions API (CAPI) attribution pipelines.</li>
      <li>Technical SEO architecture, Schema.org JSON-LD implementation, Core Web Vitals optimization, and high-converting React/TypeScript web applications.</li>
      <li>Custom enterprise software engineering including Business Management Software, Inventory &amp; Stock Management, POS &amp; Billing Software, Double-Entry Accounting Systems, Custom CRM &amp; ERP Solutions, HR &amp; Payroll Management, and School &amp; Hospital Management Software.</li>
    </ul>
    <h2>3. Client Account Ownership &amp; Intellectual Property Transfer</h2>
    <p>Clients retain 100% administrative and legal ownership of their Google Ads accounts, Meta Business Manager containers, Google Analytics 4 properties, custom domain names, and contracted custom software source code repositories upon settlement of agreed project milestones.</p>
    <h2>4. Advertising Budgets, Billing &amp; Third-Party Platforms</h2>
    <p>Direct media spend is paid by clients directly to Google, Meta, or respective ad platforms using client-owned billing profiles. Agency strategy, management, and software engineering fees are billed transparently under written scope-of-work agreements. Third-party ad platforms remain governed by their own independent advertising and compliance policies.</p>
    <h2>5. Website Educational Content &amp; Publisher Intellectual Property</h2>
    <p>All original articles, technical tables, interactive tools, brand marks, and architectural playbooks published on https://www.logicspheresolutions.online/ are the intellectual property of LogicSphere Solutions and Shantono Mitra. Visitors may read, bookmark, and cite excerpts with attribution for internal business planning, but automated scraping, republishing entire guides without written consent, or commercial redistribution is prohibited.</p>
    <h2>6. Limitation of Liability &amp; Performance Transparency</h2>
    <p>LogicSphere Solutions applies commercially disciplined engineering and campaign optimization standards, yet cannot guarantee fixed advertising returns, search rankings, or third-party platform uptime due to market auction volatility. In no event shall aggregate liability exceed the agency service fees paid during the relevant engagement period.</p>
    <h2>7. Governing Understanding &amp; Contact Information</h2>
    <p>Any service questions or contractual clarifications are addressed first through good-faith direct resolution with Founder &amp; CEO Shantono Mitra at <a href="mailto:Shantonu.mitra9@gmail.com">Shantonu.mitra9@gmail.com</a> or +880 1618-921651.</p>
  `;

  const disclaimerBody = `
    <p><strong>Effective Date:</strong> March 15, 2026 &bull; <strong>Last Updated:</strong> December 1, 2026.</p>
    <h2>1. Marketing &amp; Business Performance Transparency</h2>
    <p>LogicSphere Solutions provides structured performance marketing, conversion engineering, and custom software development services. Because advertising outcomes depend on variables outside any agency’s unilateral control—including product pricing, market demand, auction CPC fluctuations, competitor bids, seasonality, and internal client sales follow-up speed—we never guarantee fixed CPA figures, guaranteed revenue multiples, or top-position search rankings.</p>
    <p>Any scenario benchmarks or unit economics formulas displayed inside our educational articles or <a href="/resources">ROAS &amp; Break-Even Calculator</a> are analytical planning frameworks designed to help businesses evaluate margins, not promises of future financial returns.</p>
    <h2>2. Educational Scope &amp; Non-Advisory Notice</h2>
    <p>All technical playbooks, server-side GTM walkthroughs, ERP/POS architecture checklists, and healthcare or school software guides published on https://www.logicspheresolutions.online/ are intended strictly for general business and software architecture education. Content on this website does not constitute certified legal, tax, medical regulatory, or formal investment advice. Businesses should consult licensed legal or financial advisors before finalizing regulatory compliance or tax accounting structures.</p>
    <h2>3. Advertising Disclosures &amp; Google AdSense Compliance</h2>
    <p>This website participates in Google AdSense (Publisher ID: <code>ca-pub-8384791503974134</code>). Automated programmatic advertisements served by Google or its partners are clearly separated from independent editorial articles authored by Shantono Mitra and LogicSphere Solutions. Presence of any third-party display advertisement does not constitute an agency endorsement of the advertised product or service.</p>
    <p>Visitors wishing to manage ad personalization preferences may review our <a href="/privacy-policy">Privacy Policy</a> for direct links to Google Ads Settings and industry opt-out portals.</p>
    <h2>4. External References &amp; Technical Accuracy</h2>
    <p>While LogicSphere Solutions periodically updates editorial content (latest review: December 1, 2026) to reflect current Google Search, Meta CAPI, Core Web Vitals, and database standards, external software documentation and advertising platform interfaces evolve continuously. Questions or correction requests may be sent directly to <a href="mailto:Shantonu.mitra9@gmail.com">Shantonu.mitra9@gmail.com</a>.</p>
  `;

  const sitemapBody = `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 24px; color: #071A2F; margin: 0 0 12px;">Complete Index of Public Pages, Services &amp; Guides</h2>
      <p>Use this directory to navigate all primary agency pages, dedicated service portals, interactive unit economics calculators, legal compliance disclosures, and our complete library of ${COMPREHENSIVE_BLOG_ARTICLES.length} technical guides on performance marketing, SEO engineering, and custom enterprise software.</p>
      <ul style="padding-left: 20px; line-height: 1.9;">
        <li><a href="/">Home — LogicSphere Solutions</a> (Overview of paid media, conversion web engineering, and custom business software)</li>
        <li><a href="/services">Services Overview</a> (Full catalog across advertising, SEO, React engineering, and ERP/POS systems)</li>
        ${servicesList
          .map(
            (s) =>
              `<li><a href="/services/${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.tagline)}</li>`
          )
          .join('\n')}
        <li><a href="/case-studies">Solution Blueprints &amp; Technical Architectures</a> (Real Estate, Healthcare, Multi-Branch ERP/POS, and Meta CAPI frameworks)</li>
        <li><a href="/industries">Industries We Serve</a> (Real Estate, Healthcare, B2B Consultancies, E-Commerce, Retail Chains, and Education)</li>
        <li><a href="/process">5-Stage Growth Methodology (Think to Grow)</a> (End-to-end discovery, telemetry setup, launch, optimization, and MER scaling)</li>
        <li><a href="/about">About &amp; Executive Leadership (Shantono Mitra)</a> (Company principles, editorial verification policy, and direct accountability)</li>
        <li><a href="/resources">Marketing Economics Toolkit &amp; Interactive ROAS Calculator</a> (Break-even CPA modeling, reading tracks, and glossary)</li>
        <li><a href="/blog">Editorial Blog Hub (${COMPREHENSIVE_BLOG_ARTICLES.length} Original Guides)</a></li>
        ${COMPREHENSIVE_BLOG_ARTICLES.map(
          (a) =>
            `<li><a href="/blog/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a> (${escapeHtml(a.category)}, ${escapeHtml(a.readingTime)})</li>`
        ).join('\n')}
        <li><a href="/contact">Contact &amp; Free Strategy Consultation</a> (Direct email and WhatsApp consultation with Founder Shantono Mitra)</li>
        <li><a href="/privacy-policy">Privacy Policy &amp; Google AdSense Disclosures</a></li>
        <li><a href="/terms-of-service">Terms and Conditions</a></li>
        <li><a href="/disclaimer">Website &amp; Performance Disclaimer</a></li>
        <li><a href="/sitemap.xml">Machine-Readable XML Sitemap</a></li>
      </ul>
    </section>
  `;

  const coreRoutes: PrerenderRouteEntry[] = [
    {
      route: '/services',
      title: 'Digital Marketing & Web Development Services | LogicSphere Solutions',
      description:
        'Explore comprehensive growth services: Google Ads management, Meta Ads campaigns, custom full-stack web engineering, custom ERP/POS software, SEO optimization, and lead generation.',
      mainHtml: wrapArticlePage(
        'Digital Marketing, Web Engineering & Custom Software Services',
        'Synchronized client acquisition systems, sub-second conversion websites, technical SEO, and enterprise ERP, POS, Inventory, HR, School, and Hospital software.',
        servicesOverviewBody
      ),
    },
    {
      route: '/about',
      title: 'About Us & Executive Leadership | Shantono Mitra — LogicSphere Solutions',
      description:
        'Discover the story behind LogicSphere Solutions, founded by Shantono Mitra. Learn about our ROI-first execution protocol, editorial standards, and client acquisition philosophy.',
      mainHtml: wrapArticlePage(
        'About LogicSphere Solutions & Executive Leadership',
        'Founded by Shantono Mitra, LogicSphere Solutions bridges disciplined performance media buying with clean full-stack software and conversion engineering.',
        aboutBody
      ),
    },
    {
      route: '/case-studies',
      title: 'Growth Blueprints & Implementation Architectures | LogicSphere Solutions',
      description:
        'Examine structured client acquisition blueprints, tracking architectures, conversion funnels, and custom ERP/POS software engineering frameworks.',
      mainHtml: wrapArticlePage(
        'Client Acquisition & Software Implementation Blueprints',
        'Detailed technical architectures covering Real Estate qualification funnels, Healthcare local SEO, custom multi-branch ERP/POS software, and server-side Meta CAPI attribution.',
        blueprintsBody
      ),
    },
    {
      route: '/industries',
      title: 'Tailored Industry Growth Solutions | LogicSphere Solutions',
      description:
        'Specialized performance marketing and technology implementations for Healthcare, Real Estate, E-Commerce, Retail POS, Education, and B2B Services.',
      mainHtml: wrapArticlePage(
        'Industry-Specific Digital Growth & Software Solutions',
        'Vertical-tailored acquisition funnels and operational software built for Healthcare Clinics, Real Estate Developers, Retail & POS Chains, Schools, and B2B Enterprises.',
        industriesBody
      ),
    },
    {
      route: '/process',
      title: 'Our 5-Stage Growth Methodology (Think to Grow) | LogicSphere Solutions',
      description:
        'Learn how our systematic 5-stage framework—Think, Strategize, Execute, Optimize, and Grow—transforms ad spend into compounding enterprise revenue.',
      mainHtml: wrapArticlePage(
        'Our 5-Stage Growth Methodology: Think to Grow',
        'A disciplined five-stage execution protocol covering forensic audits, server-side telemetry, precision launch, algorithmic optimization, and sustainable capital scaling.',
        processBody
      ),
    },
    {
      route: '/contact',
      title: 'Contact LogicSphere Solutions | Request a Free Strategic Audit',
      description:
        'Connect with our digital marketing and engineering strategists. Schedule a 1-on-1 discovery call or request a comprehensive ad account audit.',
      mainHtml: wrapArticlePage(
        'Contact LogicSphere Solutions & Request a Strategy Audit',
        'Connect directly with Founder & CEO Shantono Mitra via email (Shantonu.mitra9@gmail.com) or WhatsApp (+880 1618-921651) for paid ads, web engineering, or ERP/POS projects.',
        contactBody
      ),
    },
    {
      route: '/blog',
      title: 'Growth Insights, Media Buying & Strategy Blog | LogicSphere Solutions',
      description:
        'Explore actionable guides on Google Ads, Meta Ads CAPI attribution, conversion web engineering, technical SEO, and custom ERP/POS architecture from Shantono Mitra.',
      mainHtml: wrapArticlePage(
        'LogicSphere Growth Insights & Editorial Library',
        'In-depth technical guides and strategic playbooks on paid advertising, server-side attribution, website CRO, and custom enterprise software.',
        blogHubBody
      ),
    },
    {
      route: '/resources',
      title: 'Marketing Economics Toolkit, Calculator & Playbooks | LogicSphere Solutions',
      description:
        'Model Break-Even CPA and ROAS with our interactive ad economics calculator, explore structured implementation tracks, and reference core marketing engineering definitions.',
      mainHtml: wrapArticlePage(
        'Marketing Economics Toolkit & Technical Resource Center',
        'Interactive Break-Even ROAS calculator, curated multi-guide tracks across paid media and enterprise software, and performance engineering glossary.',
        resourcesBody
      ),
    },
    {
      route: '/services/web-development',
      title: 'Website Development Company | LogicSphere Solutions',
      description:
        'LogicSphere Solutions is a trusted website development company offering custom, small business, and e-commerce web services for USA, UK, Canada & worldwide.',
      image: `${SITE_ORIGIN}/images/services/custom-website-development-agency.webp`,
      mainHtml: buildWebDevelopmentMainHtml(),
      jsonLdScript: buildWebDevelopmentJsonLd(),
    },
    ...servicesList
      .filter((svc) => svc.slug !== 'web-development')
      .map((svc) => ({
        route: `/services/${svc.slug}`,
        title: `${svc.title} | LogicSphere Solutions`,
        description: svc.description,
        mainHtml: buildServiceDetailMainHtml(svc),
      })),
    {
      route: '/privacy-policy',
      title: 'Privacy Policy & Google AdSense Disclosures | LogicSphere Solutions',
      description:
        'Detailed privacy disclosures covering Google AdSense advertising cookies, Google Analytics 4, contact form data handling, and GDPR/CCPA user rights.',
      mainHtml: wrapArticlePage(
        'Privacy Policy & Cookie Disclosures',
        'Full disclosures governing visitor inquiry data, Google Analytics 4 telemetry, Google AdSense advertising cookies (ca-pub-8384791503974134), and GDPR/CCPA rights.',
        privacyBody
      ),
    },
    {
      route: '/terms-of-service',
      title: 'Terms and Conditions | LogicSphere Solutions',
      description:
        'Terms of service governing client engagements, digital marketing deliverables, intellectual property, billing schedules, and account ownership.',
      mainHtml: wrapArticlePage(
        'Terms and Conditions',
        'Governing standards for website usage, digital marketing retainers, custom software deliverables, and 100% client account ownership.',
        termsBody
      ),
    },
    {
      route: '/terms',
      canonicalRoute: '/terms-of-service',
      title: 'Terms and Conditions | LogicSphere Solutions',
      description:
        'Terms of service governing client engagements, digital marketing deliverables, intellectual property, and account ownership.',
      mainHtml: wrapArticlePage(
        'Terms and Conditions',
        'Governing standards for website usage, digital marketing retainers, custom software deliverables, and 100% client account ownership.',
        termsBody
      ),
    },
    {
      route: '/disclaimer',
      title: 'Website & Marketing Performance Disclaimer | LogicSphere Solutions',
      description:
        'Transparency and regulatory disclosures regarding advertising performance, business projections, educational content, and Google AdSense compliance.',
      mainHtml: wrapArticlePage(
        'Website & Performance Disclaimer',
        'Transparency disclosures explaining educational content scope, variable advertising outcomes, and Google AdSense unit separation.',
        disclaimerBody
      ),
    },
    {
      route: '/sitemap',
      title: 'Visual HTML Sitemap & SEO Index | LogicSphere Solutions',
      description:
        'Explore the complete sitemap directory for LogicSphere Solutions. Direct access to all services, blueprints, industries, blog articles, sitemap.xml, and legal pages.',
      mainHtml: wrapArticlePage(
        'Complete Website Directory & HTML Sitemap',
        'Direct crawlable directory linking all agency pages, 8 dedicated service portals, 13 editorial guides, and legal compliance disclosures.',
        sitemapBody
      ),
    },
  ];

  const blogRoutes: PrerenderRouteEntry[] = COMPREHENSIVE_BLOG_ARTICLES.flatMap((article) => {
    const mainHtml = buildBlogDetailMainHtml(article);
    const fullImageUrl = article.coverImage.startsWith('http')
      ? article.coverImage
      : `${SITE_ORIGIN}${article.coverImage}`;

    const entryBase = {
      title: `${article.title} | LogicSphere Solutions Resources`,
      description: article.metaDescription || article.excerpt,
      image: fullImageUrl,
      mainHtml,
    };

    return [
      { route: `/blog/${article.slug}`, ...entryBase },
      { route: `/resources/${article.slug}`, canonicalRoute: `/blog/${article.slug}`, ...entryBase },
    ];
  });

  return [...coreRoutes, ...blogRoutes];
}

async function fetchPublishedFirestoreArticles(): Promise<BlogArticle[]> {
  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents:runQuery?key=${firebaseConfig.apiKey}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'blogs' }],
          limit: 100,
        },
      }),
      signal: AbortSignal.timeout(4500),
    });

    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      document?: {
        name: string;
        fields?: Record<string, any>;
      };
    }>;

    const builtInSlugs = new Set(COMPREHENSIVE_BLOG_ARTICLES.map((a) => a.slug));
    const seenCustomSlugs = new Set<string>();
    const result: BlogArticle[] = [];

    for (const row of rows) {
      if (!row.document?.fields) continue;
      const docId = row.document.name.split('/').pop() || '';
      const f = row.document.fields;

      const slug = f.slug?.stringValue?.trim() || '';
      const title = f.title?.stringValue?.trim() || '';
      const content = f.content?.stringValue?.trim() || '';
      const published = f.published?.booleanValue !== false;

      if (!slug || !title || !published || builtInSlugs.has(slug) || seenCustomSlugs.has(slug)) {
        continue;
      }

      // Skip legacy thin auto-seeded placeholders (< 400 words) to protect AdSense/Search quality
      const wordCount = content.split(/\s+/).filter(Boolean).length;
      if (wordCount < 400) {
        continue;
      }

      seenCustomSlugs.add(slug);

      const authorFields = f.author?.mapValue?.fields || {};
      const tagsValues = f.tags?.arrayValue?.values || [];
      const takeawayValues = f.keyTakeaways?.arrayValue?.values || [];
      const rawCover = f.coverImage?.stringValue?.trim() || '/images/blog/paid-search.jpg';
      const safeCover =
        rawCover.startsWith('data:') || rawCover.includes('images.unsplash.com')
          ? '/images/blog/paid-search.jpg'
          : rawCover;

      result.push({
        id: docId,
        slug,
        title,
        excerpt: f.excerpt?.stringValue || `${content.slice(0, 160).trim()}...`,
        metaDescription: f.metaDescription?.stringValue || f.excerpt?.stringValue || title,
        content,
        coverImage: safeCover,
        category: f.category?.stringValue || 'Digital Marketing',
        tags: tagsValues.map((v: any) => v.stringValue).filter(Boolean),
        readingTime: f.readingTime?.stringValue || `${Math.max(4, Math.ceil(wordCount / 220))} min read`,
        published: true,
        createdAt: f.createdAt?.stringValue || new Date().toISOString(),
        updatedAt: f.updatedAt?.stringValue || f.createdAt?.stringValue || new Date().toISOString(),
        author: {
          name: authorFields.name?.stringValue || 'Shantono Mitra',
          title: authorFields.title?.stringValue || 'Founder & CEO, LogicSphere Solutions',
        },
        keyTakeaways: takeawayValues.map((v: any) => v.stringValue).filter(Boolean),
        tableOfContents: [],
      });
    }

    return result;
  } catch (err) {
    console.warn('[prerender] Could not fetch live Firestore blogs (falling back to built-in articles):', err);
    return [];
  }
}

function buildBlogRoutesForArticles(
  articles: BlogArticle[],
  allArticles: BlogArticle[]
): PrerenderRouteEntry[] {
  return articles.flatMap((article) => {
    const mainHtml = buildBlogDetailMainHtml(article, allArticles);
    const safeCover =
      article.coverImage && !article.coverImage.startsWith('data:')
        ? article.coverImage
        : '/images/blog/paid-search.jpg';
    const fullImageUrl = safeCover.startsWith('http') ? safeCover : `${SITE_ORIGIN}${safeCover}`;

    const entryBase = {
      title: `${article.title} | LogicSphere Solutions Resources`,
      description: article.metaDescription || article.excerpt,
      image: fullImageUrl,
      mainHtml,
    };

    return [
      { route: `/blog/${article.slug}`, ...entryBase },
      { route: `/resources/${article.slug}`, canonicalRoute: `/blog/${article.slug}`, ...entryBase },
    ];
  });
}

function syncCustomBlogsToDistSitemap(distDir: string, customArticles: BlogArticle[]) {
  if (!customArticles.length) return;
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return;

  let xml = fs.readFileSync(sitemapPath, 'utf-8');
  const additions: string[] = [];

  for (const art of customArticles) {
    const loc = `${SITE_ORIGIN}/blog/${art.slug}`;
    if (!xml.includes(`<loc>${loc}</loc>`)) {
      const lastmod = (art.updatedAt || art.createdAt || new Date().toISOString()).slice(0, 10);
      additions.push(`  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${escapeHtml(lastmod)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
    }
  }

  if (additions.length > 0) {
    xml = xml.replace('</urlset>', `${additions.join('\n')}\n</urlset>`);
    fs.writeFileSync(sitemapPath, xml, 'utf-8');
  }
}

export async function prerenderPublicRoutes(distDir: string): Promise<number> {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    return 0;
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const baseRoutes = getStaticRoutes();
  const customArticles = await fetchPublishedFirestoreArticles();
  const allArticles = [...COMPREHENSIVE_BLOG_ARTICLES, ...customArticles];
  const customBlogRoutes = buildBlogRoutesForArticles(customArticles, allArticles);

  // Deduplicate by route so built-in articles take precedence if identical
  const routeMap = new Map<string, PrerenderRouteEntry>();
  for (const entry of [...baseRoutes, ...customBlogRoutes]) {
    if (!routeMap.has(entry.route)) {
      routeMap.set(entry.route, entry);
    }
  }

  let generatedCount = 0;

  for (const entry of routeMap.values()) {
    const cleanRoute = entry.route.replace(/^\/+/, '');
    const canonicalClean = (entry.canonicalRoute || entry.route).replace(/^\/+/, '');
    const canonicalUrl = `${SITE_ORIGIN}/${canonicalClean}`;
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

    if (entry.image) {
      const safeImg = escapeHtml(entry.image);
      if (/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:image" content="${safeImg}" />`
        );
      } else {
        html = html.replace(/<\/head>/i, `  <meta property="og:image" content="${safeImg}" />\n  </head>`);
      }

      if (/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:image" content="${safeImg}" />`
        );
      } else {
        html = html.replace(/<\/head>/i, `  <meta name="twitter:image" content="${safeImg}" />\n  </head>`);
      }
    }

    if (entry.jsonLdScript) {
      html = html.replace(
        /<script\s+type="application\/ld\+json"\s+id="logicsphere-jsonld">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json" id="logicsphere-jsonld">\n${entry.jsonLdScript}\n    </script>`
      );
    }

    html = html.replace(/<main[\s\S]*?<\/main>/i, entry.mainHtml);

    const outFilePath = path.join(distDir, `${cleanRoute}.html`);
    fs.mkdirSync(path.dirname(outFilePath), { recursive: true });
    fs.writeFileSync(outFilePath, html, 'utf-8');
    generatedCount++;
  }

  syncCustomBlogsToDistSitemap(distDir, customArticles);

  return generatedCount;
}
