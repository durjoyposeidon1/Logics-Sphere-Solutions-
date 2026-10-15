import JSZip from 'jszip';
import { AuditResult, AuditIssue } from './seoAuditEngine';

/**
 * Universal Client-Side Auto-Fix Script
 * Can be embedded directly via <script> tag or Google Tag Manager.
 * Automatically corrects missing meta tags, viewport, canonical, empty alt attributes, and JSON-LD schema on page load.
 */
export function generateAutoFixScript(result: AuditResult): string {
  const host = result?.targetHost || (result?.url ? result.url.replace(/^https?:\/\//, '').split('/')[0] : 'yourwebsite.com');
  const canonicalUrl = result?.url || `https://${host}`;
  const siteTitle = result?.metrics?.title || `${host} - Official Website`;
  const siteDesc =
    result?.metrics?.description ||
    `Welcome to ${host}. Explore our professional solutions, services, and official updates.`;

  return `/**
 * LogicSphere Solutions - Universal SEO Auto-Fix Engine
 * Target: ${host}
 * Generated: ${new Date().toISOString()}
 * 
 * Instructions:
 * 1. Insert this script right before </head> or via Google Tag Manager (GTM Custom HTML tag).
 * 2. It automatically repairs missing meta tags, canonical URL, viewport, image alt tags, and JSON-LD schema.
 */
(function() {
  'use strict';
  
  if (window.__logicsphereSeoFixed) return;
  window.__logicsphereSeoFixed = true;

  function ensureMeta(name, attr, content) {
    var selector = 'meta[' + attr + '="' + name + '"]';
    var el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      el.setAttribute('content', content);
      el.setAttribute('data-seo-autofix', 'true');
      document.head.appendChild(el);
    } else if (!el.getAttribute('content') && content) {
      el.setAttribute('content', content);
      el.setAttribute('data-seo-autofix', 'updated');
    }
    return el;
  }

  function ensureLink(rel, href) {
    var el = document.querySelector('link[rel="' + rel + '"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      el.setAttribute('href', href);
      el.setAttribute('data-seo-autofix', 'true');
      document.head.appendChild(el);
    }
    return el;
  }

  // 1. Auto-Fix Document Title
  if (!document.title || document.title.trim().length === 0) {
    document.title = ${JSON.stringify(siteTitle)};
  }

  // 2. Auto-Fix Responsive Viewport
  ensureMeta('viewport', 'name', 'width=device-width, initial-scale=1.0, maximum-scale=5.0');

  // 3. Auto-Fix Meta Description
  ensureMeta('description', 'name', ${JSON.stringify(siteDesc)});

  // 4. Auto-Fix Robots Directive
  ensureMeta('robots', 'name', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

  // 5. Auto-Fix Canonical URL
  var currentUrl = window.location.origin + window.location.pathname;
  ensureLink('canonical', currentUrl || ${JSON.stringify(canonicalUrl)});

  // 6. Auto-Fix OpenGraph & Social Cards
  ensureMeta('og:type', 'property', 'website');
  ensureMeta('og:title', 'property', document.title || ${JSON.stringify(siteTitle)});
  ensureMeta('og:description', 'property', ${JSON.stringify(siteDesc)});
  ensureMeta('og:url', 'property', currentUrl);
  ensureMeta('og:site_name', 'property', ${JSON.stringify(host)});
  ensureMeta('twitter:card', 'name', 'summary_large_image');
  ensureMeta('twitter:title', 'name', document.title || ${JSON.stringify(siteTitle)});
  ensureMeta('twitter:description', 'name', ${JSON.stringify(siteDesc)});

  // 7. Auto-Fix Missing Image Alt Attributes
  function fixImageAltAttributes() {
    var images = document.querySelectorAll('img:not([alt]), img[alt=""]');
    images.forEach(function(img, index) {
      var src = img.getAttribute('src') || '';
      var cleanName = src.split('/').pop().split('?')[0].replace(/[-_]/g, ' ').replace(/\\.[^/.]+$/, '').trim();
      var fallback = cleanName.length > 2 ? cleanName : (${JSON.stringify(host)} + ' illustration ' + (index + 1));
      img.setAttribute('alt', fallback.charAt(0).toUpperCase() + fallback.slice(1));
      img.setAttribute('data-seo-autofix', 'alt-generated');
    });
  }

  // 8. Auto-Inject JSON-LD Structured Data
  if (!document.querySelector('script[type="application/ld+json"][data-seo-autofix="schema"]')) {
    var schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.setAttribute('data-seo-autofix', 'schema');
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': ${JSON.stringify(host)},
      'url': currentUrl,
      'description': ${JSON.stringify(siteDesc)},
      'potentialAction': {
        '@type': 'SearchAction',
        'target': currentUrl + '?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    }, null, 2);
    document.head.appendChild(schemaScript);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fixImageAltAttributes);
  } else {
    fixImageAltAttributes();
  }
})();
`;
}

/**
 * Generates Clean HTML for the <head> tag
 */
export function generatePatchedHeadHtml(result: AuditResult): string {
  const host = result?.targetHost || (result?.url ? result.url.replace(/^https?:\/\//, '').split('/')[0] : 'yourwebsite.com');
  const canonical = result?.url || `https://${host}`;
  const title = result?.metrics?.title || `${host} | Professional Website`;
  const desc =
    result?.metrics?.description ||
    `Official website of ${host}. Learn more about our products, services, and company background.`;

  return `<!-- ========================================================== -->
<!-- LogicSphere Solutions - Optimized SEO Head Tags            -->
<!-- Place these tags directly inside your <head> ... </head>    -->
<!-- ========================================================== -->

<!-- Primary Meta Tags -->
<title>${escapeHtml(title)}</title>
<meta name="title" content="${escapeHtml(title)}" />
<meta name="description" content="${escapeHtml(desc)}" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<link rel="canonical" href="${escapeHtml(canonical)}" />

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${escapeHtml(canonical)}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(desc)}" />
<meta property="og:site_name" content="${escapeHtml(host)}" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:url" content="${escapeHtml(canonical)}" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(desc)}" />

<!-- Structured Data (JSON-LD) -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "${escapeHtml(host)}",
  "url": "${escapeHtml(canonical)}",
  "description": "${escapeHtml(desc)}"
}
</script>
`;
}

/**
 * Generates Standard robots.txt
 */
export function generateRobotsTxt(host: string): string {
  const safeHost = host || 'yourwebsite.com';
  return `# Robots.txt generated by LogicSphere Solutions SEO Engine
# Target: https://${safeHost}/

User-agent: *
Allow: /

# Prevent indexing of search query URLs and sensitive admin panels
Disallow: /admin/
Disallow: /wp-admin/
Disallow: /login/
Disallow: /cgi-bin/
Disallow: /*?*search=
Disallow: /*?*filter=

# XML Sitemap Location
Sitemap: https://${safeHost}/sitemap.xml
`;
}

/**
 * Generates Standard sitemap.xml
 */
export function generateSitemapXml(result: AuditResult): string {
  const host = result?.targetHost || (result?.url ? result.url.replace(/^https?:\/\//, '').split('/')[0] : 'yourwebsite.com');
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    result?.url,
    ...(result?.crawledPages || []).map((p) => p.url),
  ].filter(Boolean) as string[];
  // Deduplicate
  const uniqueUrls = Array.from(new Set(urls)).slice(0, 50);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  uniqueUrls.forEach((pageUrl, index) => {
    const priority = index === 0 ? '1.0' : '0.8';
    xml += `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>
`;
  });

  xml += `</urlset>`;
  return xml;
}

/**
 * Generates .htaccess configuration for Apache/LiteSpeed
 */
export function generateHtaccessRules(host: string): string {
  return `# ==========================================================
# LogicSphere Solutions - Performance & SEO .htaccess Rules
# ==========================================================

RewriteEngine On

# 1. Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# 2. Canonical Hostname (Prevent duplicate non-www / www content)
# Uncomment the block that matches your canonical domain preference:
# RewriteCond %{HTTP_HOST} ^www\\.(.*)$ [NC]
# RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

# 3. Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# 4. Gzip / Deflate Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css
  AddOutputFilterByType DEFLATE application/javascript application/json
  AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

# 5. Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
`;
}

/**
 * Generates Nginx configuration snippet
 */
export function generateNginxRules(host: string): string {
  return `# ==========================================================
# LogicSphere Solutions - Nginx SEO & Performance Directives
# Place inside your server { ... } block
# ==========================================================

# 1. Security Headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

# 2. Gzip Compression
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;
gzip_min_length 256;

# 3. Browser Caching for Assets
location ~* \\.(jpg|jpeg|png|gif|ico|css|js|webp|svg)$ {
    expires 30d;
    add_header Cache-Control "public, no-transform";
}

# 4. Robots.txt and Sitemap.xml Directives
location = /robots.txt {
    allow all;
    log_not_found off;
    access_log off;
}

location = /sitemap.xml {
    allow all;
    log_not_found off;
    access_log off;
}
`;
}

/**
 * Generates a complete ZIP archive with all Auto-Fix files ready to extract
 */
export async function generateAutoFixZip(result: AuditResult): Promise<Blob> {
  const zip = new JSZip();
  const host = result.targetHost;

  const readme = `========================================================================
LOGICSPHERE SOLUTIONS - SEO AUTO-FIX DEPLOYMENT PACKAGE
Target Website: https://${host}
Created: ${new Date().toLocaleString()}
========================================================================

How to use this auto-fix package:

METHOD 1: Instant 1-Minute Universal Auto-Fix (Recommended)
------------------------------------------------------------------------
Open the file 'logicsphere-autofix.js'.
Copy its contents and paste it inside your website's <head> tags:
  <script>
    /* Paste contents of logicsphere-autofix.js here */
  </script>
Or add it via Google Tag Manager (Custom HTML Tag triggered on 'All Pages').
This script automatically injects missing meta descriptions, viewport,
canonical URL, image alt text, and schema structured data in real time!

METHOD 2: Direct HTML Head Replacement
------------------------------------------------------------------------
Open 'fixed-head-tags.html'.
Copy all tags and paste them directly inside your website's <head> section
in index.html, WordPress header.php, or Shopify theme.liquid.

METHOD 3: Search Engine Discovery Files
------------------------------------------------------------------------
Upload 'robots.txt' and 'sitemap.xml' to the root directory of your website
(e.g., public_html/ or root web server directory).
Verify at:
  https://${host}/robots.txt
  https://${host}/sitemap.xml

METHOD 4: Web Server Configuration (Optional)
------------------------------------------------------------------------
- For Apache / cPanel / LiteSpeed: Use the provided '.htaccess'
- For Nginx / VPS / Cloud: Use the directives in 'nginx-seo.conf'

Need professional assistance?
Contact LogicSphere Solutions:
Website: https://www.logicspheresolutions.online/
`;

  zip.file('README-AUTOFIX-GUIDE.txt', readme);
  zip.file('logicsphere-autofix.js', generateAutoFixScript(result));
  zip.file('fixed-head-tags.html', generatePatchedHeadHtml(result));
  zip.file('robots.txt', generateRobotsTxt(host));
  zip.file('sitemap.xml', generateSitemapXml(result));
  zip.file('.htaccess', generateHtaccessRules(host));
  zip.file('nginx-seo.conf', generateNginxRules(host));

  return await zip.generateAsync({ type: 'blob' });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeXml(str: string): string {
  return escapeHtml(str);
}
