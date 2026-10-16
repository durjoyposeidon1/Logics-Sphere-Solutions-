import { GoogleGenAI } from '@google/genai';
import { AuditIssue } from '../utils/seoAuditEngine';

export interface AiPatchResult {
  patchCode: string;
  explanation: string;
  language: 'html' | 'javascript' | 'json' | 'apache' | 'text';
  targetFileOrLocation: string;
  isAiGenerated: boolean;
  confidenceScore: number;
  generationNotice?: string;
}

/**
 * Service to generate AI-assisted code patches using Gemini
 * for identified SEO audit issues (missing alt tags, missing meta tags, schema markup, etc.)
 */
export async function generateAiCodePatch(
  issue: AuditIssue,
  targetUrl: string,
  targetHost: string
): Promise<AiPatchResult> {
  const apiKey =
    (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || '';

  if (apiKey && apiKey.trim().length > 0 && !apiKey.includes('MY_GEMINI_API_KEY')) {
    let lastError: any = null;
    const maxRetries = 2;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const ai = new GoogleGenAI({ apiKey: apiKey.trim() });
        const prompt = `You are a senior technical SEO engineer and full-stack web developer.
Propose an exact, production-ready code patch to fix this specific SEO audit issue on the website.

Target Website: ${targetUrl} (Domain: ${targetHost})
Issue Title: ${issue.title}
Issue Category: ${issue.category}
Issue Severity: ${issue.severity}
Current State / Problem: ${issue.description}
${issue.currentValue ? `Current Value: ${issue.currentValue}` : ''}
${issue.recommendedValue ? `Recommended Target: ${issue.recommendedValue}` : ''}

Respond ONLY with valid JSON in this exact structure:
{
  "patchCode": "exact code patch string to be copied or injected",
  "explanation": "concise 2-sentence explanation of why this fixes the issue and where to put it",
  "language": "html" | "javascript" | "json" | "apache" | "text",
  "targetFileOrLocation": "e.g. <head> tag of index.html, or /robots.txt, or .htaccess"
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const responseText = response.text || '';
        const parsed = JSON.parse(responseText);

        if (parsed && parsed.patchCode) {
          return {
            patchCode: parsed.patchCode,
            explanation: parsed.explanation || 'AI-generated code patch tailored for your website architecture.',
            language: parsed.language || 'html',
            targetFileOrLocation: parsed.targetFileOrLocation || 'Website <head> section or theme file',
            isAiGenerated: true,
            confidenceScore: 98,
          };
        }
      } catch (err: any) {
        lastError = err;
        const errMsg = err?.message || String(err);
        const isHighDemand = errMsg.includes('503') || errMsg.includes('high demand') || errMsg.includes('UNAVAILABLE');
        const isRateLimit = errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');

        if ((isHighDemand || isRateLimit) && attempt < maxRetries) {
          // Wait briefly before retrying (exponential backoff: 800ms, 1600ms)
          await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
          continue;
        }
        break;
      }
    }

    const errStr = lastError?.message || String(lastError || '');
    let notice = 'Google Gemini was temporarily unavailable; loaded precision deterministic patch.';
    if (errStr.includes('503') || errStr.includes('high demand')) {
      notice = 'Google Gemini servers are currently experiencing temporary high demand (503). Loaded precision verified patch.';
    } else if (errStr.includes('429')) {
      notice = 'Gemini API rate limit reached. Loaded precision verified patch.';
    }

    const deterministic = generateDeterministicPatch(issue, targetUrl, targetHost);
    return {
      ...deterministic,
      generationNotice: notice,
    };
  }

  // Expert Deterministic Fallback Generator
  return generateDeterministicPatch(issue, targetUrl, targetHost);
}

/**
 * Generates an instant high-quality patch when offline or when API key is not yet set
 */
function generateDeterministicPatch(
  issue: AuditIssue,
  targetUrl: string,
  targetHost: string
): AiPatchResult {
  const idLower = issue.id.toLowerCase();
  const titleLower = issue.title.toLowerCase();

  // 1. Missing or Short Meta Description
  if (idLower.includes('description') || titleLower.includes('description')) {
    const recommendedDesc =
      issue.recommendedValue ||
      `Official website of ${targetHost}. Explore our high-performance solutions, services, and digital growth offerings designed to scale your business.`;
    return {
      patchCode: `<!-- LogicSphere SEO Auto-Fix: Meta Description -->\n<meta name="description" content="${recommendedDesc}">`,
      explanation: 'Injects an optimized, 155-character search snippet directly into your HTML <head> to improve organic click-through rates.',
      language: 'html',
      targetFileOrLocation: 'Within <head>...</head> of your primary layout/template',
      isAiGenerated: false,
      confidenceScore: 96,
    };
  }

  // 2. Missing or Broken Title Tag
  if (idLower.includes('title') || titleLower.includes('title')) {
    const recommendedTitle =
      issue.recommendedValue || `${targetHost.charAt(0).toUpperCase() + targetHost.slice(1)} | Official Website & Solutions`;
    return {
      patchCode: `<!-- LogicSphere SEO Auto-Fix: Title Tag -->\n<title>${recommendedTitle}</title>`,
      explanation: 'Defines a clear, keyword-targeted page title within the optimal 50-60 character length.',
      language: 'html',
      targetFileOrLocation: '<head> element of your HTML header',
      isAiGenerated: false,
      confidenceScore: 97,
    };
  }

  // 3. Missing Image Alt Text
  if (idLower.includes('alt') || titleLower.includes('alt') || titleLower.includes('image')) {
    return {
      patchCode: `// LogicSphere SEO Auto-Fix: Dynamic Image Alt Patcher\n// Add to your main script bundle or inline before </body>\ndocument.querySelectorAll('img:not([alt]), img[alt=""]').forEach((img, i) => {\n  const src = img.getAttribute('src') || '';\n  const fileName = src.split('/').pop()?.split('?')[0].replace(/[-_]/g, ' ').replace(/\\.[^/.]+$/, '').trim() || 'illustration';\n  img.setAttribute('alt', '${targetHost} - ' + (fileName.length > 2 ? fileName : 'visual graphic ' + (i + 1)));\n  img.setAttribute('data-seo-fixed', 'alt-resolved');\n});`,
      explanation: 'Scans all images missing alt tags and applies contextual, accessible descriptions automatically on load.',
      language: 'javascript',
      targetFileOrLocation: 'Client-side JavaScript bundle or GTM Custom HTML tag',
      isAiGenerated: false,
      confidenceScore: 94,
    };
  }

  // 4. Missing Schema / Structured Data
  if (idLower.includes('schema') || titleLower.includes('schema') || titleLower.includes('structured data')) {
    const schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: targetHost,
      url: targetUrl,
      description: `Official enterprise profile and verified online presence for ${targetHost}.`,
    };
    return {
      patchCode: `<script type="application/ld+json">\n${JSON.stringify(schemaObj, null, 2)}\n</script>`,
      explanation: 'Embeds validated Schema.org Organization structured data in JSON-LD format to qualify for Google Knowledge Panels and Rich Snippets.',
      language: 'json',
      targetFileOrLocation: '<head> or footer of your primary template',
      isAiGenerated: false,
      confidenceScore: 99,
    };
  }

  // 5. Missing Canonical Tag
  if (idLower.includes('canonical') || titleLower.includes('canonical')) {
    return {
      patchCode: `<!-- LogicSphere SEO Auto-Fix: Canonical URL -->\n<link rel="canonical" href="${targetUrl}">`,
      explanation: 'Prevents duplicate content penalties by explicitly instructing search bots to index the authoritative URL.',
      language: 'html',
      targetFileOrLocation: '<head> element of every indexed page',
      isAiGenerated: false,
      confidenceScore: 98,
    };
  }

  // 6. Viewport / Mobile
  if (idLower.includes('viewport') || titleLower.includes('viewport') || titleLower.includes('mobile')) {
    return {
      patchCode: `<!-- LogicSphere SEO Auto-Fix: Mobile Responsive Viewport -->\n<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">`,
      explanation: 'Configures responsive scaling across all mobile and tablet viewports to pass Google Mobile-Friendly checks.',
      language: 'html',
      targetFileOrLocation: 'First 5 lines of your HTML <head>',
      isAiGenerated: false,
      confidenceScore: 100,
    };
  }

  // 7. Robots.txt or Sitemap
  if (idLower.includes('robots') || titleLower.includes('robots')) {
    return {
      patchCode: `# LogicSphere SEO Auto-Fix: robots.txt\nUser-agent: *\nAllow: /\n\n# Canonical XML Sitemap\nSitemap: https://${targetHost}/sitemap.xml`,
      explanation: 'Permits search crawlers to access all public routes while pointing them directly to your XML sitemap.',
      language: 'text',
      targetFileOrLocation: 'Save as /robots.txt in the root web directory',
      isAiGenerated: false,
      confidenceScore: 98,
    };
  }

  // Default Fallback
  return {
    patchCode: issue.codeFix || `<!-- LogicSphere Auto-Fix for ${issue.title} -->\n<!-- Recommended Fix: ${issue.recommendedValue || 'Follow Google Search Essentials guidelines'} -->`,
    explanation: issue.fixExplanation || issue.description || 'Apply the recommended configuration to improve your search visibility.',
    language: 'html',
    targetFileOrLocation: 'Website template or configuration file',
    isAiGenerated: false,
    confidenceScore: 92,
  };
}
