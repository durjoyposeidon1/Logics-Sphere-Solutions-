import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * JsonLdSchema Component
 *
 * Implements Schema.org JSON-LD structured data markup to enhance search engine
 * visibility for LogicSphere Solutions' business services, leadership, contact info,
 * and service catalogs.
 */
export const JsonLdSchema: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.logicspheresolutions.online';
    const currentUrl = `${origin}${location.pathname}`;

    // Base Organization & Local/Professional Service Schema
    const baseOrganization = {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${origin}/#organization`,
      name: 'LogicSphere Solutions',
      alternateName: 'LogicSphere',
      url: origin,
      logo: `${origin}/logo.svg`,
      image: `${origin}/logo.svg`,
      description:
        'Data-driven digital marketing and technology solutions designed to help businesses attract high-intent buyers, generate qualified leads, and scale with confidence.',
      founder: {
        '@type': 'Person',
        name: 'Shantono Mitra',
        jobTitle: 'Founder & CEO',
        email: 'Shantonu.mitra9@gmail.com',
        url: `${origin}/about`,
      },
      telephone: '+8801618921651',
      email: 'Shantonu.mitra9@gmail.com',
      priceRange: '$$',
      currenciesAccepted: 'USD, EUR, BDT',
      paymentAccepted: 'Wire Transfer, Credit Card, Bank Transfer',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+8801618921651',
          contactType: 'sales',
          email: 'Shantonu.mitra9@gmail.com',
          availableLanguage: ['English'],
          contactOption: 'TollFree',
          areaServed: 'Worldwide',
        },
        {
          '@type': 'ContactPoint',
          telephone: '+8801618921651',
          contactType: 'customer support',
          email: 'Shantonu.mitra9@gmail.com',
          availableLanguage: ['English'],
          areaServed: 'Worldwide',
        },
      ],
      sameAs: [
        'https://wa.me/8801618921651',
      ],
      knowsAbout: [
        'Digital Marketing',
        'Lead Generation',
        'Google Ads Search & Performance Max',
        'Meta Ads (Facebook & Instagram)',
        'Conversion Rate Optimization',
        'Full-Stack Web Development',
        'Custom Software Development & ERP/POS Systems',
        'CRM Integration',
      ],
    };

    // Services Catalog
    const servicesCatalog = {
      '@type': 'OfferCatalog',
      name: 'Growth & Digital Marketing Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#lead-generation`,
            name: 'High-Converting Lead Generation',
            serviceType: 'Lead Generation & Sales Funnels',
            description:
              'Turn digital traffic into meaningful business opportunities through strategic campaigns, custom qualification funnels, and automated CRM routing.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free 30-Minute Growth Strategy Audit & Consultation',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#google-ads`,
            name: 'Google Ads & Search Acquisition',
            serviceType: 'Search Engine Advertising (PPC)',
            description:
              'Reach high-intent customers actively searching for your services with tailored Google Search, Performance Max campaigns, and negative keyword optimization.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free Account Audit & Strategic Keyword Plan',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#meta-ads`,
            name: 'Meta Ads (Facebook & Instagram)',
            serviceType: 'Paid Social Advertising',
            description:
              'Targeted social advertising utilizing custom lookalike audiences, high-impact creative formats, and full-funnel retargeting to maximize return on ad spend.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Complimentary Campaign Audit & Creative Breakdown',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#web-development`,
            name: 'Conversion Web Engineering',
            serviceType: 'Web Development & Optimization',
            description:
              'Fast, mobile-responsive custom websites engineered to build trust and convert visitors into inquiries with sub-second speeds and direct CRM integrations.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free Website Performance & Conversion Audit',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#social-media`,
            name: 'Social Media Marketing & Brand Presence',
            serviceType: 'Social Media Strategy & Content',
            description:
              'Build market authority and genuine client trust with strategic content calendars, brand-aligned visual assets, and high-engagement copywriting.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free Social Content & Competitor Brand Review',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#seo`,
            name: 'Search Engine Optimization (SEO)',
            serviceType: 'Technical SEO & Structured Data',
            description:
              'Earn sustainable search rankings with technical site audits, Schema.org JSON-LD structured data, Core Web Vitals speed optimization, and local citation tuning.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free Technical SEO & Website Review Consultation',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/software-development`,
            name: 'Custom Software Development & ERP/POS Systems',
            serviceType: 'Enterprise Software Engineering',
            description:
              'Bespoke Business Management, Inventory & Stock Management, POS & Billing, Accounting Systems, Custom CRM & ERP, HR & Employee Management, and School/Hospital Management Software.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free Software Architecture & Requirements Discovery Call',
            },
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services#digital-marketing`,
            name: 'Full-Funnel Digital Marketing',
            serviceType: 'Digital Marketing Strategy & Media Buying',
            description:
              'Synchronized customer acquisition systems combining paid search, performance social ads, conversion landing pages, and lead qualification funnels.',
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              description: 'Free 30-Minute Growth Strategy Session',
            },
          },
        },
      ],
    };

    // WebSite entity
    const websiteEntity = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'LogicSphere Solutions',
      url: origin,
      description: 'Where Strategy Meets Digital Growth',
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en-US',
    };

    // Route-specific additions
    const graph: any[] = [baseOrganization, websiteEntity];

    if (location.pathname === '/' || location.pathname === '/services') {
      graph.push(servicesCatalog);
    }

    if (location.pathname === '/contact') {
      const contactPageEntity = {
        '@type': 'ContactPage',
        '@id': currentUrl,
        url: currentUrl,
        name: 'Contact & Free Strategy Consultation | LogicSphere Solutions',
        description:
          'Connect directly with Shantono Mitra and the LogicSphere Solutions leadership team. Inquire about lead generation funnels, ad audits, and custom web development.',
        mainEntity: { '@id': `${origin}/#organization` },
      };

      const faqEntity = {
        '@type': 'FAQPage',
        '@id': `${currentUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How quickly can our ad campaigns and lead funnels go live?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Typically, campaigns go live within 5 to 7 business days. This gives us adequate time to conduct a thorough competitor intelligence audit, write conversion-engineered ad copy, build dedicated landing pages, and set up server-side conversion tracking telemetry.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need a large or fixed budget to get started?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not at all. Every growth strategy is customized around your specific goals and capacity. We engineer lean, high-ROI acquisition systems designed to turn initial test campaigns into profitable scaling with zero wasted spend.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I own my ad accounts and landing pages, or does the agency?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You retain 100% full ownership of all ad accounts, custom domains, tracking pixels, and creative assets. We never hold your client data or ad accounts hostage.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do you filter tire-kickers and ensure leads are qualified?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We don’t use generic single-click lead forms. We build multi-step qualification surveys that filter leads by budget, readiness to purchase, location, and decision timeline before routing them directly to your CRM, WhatsApp, or calendar.',
            },
          },
          {
            '@type': 'Question',
            name: 'What reporting and transparency do you provide?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You receive weekly video/performance summaries, 24/7 access to your live Looker Studio reporting dashboard, and direct weekly KPI breakdowns via email and WhatsApp.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can we schedule a 1-on-1 strategy call with Shantono Mitra before deciding?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, absolutely. Every prospective engagement begins with a free 30-minute founder growth consultation with Shantono Mitra to review your current bottlenecks and verify if our system is the right fit.',
            },
          },
        ],
      };

      graph.push(contactPageEntity, faqEntity);
    }

    if (location.pathname === '/about') {
      const aboutPageEntity = {
        '@type': 'AboutPage',
        '@id': currentUrl,
        url: currentUrl,
        name: 'About & Executive Leadership | LogicSphere Solutions',
        description:
          'Learn about LogicSphere Solutions, founded by Shantono Mitra, focused on data-driven revenue growth, transparent performance marketing, and conversion engineering.',
        mainEntity: {
          '@type': 'Person',
          '@id': `${origin}/about#founder`,
          name: 'Shantono Mitra',
          jobTitle: 'Founder & CEO',
          worksFor: { '@id': `${origin}/#organization` },
          email: 'Shantonu.mitra9@gmail.com',
          telephone: '+8801618921651',
          description:
            'Founder and growth engineer behind LogicSphere Solutions, specializing in Google Ads, high-converting lead generation funnels, and enterprise web solutions.',
        },
      };

      graph.push(aboutPageEntity);
    }

    if (location.pathname === '/process') {
      const processHowTo = {
        '@type': 'HowTo',
        '@id': `${currentUrl}#methodology`,
        name: 'The 5-Stage Growth Methodology (Think to Grow)',
        description:
          'Systematic 5-stage framework—Think, Strategize, Execute, Optimize, and Grow—engineered to transform digital ad spend into predictable revenue.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Think & Research',
            text: 'Deep competitor research, audience persona segmentation, and conversion barrier diagnosis.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Strategize & Architect',
            text: 'Formulating high-converting offer hooks, multi-step qualification funnels, and media budgets.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Execute & Launch',
            text: 'Live deployment of campaigns on Google and Meta alongside landing pages and tracking telemetry.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Optimize & Refine',
            text: 'Daily bid adjustments, negative keyword scrubbing, creative testing, and qualification improvements.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Scale & Grow',
            text: 'Budget expansion, lookalike modeling, channel diversification, and long-term client retention.',
          },
        ],
      };

      graph.push(processHowTo);
    }

    // Assemble final JSON-LD document
    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    // Locate or create the JSON-LD script tag in the document head
    let scriptTag = document.getElementById('logicsphere-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'logicsphere-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    scriptTag.textContent = JSON.stringify(jsonLdData, null, 2);
  }, [location.pathname]);

  return null;
};
