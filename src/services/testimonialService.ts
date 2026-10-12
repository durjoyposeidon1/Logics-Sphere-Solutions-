import {
  collection,
  doc,
  getDocs,
  setDoc,
  onSnapshot,
  query,
  orderBy,
  Unsubscribe,
  limit,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface ClientSuccessStory {
  id: string;
  name: string;
  role: string;
  company: string;
  projectOutcome: string;
  metric: string;
  metricLabel: string;
  quote: string;
  industry: string;
  service: string;
  rating: number;
  verifiedYear: string;
  initials: string;
  avatarBg: string;
  avatarUrl?: string;
  featured?: boolean;
  createdAt?: string;
}

export const INITIAL_SUCCESS_STORIES: ClientSuccessStory[] = [
  {
    id: 'apex-horizon',
    name: 'Tanvir Ahmed',
    role: 'Managing Director & Head of Sales',
    company: 'Apex Horizon Properties (Dhaka & Dubai)',
    projectOutcome: '$3.24M+ Verified Luxury Property Pipeline',
    metric: '$3.24M+',
    metricLabel: 'Verified Pipeline',
    quote:
      'Before LogicSphere Solutions, our marketing budget was being burned on generic Facebook lead forms filled with non-responsive inquiries. Shantono and his team completely overhauled our funnel. They built a 4-step financial qualification survey and laser-focused Google Search campaigns. Within 60 days, we had 78 qualified site visits booked and closed 4 luxury apartments.',
    industry: 'Real Estate',
    service: 'High-Intent Meta & Google Ads Funnel',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'TA',
    avatarBg: 'from-blue-600 to-indigo-700',
    featured: true,
  },
  {
    id: 'novacare-dental',
    name: 'Dr. Nusrat Jahan',
    role: 'Chief Clinical Director & Co-Founder',
    company: 'NovaCare Aesthetics & Dental Institute',
    projectOutcome: '+310% Cosmetic Dentistry Bookings & 68% CPL Drop',
    metric: '+310%',
    metricLabel: 'Inbound Bookings',
    quote:
      'Our previous agency gave us excuses while our cost per lead climbed above $110. LogicSphere restructured our ad groups around high-ticket cosmetic treatments and launched ultra-fast mobile landing pages with one-tap WhatsApp integration. Our patient bookings surged by 310% in the first quarter, while our CPL dropped to under $35.',
    industry: 'Healthcare',
    service: 'Google Search Ads & WhatsApp Funnel',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'NJ',
    avatarBg: 'from-emerald-600 to-teal-700',
    featured: true,
  },
  {
    id: 'strata-cloud',
    name: 'Rahim Chowdhury',
    role: 'VP of Enterprise Growth',
    company: 'Strata Cloud IT Solutions',
    projectOutcome: '+$210K Annual Recurring Revenue Added',
    metric: '+$210K ARR',
    metricLabel: 'Contract Value',
    quote:
      'Acquiring enterprise CTO leads was our biggest scaling bottleneck. LogicSphere built an authoritative cloud benchmark whitepaper funnel and paired it with precise executive search campaigns. We secured 42 qualified enterprise discovery calls and added over $210K in annual recurring revenue. The transparency is unmatched.',
    industry: 'B2B SaaS',
    service: 'Enterprise B2B Lead Gen & Content Funnel',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'RC',
    avatarBg: 'from-cyan-600 to-blue-700',
    featured: true,
  },
  {
    id: 'aura-lifestyle',
    name: 'Sabrina Rahman',
    role: 'E-Commerce Director',
    company: 'Aura Lifestyle & Apparel',
    projectOutcome: '4.2x Blended ROAS & +185% Revenue Surge in Q4',
    metric: '4.2x ROAS',
    metricLabel: 'Blended Ad Return',
    quote:
      'When iOS tracking changes disrupted our Meta campaigns, our blended ROAS crashed below 1.8x. LogicSphere configured server-side Conversions API and instituted weekly creative sprint testing with dynamic UGC hooks. We finished Q4 with a 4.2x ROAS and an 185% revenue surge. Shantono’s strategic insight is a game changer.',
    industry: 'E-Commerce',
    service: 'Meta CAPI & Creative Performance Sprints',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'SR',
    avatarBg: 'from-pink-600 to-rose-700',
    featured: true,
  },
  {
    id: 'lexis-partners',
    name: 'Mahmudul Hasan, Esq.',
    role: 'Senior Managing Partner',
    company: 'Lexis Legal & Corporate Advisory',
    projectOutcome: '54 Closed Corporate Retainers via Gated Gateways',
    metric: '54 Retainers',
    metricLabel: 'Corporate Clients',
    quote:
      'In corporate law, trust and qualification are everything. LogicSphere engineered an airtight qualification gateway that screens out inquiries outside our practice areas. The corporate clients walking into our boardroom now are pre-qualified and ready for immediate retainers. Their data-first methodology is exactly what the legal industry needs.',
    industry: 'Professional Services',
    service: 'High-Intent Search Ads & Web Engineering',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'MH',
    avatarBg: 'from-amber-600 to-orange-700',
    featured: true,
  },
  {
    id: 'zenith-fintech',
    name: 'Farhan Karim',
    role: 'Chief Product & Marketing Officer',
    company: 'Zenith FinTech Innovations',
    projectOutcome: '2.8x LTV:CAC Ratio & Scaled Automated Lead Flow',
    metric: '2.8x LTV:CAC',
    metricLabel: 'Acquisition Efficiency',
    quote:
      'Scaling a fintech platform requires surgical precision with acquisition economics. LogicSphere audited our leaky conversion funnel and restructured our multi-channel tracking. Our customer lifetime value to acquisition cost ratio reached 2.8x, allowing us to deploy aggressive ad spend with total confidence.',
    industry: 'B2B SaaS',
    service: 'Full-Funnel CRM & Growth Architecture',
    rating: 5,
    verifiedYear: '2025–2026',
    initials: 'FK',
    avatarBg: 'from-purple-600 to-violet-700',
    featured: true,
  },
];

const TESTIMONIALS_COLLECTION = 'testimonials';

/**
 * Synchronous cache fallback
 */
let cachedTestimonials: ClientSuccessStory[] = [...INITIAL_SUCCESS_STORIES];

export function getCachedTestimonials(): ClientSuccessStory[] {
  return cachedTestimonials;
}

/**
 * Seeds initial success stories into Firestore if the collection is empty.
 */
export async function seedTestimonialsIfEmpty(): Promise<void> {
  try {
    const colRef = collection(db, TESTIMONIALS_COLLECTION);
    const snap = await getDocs(query(colRef, limit(1)));
    if (snap.empty) {
      for (const item of INITIAL_SUCCESS_STORIES) {
        await setDoc(doc(db, TESTIMONIALS_COLLECTION, item.id), {
          ...item,
          createdAt: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    // If offline or permission issue, fallback gracefully to static seed data
    console.warn('Could not seed testimonials to Firestore (using in-memory cache):', err);
  }
}

/**
 * Fetches client success stories from Firestore with seed fallback
 */
export async function fetchClientSuccessStories(): Promise<ClientSuccessStory[]> {
  try {
    const colRef = collection(db, TESTIMONIALS_COLLECTION);
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const results: ClientSuccessStory[] = [];
      snap.forEach((docSnap) => {
        results.push({ id: docSnap.id, ...docSnap.data() } as ClientSuccessStory);
      });
      cachedTestimonials = results;
      return results;
    } else {
      // Seed asynchronously in background
      seedTestimonialsIfEmpty();
      return INITIAL_SUCCESS_STORIES;
    }
  } catch (err) {
    console.warn('Failed to fetch testimonials from Firestore, using initial dataset:', err);
    return INITIAL_SUCCESS_STORIES;
  }
}

/**
 * Subscribes to real-time updates for client success stories
 */
export function subscribeClientSuccessStories(
  callback: (stories: ClientSuccessStory[]) => void
): Unsubscribe {
  // Immediately invoke callback with cached data for instantaneous render
  callback(cachedTestimonials);

  try {
    const colRef = collection(db, TESTIMONIALS_COLLECTION);
    const unsub = onSnapshot(
      colRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: ClientSuccessStory[] = [];
          snapshot.forEach((docSnap) => {
            list.push({ id: docSnap.id, ...docSnap.data() } as ClientSuccessStory);
          });
          cachedTestimonials = list;
          callback(list);
        } else {
          // If Firestore collection is empty, seed it and provide seed data
          seedTestimonialsIfEmpty();
          callback(INITIAL_SUCCESS_STORIES);
        }
      },
      (error) => {
        console.warn('Firestore testimonial subscription error, falling back to cache:', error);
        callback(INITIAL_SUCCESS_STORIES);
      }
    );
    return unsub;
  } catch (err) {
    console.warn('Error initiating testimonial snapshot listener:', err);
    callback(INITIAL_SUCCESS_STORIES);
    return () => {};
  }
}
