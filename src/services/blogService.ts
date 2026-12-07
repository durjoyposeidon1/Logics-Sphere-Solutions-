import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  query,
  where,
  limit,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

import { COMPREHENSIVE_BLOG_ARTICLES, BlogArticle } from '../data/blogArticlesData';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    title: string;
  };
  readingTime: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  metaDescription?: string;
  keyTakeaways?: string[];
  tableOfContents?: { id: string; title: string }[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Paid Advertising',
  'Google Ads',
  'Meta & Instagram Ads',
  'Lead Generation',
  'Search Engine Optimization',
  'Web Development',
  'Software & ERP',
  'Digital Marketing',
  'Analytics & ROI',
  'Technical Performance',
] as const;

export const INITIAL_SEED_BLOGS: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>[] = COMPREHENSIVE_BLOG_ARTICLES.map((art) => ({
  title: art.title,
  slug: art.slug,
  category: art.category,
  tags: art.tags,
  readingTime: art.readingTime,
  published: art.published,
  author: art.author,
  coverImage: art.coverImage,
  excerpt: art.excerpt,
  content: art.content,
  metaDescription: art.metaDescription,
  keyTakeaways: art.keyTakeaways,
  tableOfContents: art.tableOfContents,
}));

export const DEFAULT_BLOGS: BlogPost[] = COMPREHENSIVE_BLOG_ARTICLES.map((art) => ({
  ...art,
}));

const LOCAL_STORAGE_BLOGS_KEY = 'logicsphere_blogs_cache_v3';

function mergeWithBuiltInArticles(sourcePosts: BlogPost[]): BlogPost[] {
  const builtInBySlug = new Map<string, BlogPost>();
  const builtInById = new Map<string, BlogPost>();

  for (const art of DEFAULT_BLOGS) {
    builtInBySlug.set(art.slug, art);
    builtInById.set(art.id, art);
  }

  const seenSlugs = new Set<string>();
  const merged: BlogPost[] = [];

  for (const post of sourcePosts) {
    const builtIn = builtInBySlug.get(post.slug) || builtInById.get(post.id);
    if (!builtIn) {
      // Skip legacy thin auto-seeded Unsplash duplicates so editorial quality stays high
      const wordCount = (post.content || '').split(/\s+/).filter(Boolean).length;
      const isLegacyThinSeed =
        wordCount < 300 &&
        Boolean(post.coverImage?.includes('images.unsplash.com'));
      if (isLegacyThinSeed || seenSlugs.has(post.slug)) {
        continue;
      }
      seenSlugs.add(post.slug);
      merged.push(post);
      continue;
    }

    seenSlugs.add(builtIn.slug);

    const existingUpdatedMs = Date.parse(post.updatedAt || post.createdAt || '1970-01-01');
    const builtInUpdatedMs = Date.parse(builtIn.updatedAt || builtIn.createdAt || '1970-01-01');
    const usesLegacyImage =
      !post.coverImage || post.coverImage.includes('images.unsplash.com');

    if (builtInUpdatedMs > existingUpdatedMs || usesLegacyImage) {
      merged.push({
        ...post,
        ...builtIn,
        id: post.id,
        createdAt: post.createdAt || builtIn.createdAt,
        updatedAt: builtInUpdatedMs >= existingUpdatedMs ? builtIn.updatedAt : post.updatedAt,
      });
    } else {
      merged.push(post);
    }
  }

  // Ensure any newly added built-in articles are present even on older seeded collections
  for (const builtIn of DEFAULT_BLOGS) {
    if (!seenSlugs.has(builtIn.slug)) {
      merged.push(builtIn);
    }
  }

  // Sort newest first by createdAt
  merged.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return merged;
}

export function getCachedBlogs(): BlogPost[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BLOGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return mergeWithBuiltInArticles(parsed);
      }
    }
  } catch (err) {
    console.warn('Error reading local blog cache:', err);
  }
  return mergeWithBuiltInArticles(DEFAULT_BLOGS);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  const blogs = getCachedBlogs();
  return (
    blogs.find((b) => b.slug === slug || b.id === slug) ||
    DEFAULT_BLOGS.find((b) => b.slug === slug || b.id === slug)
  );
}

export async function getBlogBySlugRemote(slug: string): Promise<BlogPost | null> {
  const local = getBlogBySlug(slug);
  if (local) return local;

  try {
    const q = query(collection(db, 'blogs'), where('slug', '==', slug), limit(1));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const match = snap.docs[0].data() as BlogPost;
      const merged = mergeWithBuiltInArticles([match, ...getCachedBlogs()]);
      cacheBlogs(merged);
      notifySubscribers(merged);
      return match;
    }
  } catch (err) {
    console.warn('Error fetching single blog post by slug:', err);
  }
  return null;
}

export function getAllBlogs(): BlogPost[] {
  return getCachedBlogs();
}

export function cacheBlogs(blogs: BlogPost[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_BLOGS_KEY, JSON.stringify(blogs));
  } catch (err) {
    console.warn('Error saving local blog cache:', err);
  }
}

const activeSubscribers = new Set<(blogs: BlogPost[]) => void>();

function notifySubscribers(blogs: BlogPost[]) {
  activeSubscribers.forEach((cb) => {
    try {
      cb(blogs);
    } catch (e) {
      console.warn('Error notifying blog subscriber:', e);
    }
  });
}

/**
 * Subscribes to real-time updates from Firestore 'blogs' collection.
 * Merges newer built-in editorial updates over legacy seeded entries while
 * preserving custom posts created from the dashboard.
 */
export function subscribeAllBlogs(
  onData: (blogs: BlogPost[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  activeSubscribers.add(onData);

  // Immediately notify caller with local cache if available
  const cached = getCachedBlogs();
  if (cached.length > 0) {
    onData(cached);
  }

  const blogsQuery = query(collection(db, 'blogs'), limit(100));

  const unsubscribeFirestore = onSnapshot(
    blogsQuery,
    (snapshot) => {
      if (snapshot.empty) {
        const fallbackList = mergeWithBuiltInArticles(DEFAULT_BLOGS);
        cacheBlogs(fallbackList);
        notifySubscribers(fallbackList);
        return;
      }

      const rawList: BlogPost[] = [];
      snapshot.forEach((docSnap) => {
        rawList.push(docSnap.data() as BlogPost);
      });

      const mergedList = mergeWithBuiltInArticles(rawList);
      cacheBlogs(mergedList);
      notifySubscribers(mergedList);
    },
    (err) => {
      console.warn('Error subscribing to blogs in Firestore:', err);
      const local = getCachedBlogs();
      if (local.length > 0) {
        onData(local);
      }
      if (onError) onError(err);
    }
  );

  return () => {
    activeSubscribers.delete(onData);
    unsubscribeFirestore();
  };
}

export async function createBlogPost(
  post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>
): Promise<BlogPost> {
  const blogId = `post_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const now = new Date().toISOString();

  const newPost: BlogPost = {
    ...post,
    id: blogId,
    createdAt: now,
    updatedAt: now,
  };

  // 1. Immediately update local storage and notify active subscribers (instant UI response)
  const current = getCachedBlogs();
  const updated = [newPost, ...current.filter((b) => b.id !== blogId)];
  cacheBlogs(updated);
  notifySubscribers(updated);

  // 2. Persist to Firestore
  try {
    const docRef = doc(db, 'blogs', blogId);
    await setDoc(docRef, newPost);
  } catch (firestoreErr) {
    handleFirestoreError(firestoreErr, OperationType.CREATE, `blogs/${blogId}`);
  }

  return newPost;
}

export async function updateBlogPost(
  id: string,
  updates: Partial<Omit<BlogPost, 'id' | 'createdAt'>>
): Promise<BlogPost | null> {
  const now = new Date().toISOString();

  // 1. Update local cache immediately
  const current = getCachedBlogs();
  let updatedPost: BlogPost | null = null;
  const updated = current.map((item) => {
    if (item.id === id) {
      updatedPost = { ...item, ...updates, updatedAt: now };
      return updatedPost;
    }
    return item;
  });

  cacheBlogs(updated);
  notifySubscribers(updated);

  // 2. Persist to Firestore
  try {
    const docRef = doc(db, 'blogs', id);
    await setDoc(docRef, { ...updates, updatedAt: now }, { merge: true });
  } catch (firestoreErr) {
    handleFirestoreError(firestoreErr, OperationType.UPDATE, `blogs/${id}`);
  }

  return updatedPost;
}

export async function deleteBlogPost(id: string): Promise<void> {
  // 1. Remove from local cache immediately
  const current = getCachedBlogs();
  const updated = current.filter((b) => b.id !== id);
  cacheBlogs(updated);
  notifySubscribers(updated);

  // 2. Remove from Firestore
  try {
    const docRef = doc(db, 'blogs', id);
    await deleteDoc(docRef);
  } catch (firestoreErr) {
    handleFirestoreError(firestoreErr, OperationType.DELETE, `blogs/${id}`);
  }
}
