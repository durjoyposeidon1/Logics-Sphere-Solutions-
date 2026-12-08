import firebaseConfig from '../../firebase-applet-config.json';
import {
  MediaSettings,
  DEFAULT_MEDIA_SETTINGS,
  cacheMediaSettings,
  getCachedMediaSettings,
} from './mediaDefaults';
import type { BlogPost } from './blogService';

interface FirestoreValue {
  stringValue?: string;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  nullValue?: null;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
}

function decodeFirestoreValue(val?: FirestoreValue): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue?.values || []).map((item) => decodeFirestoreValue(item));
  }
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeFirestoreFields(fields?: Record<string, FirestoreValue>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!fields) return result;
  for (const [k, v] of Object.entries(fields)) {
    result[k] = decodeFirestoreValue(v);
  }
  return result;
}

function getFirestoreRestBase(): string {
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  return `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${encodeURIComponent(dbId)}/documents`;
}

export async function fetchMediaBrandingRest(): Promise<MediaSettings | null> {
  if (typeof fetch === 'undefined') return null;
  try {
    const res = await fetch(`${getFirestoreRestBase()}/settings/media_branding`);
    if (!res.ok) return null;
    const doc = (await res.json()) as { fields?: Record<string, FirestoreValue> };
    if (!doc?.fields) return null;

    const data = decodeFirestoreFields(doc.fields) as Partial<MediaSettings>;
    const merged: MediaSettings = {
      ...DEFAULT_MEDIA_SETTINGS,
      ...data,
      videoBackground: {
        ...DEFAULT_MEDIA_SETTINGS.videoBackground,
        ...(data.videoBackground || {}),
      },
      customImages: {
        ...DEFAULT_MEDIA_SETTINGS.customImages,
        ...(data.customImages || {}),
      },
    };
    cacheMediaSettings(merged);
    return merged;
  } catch {
    return getCachedMediaSettings();
  }
}

export type HomepagePostSummary = Pick<
  BlogPost,
  'slug' | 'title' | 'excerpt' | 'category' | 'readingTime' | 'createdAt' | 'updatedAt' | 'coverImage' | 'published'
>;

export async function fetchLatestPublishedBlogsRest(maxCount = 3): Promise<HomepagePostSummary[] | null> {
  if (typeof fetch === 'undefined') return null;
  try {
    const res = await fetch(`${getFirestoreRestBase()}/blogs?pageSize=20`);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      documents?: Array<{ name?: string; fields?: Record<string, FirestoreValue> }>;
    };
    if (!Array.isArray(json.documents) || json.documents.length === 0) return null;

    const parsed: HomepagePostSummary[] = [];
    for (const d of json.documents) {
      const f = decodeFirestoreFields(d.fields);
      const slug = typeof f.slug === 'string' ? f.slug.trim() : '';
      const title = typeof f.title === 'string' ? f.title.trim() : '';
      const content = typeof f.content === 'string' ? f.content : '';
      const wordCount = content.split(/\s+/).filter(Boolean).length;
      if (!f.published || !slug || !title || wordCount < 350) continue;

      parsed.push({
        slug,
        title,
        excerpt: typeof f.excerpt === 'string' ? f.excerpt : '',
        category: typeof f.category === 'string' ? f.category : 'Digital Marketing',
        readingTime: typeof f.readingTime === 'string' ? f.readingTime : '8 min read',
        createdAt: typeof f.createdAt === 'string' ? f.createdAt : '2026-01-01T00:00:00Z',
        updatedAt:
          typeof f.updatedAt === 'string'
            ? f.updatedAt
            : typeof f.createdAt === 'string'
              ? f.createdAt
              : '2026-01-01T00:00:00Z',
        coverImage:
          typeof f.coverImage === 'string' && f.coverImage
            ? f.coverImage
            : '/images/blog/paid-search.webp',
        published: true,
      });
    }

    if (parsed.length === 0) return null;
    parsed.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    return parsed.slice(0, maxCount);
  } catch {
    return null;
  }
}
