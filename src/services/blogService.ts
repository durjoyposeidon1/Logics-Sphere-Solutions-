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
import { db } from '../lib/firebase';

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
}

export const BLOG_CATEGORIES = [
  'All',
  'Google Ads',
  'Meta & Instagram Ads',
  'Lead Generation',
  'Conversion Web Development',
  'Analytics & ROI',
] as const;

export const INITIAL_SEED_BLOGS: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: 'The LogicSphere Protocol: How We Scale Client Acquisition to 3.4x ROAS',
    slug: 'scaling-client-acquisition-to-3-4x-roas',
    category: 'Growth Strategy',
    tags: ['ROAS', 'Google Ads', 'Performance Marketing', 'Lead Gen'],
    readingTime: '5 min read',
    published: true,
    author: {
      name: 'Shantono Mitra',
      title: 'Founder & CEO, LogicSphere Solutions',
    },
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Discover why vanity impressions fail and how a synchronized funnel of high-intent search ads, conversion-engineered landing pages, and instant lead routing unlocks predictable growth.',
    content: `In the performance marketing landscape of 2026, the biggest misconception among business owners is equating ad clicks with revenue growth. 

At LogicSphere Solutions, our fundamental thesis is simple: **Strategy precedes spend.** Running ads without an intentional acquisition architecture is merely subsidizing big tech algorithms without compounding value.

### 1. High-Intent Keyword Sculpting
Rather than bidding on broad, ambiguous phrases, our team isolates high-intent transactional search terms. If an enterprise software client seeks B2B decision-makers, we eliminate vanity search queries and target phrases with clear buying intent.

### 2. Conversion-Engineered Infrastructure
A standard corporate website is designed for browsing; a conversion landing page is designed for decisive action. By engineering dedicated high-speed funnels with friction-free contact options (including direct WhatsApp routing), our campaigns convert traffic at 3x the industry benchmark.

### 3. Rapid Iteration & Continuous Budget Optimization
We don't set and forget campaigns. Every dollar is tracked against verifiable lead generation metrics, eliminating underperforming ad creatives and doubling down on winning segments.`,
  },
  {
    title: 'Google Search Ads vs Performance Max: What Growth Brands Need to Know',
    slug: 'google-search-ads-vs-performance-max-2026',
    category: 'Google Ads',
    tags: ['Google Ads', 'PMax', 'Search Campaigns', 'B2B Leads'],
    readingTime: '4 min read',
    published: true,
    author: {
      name: 'Shantono Mitra',
      title: 'Founder & CEO, LogicSphere Solutions',
    },
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'An executive breakdown of when to utilize precision Google Search Ads for direct intent versus Performance Max for automated multi-channel expansion.',
    content: `When allocating monthly ad budgets, one question consistently arises: Should you deploy traditional Google Search campaigns or lean into Google's automated Performance Max (PMax)?

The answer depends heavily on your brand's data maturity, budget ceiling, and target transaction value.

### When Precision Search Ads Win
For service providers, local businesses, and specialized B2B brands, Google Search Ads remain the gold standard. They provide exact control over match types, negative keywords, and ad copy relevancy. When someone searches with urgent buying intent, exact-match Search Ads ensure your brand is their immediate first choice.

### When Performance Max Shines
PMax excels when you possess historical conversion data (at least 30+ conversions per month) and high-quality creative assets across Display, YouTube, and Discover. PMax uses Google's machine learning models to identify intent across channels that single-search campaigns cannot reach.

### The Recommended Hybrid Approach
At LogicSphere Solutions, we frequently orchestrate a hybrid model: Search campaigns defend high-priority branded and transactional terms, while controlled PMax campaigns capture broad awareness at a disciplined cost-per-lead.`,
  },
  {
    title: 'Why High-Converting Web Architecture Beats Traditional Corporate Websites',
    slug: 'high-converting-web-architecture-vs-traditional-websites',
    category: 'Conversion Web Development',
    tags: ['Web Engineering', 'Landing Pages', 'UX Design', 'Speed'],
    readingTime: '6 min read',
    published: true,
    author: {
      name: 'Shantono Mitra',
      title: 'Founder & CEO, LogicSphere Solutions',
    },
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'A website should be an automated sales asset, not an expensive digital brochure. Here is how modern web engineering drives tangible lead conversion.',
    content: `Most corporate websites suffer from the "digital brochure" syndrome: gorgeous typography and company histories that generate virtually zero qualified sales inquiries.

Modern web engineering is not merely about aesthetic design; it is about cognitive flow, performance speed, and low-friction conversion paths.

### 1. Speed as a Primary Conversion Variable
Every 100-millisecond delay in mobile page load time decreases conversion rates by up to 7%. We engineer web assets using modern, lightning-fast component architecture and aggressive caching, ensuring instant load times across all mobile networks.

### 2. Eliminating Conversion Friction
If a prospect wants to speak with your business, don't force them to fill out a 12-field questionnaire. High-converting sites offer direct, one-tap mobile contact options—such as dedicated WhatsApp chat integrations and immediate scheduling callbacks.

### 3. Clear Value Proposition Above the Fold
Within 3 seconds of landing on your page, a visitor must understand:
1. What problem do you solve?
2. Who do you solve it for?
3. What is the single next step they should take?

When your marketing ads and web engineering speak with singular clarity, customer acquisition costs drop and revenues predictably scale.`,
  },
];

const LOCAL_STORAGE_BLOGS_KEY = 'logicsphere_blogs_cache';

export function getCachedBlogs(): BlogPost[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BLOGS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Error reading local blog cache:', err);
  }
  return [];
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
    console.error('Firestore blog persist error (saved locally in cache):', firestoreErr);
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
    console.error('Firestore blog update error (saved locally in cache):', firestoreErr);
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
    console.error('Firestore blog delete error:', firestoreErr);
  }
}
