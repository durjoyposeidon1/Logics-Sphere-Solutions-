import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { WEB_DEVELOPMENT_FAQS } from '../data/webDevelopmentFaqs';

/**
 * JsonLdSchema Component
 *
 * Implements Schema.org JSON-LD structured data markup using accurate business details:
 * Organization / ProfessionalService, WebSite, Service Catalog (linking to canonical service pages),
 * and route-specific FAQPage / AboutPage / ContactPage / HowTo schemas.
 */
export const JsonLdSchema: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const origin = 'https://www.logicspheresolutions.online';
    const normalizedPath =
      location.pathname.endsWith('/') && location.pathname.length > 1
        ? location.pathname.slice(0, -1)
        : location.pathname;
    const currentUrl = `${origin}${normalizedPath}`;

    const baseOrganization = {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${origin}/#organization`,
      name: 'LogicSphere Solutions',
      alternateName: 'LogicSphere',
      slogan: 'Where Logic Meets Digital Growth.',
      url: origin,
      logo: `${origin}/logo.svg`,
      image: `${origin}/images/blog/paid-search.jpg`,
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
          areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+8801618921651',
          contactType: 'customer support',
          email: 'Shantonu.mitra9@gmail.com',
          availableLanguage: ['English'],
          areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
        },
      ],
      sameAs: ['https://wa.me/8801618921651'],
      knowsAbout: [
        'Digital Marketing',
        'Google Ads Management',
        'Meta Ads Management',
        'Search Engine Optimization (SEO)',
        'Lead Generation Services',
        'Social Media Marketing',
        'Website Development',
        'Custom Software Development',
      ],
    };

    const servicesCatalog = {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing, Web Development & Software Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/digital-marketing`,
            url: `${origin}/services/digital-marketing`,
            name: 'Digital Marketing',
            serviceType: 'Full-Funnel Digital Marketing',
            description:
              'Synchronized customer acquisition campaigns combining paid search, paid social, conversion landing pages, and qualified lead funnels.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/google-ads`,
            url: `${origin}/services/google-ads`,
            name: 'Google Ads Management',
            serviceType: 'Search Engine Advertising (PPC)',
            description:
              'Targeted Google Search and Performance Max campaigns with negative keyword sculpting and server-side conversion tracking.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/meta-ads`,
            url: `${origin}/services/meta-ads`,
            name: 'Meta Ads Management',
            serviceType: 'Paid Social Advertising',
            description:
              'Facebook and Instagram ad campaigns built with audience segmentation, creative testing, and Meta Conversions API tracking.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/seo`,
            url: `${origin}/services/seo`,
            name: 'SEO Services',
            serviceType: 'Technical & On-Page Search Engine Optimization',
            description:
              'Technical site audits, structured data, Core Web Vitals performance improvements, and on-page search architecture.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/lead-generation`,
            url: `${origin}/services/lead-generation`,
            name: 'Lead Generation',
            serviceType: 'Lead Generation & Qualification Funnels',
            description:
              'Multi-step qualification funnels and landing pages that capture buyer intent and route qualified inquiries to your sales team.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/social-media`,
            url: `${origin}/services/social-media`,
            name: 'Social Media Marketing',
            serviceType: 'Social Media Strategy & Content',
            description:
              'Consistent brand communication, strategic content calendars, and audience engagement built to support long-term trust.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/web-development`,
            url: `${origin}/services/web-development`,
            name: 'Website Development',
            serviceType: 'Business Website Design & Web Engineering',
            description:
              'Fast, mobile-responsive business websites and conversion landing pages built with modern frontend engineering and Core Web Vitals optimization.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${origin}/services/software-development`,
            url: `${origin}/services/software-development`,
            name: 'Custom Software Development',
            serviceType: 'Enterprise ERP, POS & Business Software Engineering',
            description:
              'Custom Business Management, Inventory & Stock, POS & Billing, Accounting, CRM/ERP, HR, and School/Hospital Management software.',
            provider: { '@id': `${origin}/#organization` },
            areaServed: ['United States', 'United Kingdom', 'Canada', 'Bangladesh', 'Worldwide'],
          },
        },
      ],
    };

    const websiteEntity = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'LogicSphere Solutions',
      url: origin,
      description: 'Where Logic Meets Digital Growth.',
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en-US',
    };

    const homeFaqEntity = {
      '@type': 'FAQPage',
      '@id': `${origin}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What services does LogicSphere Solutions provide?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'LogicSphere Solutions provides full-funnel digital marketing, Google Ads management, Meta Ads management, technical SEO services, lead generation systems, social media marketing, business website development, and custom ERP/POS software development.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you work with businesses in the USA, UK, Canada, and worldwide?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We partner with service companies, clinics, real estate developers, e-commerce stores, and B2B firms across the United States, United Kingdom, Canada, Bangladesh, and all over the world.',
          },
        },
        {
          '@type': 'Question',
          name: 'How quickly can Google Ads, Meta Ads, or a business website launch?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most paid acquisition campaigns and dedicated conversion landing pages launch within 5 to 7 business days after discovery and tracking setup. Full multi-page business websites and custom software projects follow milestone schedules scoped during consultation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I retain ownership of my ad accounts, website, and analytics data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, 100%. Clients always keep administrative ownership of their Google Ads, Meta Business Manager, GA4 properties, domain registrations, and contracted website or software assets.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you improve lead quality and filter out unqualified inquiries?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Instead of sending paid clicks to generic forms, we combine negative keyword sculpting, intent-aligned landing pages, and multi-step qualification questions (service scope, location, budget readiness, and timeline) routed directly to WhatsApp or your CRM.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I request a free consultation or website audit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Click "Get a Free Consultation" anywhere on the site, email Shantonu.mitra9@gmail.com, or message +880 1618-921651 on WhatsApp to book a direct 1-on-1 review with Founder & CEO Shantono Mitra.',
          },
        },
      ],
    };

    const graph: unknown[] = [baseOrganization, websiteEntity];

    if (normalizedPath === '/') {
      graph.push(servicesCatalog, homeFaqEntity);
    } else if (normalizedPath === '/services') {
      graph.push(servicesCatalog);
    } else if (normalizedPath === '/services/web-development') {
      const webDevServiceEntity = {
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
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Business Website Development' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Custom Website Development' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Responsive Website Design' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'E-commerce Website Development' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Landing Page Development' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Website Speed Optimization' },
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Website Maintenance and Support' },
            },
          ],
        },
      };

      const webDevBreadcrumb = {
        '@type': 'BreadcrumbList',
        '@id': `${origin}/services/web-development#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${origin}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Website Development',
            item: `${origin}/services/web-development`,
          },
        ],
      };

      const webDevFaqEntity = {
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
      };

      graph.push(webDevServiceEntity, webDevBreadcrumb, webDevFaqEntity);
    }

    if (location.pathname === '/contact') {
      const contactPageEntity = {
        '@type': 'ContactPage',
        '@id': currentUrl,
        url: currentUrl,
        name: 'Contact & Free Strategy Consultation | LogicSphere Solutions',
        description:
          'Connect directly with Shantono Mitra and the LogicSphere Solutions team. Inquire about digital marketing, Google Ads, Meta Ads, SEO, and web development.',
        mainEntity: { '@id': `${origin}/#organization` },
      };

      const contactFaqEntity = {
        '@type': 'FAQPage',
        '@id': `${currentUrl}#faq`,
        mainEntity: homeFaqEntity.mainEntity,
      };

      graph.push(contactPageEntity, contactFaqEntity);
    }

    if (location.pathname === '/about') {
      const aboutPageEntity = {
        '@type': 'AboutPage',
        '@id': currentUrl,
        url: currentUrl,
        name: 'About & Executive Leadership | LogicSphere Solutions',
        description:
          'Learn about LogicSphere Solutions, founded by Shantono Mitra, focused on transparent performance marketing and conversion web engineering.',
        mainEntity: {
          '@type': 'Person',
          '@id': `${origin}/about#founder`,
          name: 'Shantono Mitra',
          jobTitle: 'Founder & CEO',
          worksFor: { '@id': `${origin}/#organization` },
          email: 'Shantonu.mitra9@gmail.com',
          telephone: '+8801618921651',
          description:
            'Founder and growth engineer behind LogicSphere Solutions, specializing in Google Ads, Meta Ads, lead generation funnels, and custom web solutions.',
        },
      };

      graph.push(aboutPageEntity);
    }

    if (location.pathname === '/process') {
      const processHowTo = {
        '@type': 'HowTo',
        '@id': `${currentUrl}#methodology`,
        name: 'The 5-Stage Working Process (Discover to Grow)',
        description:
          'Systematic 5-stage framework—Discover, Strategy, Launch, Optimize, and Grow—designed to build measurable digital acquisition pipelines.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Discover',
            text: 'Understand your business model, buyer personas, competitors, and current conversion bottlenecks.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Strategy',
            text: 'Define target channels, offer messaging, landing page flow, and tracking architecture.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Launch',
            text: 'Deploy fast web assets, conversion events, and structured Google Ads and Meta Ads campaigns.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Optimize',
            text: 'Refine keywords, creatives, and landing experience based on verified conversion data.',
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Grow',
            text: 'Scale winning acquisition channels sustainably while maintaining clear cost-per-lead discipline.',
          },
        ],
      };

      graph.push(processHowTo);
    }

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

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
