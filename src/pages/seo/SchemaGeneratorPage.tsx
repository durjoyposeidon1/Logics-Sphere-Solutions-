import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Code2,
  Copy,
  Check,
  Download,
  Sparkles,
  Info,
  CheckCircle2,
  AlertCircle,
  Building,
  Store,
  FileText,
  ShoppingBag,
  ListOrdered,
  HelpCircle
} from 'lucide-react';

export type SchemaType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Article'
  | 'BlogPosting'
  | 'BreadcrumbList'
  | 'Product'
  | 'FAQPage';

export const SchemaGeneratorPage: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme !== 'light';

  const [schemaType, setSchemaType] = useState<SchemaType>('Organization');
  const [copied, setCopied] = useState(false);

  // Form Fields State
  // Organization / LocalBusiness
  const [orgName, setOrgName] = useState('LogicSphere Solutions');
  const [orgUrl, setOrgUrl] = useState('https://www.logicspheresolutions.online');
  const [orgLogo, setOrgLogo] = useState('https://www.logicspheresolutions.online/logo.png');
  const [orgDescription, setOrgDescription] = useState('Data-driven performance media buying, custom web development, and client acquisition systems.');
  const [telephone, setTelephone] = useState('+8801618921651');
  const [email, setEmail] = useState('contact@logicspheresolutions.online');
  const [streetAddress, setStreetAddress] = useState('Suite 400, Digital Tech Hub');
  const [addressLocality, setAddressLocality] = useState('Dhaka');
  const [addressCountry, setAddressCountry] = useState('BD');
  const [priceRange, setPriceRange] = useState('$$$');

  // Article / BlogPosting
  const [headline, setHeadline] = useState('Mastering High-Intent Google Search Ads in 2026');
  const [authorName, setAuthorName] = useState('Shantono Mitra');
  const [datePublished, setDatePublished] = useState(new Date().toISOString().split('T')[0]);
  const [articleImage, setArticleImage] = useState('https://www.logicspheresolutions.online/assets/blog-cover.jpg');
  const [articleUrl, setArticleUrl] = useState('https://www.logicspheresolutions.online/blog/google-ads-strategy');

  // Product
  const [productName, setProductName] = useState('Enterprise Growth Retainer');
  const [productDesc, setProductDesc] = useState('Comprehensive multi-channel media buying, CRO engineering, and SEO performance systems.');
  const [productPrice, setProductPrice] = useState('2500');
  const [priceCurrency, setPriceCurrency] = useState('USD');
  const [productBrand, setProductBrand] = useState('LogicSphere Solutions');

  // FAQ
  const [faqQ1, setFaqQ1] = useState('What does the free SEO audit evaluate?');
  const [faqA1, setFaqA1] = useState('The audit checks 25+ technical and on-page ranking factors including title tags, meta descriptions, schema markup, and Core Web Vitals.');
  const [faqQ2, setFaqQ2] = useState('Does adding Schema JSON-LD guarantee Google rich snippets?');
  const [faqA2, setFaqA2] = useState('Schema markup qualifies your page for rich results, but final display is subject to Google search quality algorithms.');

  // Breadcrumbs
  const [crumb1Name, setCrumb1Name] = useState('Home');
  const [crumb1Url, setCrumb1Url] = useState('https://www.logicspheresolutions.online');
  const [crumb2Name, setCrumb2Name] = useState('Services');
  const [crumb2Url, setCrumb2Url] = useState('https://www.logicspheresolutions.online/services');
  const [crumb3Name, setCrumb3Name] = useState('Lead Generation');
  const [crumb3Url, setCrumb3Url] = useState('https://www.logicspheresolutions.online/services?service=lead-generation');

  // Generate Schema JSON-LD Object
  const generateSchemaObject = () => {
    switch (schemaType) {
      case 'Organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: orgName,
          url: orgUrl,
          logo: orgLogo,
          description: orgDescription,
          email: email,
          telephone: telephone,
          sameAs: [
            'https://wa.me/8801618921651',
            'https://linkedin.com/company/logicsphere',
          ],
        };

      case 'LocalBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: orgName,
          image: orgLogo,
          url: orgUrl,
          telephone: telephone,
          priceRange: priceRange,
          address: {
            '@type': 'PostalAddress',
            streetAddress: streetAddress,
            addressLocality: addressLocality,
            addressCountry: addressCountry,
          },
        };

      case 'Article':
      case 'BlogPosting':
        return {
          '@context': 'https://schema.org',
          '@type': schemaType,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl,
          },
          headline: headline,
          image: [articleImage],
          datePublished: datePublished,
          author: {
            '@type': 'Person',
            name: authorName,
          },
          publisher: {
            '@type': 'Organization',
            name: orgName,
            logo: {
              '@type': 'ImageObject',
              url: orgLogo,
            },
          },
        };

      case 'Product':
        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: productName,
          description: productDesc,
          brand: {
            '@type': 'Brand',
            name: productBrand,
          },
          offers: {
            '@type': 'Offer',
            url: orgUrl,
            priceCurrency: priceCurrency,
            price: productPrice,
            availability: 'https://schema.org/InStock',
          },
        };

      case 'FAQPage':
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: faqQ1,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faqA1,
              },
            },
            {
              '@type': 'Question',
              name: faqQ2,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faqA2,
              },
            },
          ],
        };

      case 'BreadcrumbList':
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: crumb1Name,
              item: crumb1Url,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: crumb2Name,
              item: crumb2Url,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: crumb3Name,
              item: crumb3Url,
            },
          ],
        };

      default:
        return {};
    }
  };

  const schemaJson = JSON.stringify(generateSchemaObject(), null, 2);
  const fullHtmlSnippet = `<script type="application/ld+json">\n${schemaJson}\n</script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullHtmlSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([fullHtmlSnippet], { type: 'application/ld+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${schemaType.toLowerCase()}-schema.jsonld`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const schemaTypeOptions: { id: SchemaType; label: string; icon: React.ElementType }[] = [
    { id: 'Organization', label: 'Organization', icon: Building },
    { id: 'LocalBusiness', label: 'Local Business', icon: Store },
    { id: 'Article', label: 'Article', icon: FileText },
    { id: 'BlogPosting', label: 'Blog Post', icon: FileText },
    { id: 'Product', label: 'Product / Service', icon: ShoppingBag },
    { id: 'FAQPage', label: 'FAQ Page', icon: HelpCircle },
    { id: 'BreadcrumbList', label: 'Breadcrumbs', icon: ListOrdered },
  ];

  return (
    <div
      className={`min-h-screen pt-28 pb-24 transition-colors duration-200 ${
        isDark ? 'bg-[#061426] text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* --- HEADER --- */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#38A8FF] uppercase tracking-wider">
            <Code2 className="w-4 h-4" />
            <span>Schema.org JSON-LD Generator</span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Generate Valid <span className="text-[#38A8FF]">Schema Markup</span>
          </h1>

          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Create verified, Google-compliant structured data for your website. Preview and copy validated JSON-LD code in seconds to qualify for Google rich search results.
          </p>
        </div>

        {/* --- TYPE SELECTOR TABS --- */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {schemaTypeOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = schemaType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSchemaType(opt.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                  isSelected
                    ? isDark
                      ? 'bg-[#38A8FF] text-white border-[#38A8FF] shadow-md shadow-[#38A8FF]/20'
                      : 'bg-[#0066CC] text-white border-[#0066CC] shadow-sm'
                    : isDark
                      ? 'bg-[#0D2A4A]/50 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* --- MAIN GENERATOR INTERFACE (TWO COLUMNS) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: FORM FIELDS (7 Cols) */}
          <div
            className={`lg:col-span-6 p-6 sm:p-8 rounded-2xl border space-y-5 ${
              isDark
                ? 'bg-[#0D2A4A]/50 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <h2 className="text-base font-bold text-white">
                {schemaType} Properties
              </h2>
              <span className="text-xs text-[#38A8FF] font-semibold">
                Valid JSON-LD
              </span>
            </div>

            {/* FORM: Organization / LocalBusiness */}
            {(schemaType === 'Organization' || schemaType === 'LocalBusiness') && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Company / Organization Name</label>
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Website URL</label>
                  <input
                    type="text"
                    value={orgUrl}
                    onChange={(e) => setOrgUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Logo URL</label>
                  <input
                    type="text"
                    value={orgLogo}
                    onChange={(e) => setOrgLogo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Telephone</label>
                  <input
                    type="text"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                {schemaType === 'LocalBusiness' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">Street Address</label>
                      <input
                        type="text"
                        value={streetAddress}
                        onChange={(e) => setStreetAddress(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1">City / Locality</label>
                      <input
                        type="text"
                        value={addressLocality}
                        onChange={(e) => setAddressLocality(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* FORM: Article / BlogPosting */}
            {(schemaType === 'Article' || schemaType === 'BlogPosting') && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Article Headline</label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Canonical Article URL</label>
                  <input
                    type="text"
                    value={articleUrl}
                    onChange={(e) => setArticleUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Author Name</label>
                    <input
                      type="text"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Publish Date</label>
                    <input
                      type="date"
                      value={datePublished}
                      onChange={(e) => setDatePublished(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Featured Image URL</label>
                  <input
                    type="text"
                    value={articleImage}
                    onChange={(e) => setArticleImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>
              </div>
            )}

            {/* FORM: Product */}
            {schemaType === 'Product' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Product or Service Name</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={productDesc}
                    onChange={(e) => setProductDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Price</label>
                    <input
                      type="number"
                      value={productPrice}
                      onChange={(e) => setProductPrice(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Currency</label>
                    <input
                      type="text"
                      value={priceCurrency}
                      onChange={(e) => setPriceCurrency(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border bg-[#061426] border-slate-700 text-white outline-none focus:border-[#38A8FF]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* FORM: FAQ */}
            {schemaType === 'FAQPage' && (
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl border border-slate-700 bg-[#061426] space-y-2">
                  <div className="font-bold text-[#38A8FF]">FAQ Question 1</div>
                  <input
                    type="text"
                    value={faqQ1}
                    onChange={(e) => setFaqQ1(e.target.value)}
                    placeholder="Question..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-black/30 text-white outline-none"
                  />
                  <textarea
                    rows={2}
                    value={faqA1}
                    onChange={(e) => setFaqA1(e.target.value)}
                    placeholder="Answer..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-black/30 text-white outline-none"
                  />
                </div>

                <div className="p-3 rounded-xl border border-slate-700 bg-[#061426] space-y-2">
                  <div className="font-bold text-[#38A8FF]">FAQ Question 2</div>
                  <input
                    type="text"
                    value={faqQ2}
                    onChange={(e) => setFaqQ2(e.target.value)}
                    placeholder="Question..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-black/30 text-white outline-none"
                  />
                  <textarea
                    rows={2}
                    value={faqA2}
                    onChange={(e) => setFaqA2(e.target.value)}
                    placeholder="Answer..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-black/30 text-white outline-none"
                  />
                </div>
              </div>
            )}

            {/* FORM: Breadcrumbs */}
            {schemaType === 'BreadcrumbList' && (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={crumb1Name}
                    onChange={(e) => setCrumb1Name(e.target.value)}
                    placeholder="Crumb 1 Name"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                  <input
                    type="text"
                    value={crumb1Url}
                    onChange={(e) => setCrumb1Url(e.target.value)}
                    placeholder="Crumb 1 URL"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={crumb2Name}
                    onChange={(e) => setCrumb2Name(e.target.value)}
                    placeholder="Crumb 2 Name"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                  <input
                    type="text"
                    value={crumb2Url}
                    onChange={(e) => setCrumb2Url(e.target.value)}
                    placeholder="Crumb 2 URL"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={crumb3Name}
                    onChange={(e) => setCrumb3Name(e.target.value)}
                    placeholder="Crumb 3 Name"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                  <input
                    type="text"
                    value={crumb3Url}
                    onChange={(e) => setCrumb3Url(e.target.value)}
                    placeholder="Crumb 3 URL"
                    className="px-3 py-2 rounded-lg border bg-[#061426] border-slate-700 text-white"
                  />
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: LIVE JSON-LD PREVIEW & ACTIONS (6 Cols) */}
          <div
            className={`lg:col-span-6 p-6 sm:p-8 rounded-2xl border space-y-4 ${
              isDark
                ? 'bg-[#0D2A4A]/50 backdrop-blur-md border-[#38A8FF]/20 shadow-xl'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Syntax Verified & Ready</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#38A8FF] text-white hover:bg-[#208DEB] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy JSON-LD</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#061426] border border-slate-700 text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .jsonld</span>
                </button>
              </div>
            </div>

            {/* Code Box */}
            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#061426] p-4 font-mono text-xs text-emerald-300 overflow-x-auto max-h-[460px]">
              <pre className="whitespace-pre-wrap leading-relaxed">
                {fullHtmlSnippet}
              </pre>
            </div>

            {/* Implementation & Guidelines Disclaimer */}
            <div className="p-4 rounded-xl border border-slate-700/60 bg-[#061426]/70 text-xs text-slate-400 space-y-2">
              <div className="flex items-start gap-2 text-slate-300 font-semibold">
                <Info className="w-4 h-4 text-[#38A8FF] shrink-0 mt-0.5" />
                <span>How to place this on your website:</span>
              </div>
              <p>
                Paste this entire <code className="text-emerald-400">&lt;script&gt;</code> block directly inside your page's <code className="text-emerald-400">&lt;head&gt;</code> section.
              </p>
              <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-800">
                ⚠️ Note: While Schema markup is required for Google rich snippet eligibility, display in actual search results is governed by Google's search algorithms and content quality guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
