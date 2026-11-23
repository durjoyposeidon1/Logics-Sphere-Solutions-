import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  query,
  orderBy,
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

const LOCAL_STORAGE_BLOGS_KEY = 'logicsphere_blogs_cache_v2';

export function getCachedBlogs(): BlogPost[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BLOGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 10) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Error reading local blog cache:', err);
  }
  return DEFAULT_BLOGS;
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  const blogs = getCachedBlogs();
  return blogs.find((b) => b.slug === slug || b.id === slug) ||
    DEFAULT_BLOGS.find((b) => b.slug === slug || b.id === slug);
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
 * If empty on initial load, auto-seeds default blogs so the site is never blank.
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

  const blogsCol = collection(db, 'blogs');

  const unsubscribeFirestore = onSnapshot(
    blogsCol,
    async (snapshot) => {
      if (snapshot.empty) {
        // Seed initial blogs if truly empty and no cached blogs
        try {
          const currentCached = getCachedBlogs();
          if (currentCached.length > 0) {
            // Already have blogs locally, sync them to Firestore
            for (const item of currentCached) {
              await setDoc(doc(db, 'blogs', item.id), item);
            }
            onData(currentCached);
            return;
          }

          const seeded: BlogPost[] = [];
          for (const item of INITIAL_SEED_BLOGS) {
            const blogId = `post_${Date.now()}_${item.slug.slice(0, 8)}`;
            const fullPost: BlogPost = {
              ...item,
              id: blogId,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };
            await setDoc(doc(db, 'blogs', blogId), fullPost);
            seeded.push(fullPost);
          }
          cacheBlogs(seeded);
          notifySubscribers(seeded);
        } catch (seedErr) {
          console.warn('Error auto-seeding blogs:', seedErr);
        }
        return;
      }

      const list: BlogPost[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as BlogPost);
      });

      // Sort by createdAt descending (newest first)
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      cacheBlogs(list);
      notifySubscribers(list);
    },
    (err) => {
      console.warn('Error subscribing to blogs in Firestore:', err);
      // Fallback to cache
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
