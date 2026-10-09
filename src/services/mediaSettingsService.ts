import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface MediaSettings {
  videoBackground: {
    enabled: boolean;
    videoUrl: string;
    posterUrl?: string;
    overlayOpacity: number; // 0.4 to 0.95
    blur: number; // 0 to 5
    title?: string;
  };
  customImages: {
    founderPhoto: string | null;
    agencyOfficePhoto: string | null;
    agencyTeamPhoto: string | null;
  };
}

export const PRESET_BACKGROUND_VIDEOS = [
  {
    id: 'agency-monitors',
    label: 'Modern Digital Marketing Office (Dark Navy & Monitors)',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42862-large.mp4',
    poster: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
    description: 'Cinematic digital marketing workplace with dark navy ambient lighting, computer screens, and analytical workflows.',
  },
  {
    id: 'analytics-screens',
    label: 'High-Tech Analytics & Data Stream (Electric Blue Glow)',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-cyber-security-system-analyzing-data-42846-large.mp4',
    poster: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80',
    description: 'Dynamic data graph animations, digital performance metrics, and subtle electric blue reflections.',
  },
  {
    id: 'glass-boardroom',
    label: 'International Agency Headquarters (Glass Walls & Team)',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-business-team-in-a-meeting-in-a-modern-office-42860-large.mp4',
    poster: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
    description: 'High-end corporate agency interior with glass partitions, dark minimalist furniture, and executive strategy focus.',
  },
];

export const DEFAULT_MEDIA_SETTINGS: MediaSettings = {
  videoBackground: {
    enabled: true,
    videoUrl: PRESET_BACKGROUND_VIDEOS[0].url,
    posterUrl: PRESET_BACKGROUND_VIDEOS[0].poster,
    overlayOpacity: 0.82,
    blur: 0,
    title: PRESET_BACKGROUND_VIDEOS[0].label,
  },
  customImages: {
    founderPhoto: null,
    agencyOfficePhoto: null,
    agencyTeamPhoto: null,
  },
};

const STORAGE_KEY = 'logicsphere_media_settings_cache';

export function getCachedMediaSettings(): MediaSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_MEDIA_SETTINGS,
        ...parsed,
        videoBackground: {
          ...DEFAULT_MEDIA_SETTINGS.videoBackground,
          ...(parsed.videoBackground || {}),
        },
        customImages: {
          ...DEFAULT_MEDIA_SETTINGS.customImages,
          ...(parsed.customImages || {}),
        },
      };
    }
  } catch (err) {
    console.warn('Error reading media settings cache:', err);
  }
  return DEFAULT_MEDIA_SETTINGS;
}

export function cacheMediaSettings(settings: MediaSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (err) {
    console.warn('Error saving media settings cache:', err);
  }
}

export async function fetchRemoteMediaSettings(): Promise<MediaSettings> {
  try {
    const docRef = doc(db, 'settings', 'media_branding');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data() as Partial<MediaSettings>;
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
    }
  } catch (err) {
    console.warn('Error fetching Firestore media settings:', err);
  }
  return getCachedMediaSettings();
}

export async function saveMediaSettings(settings: MediaSettings): Promise<void> {
  cacheMediaSettings(settings);
  try {
    const docRef = doc(db, 'settings', 'media_branding');
    await setDoc(docRef, settings, { merge: true });
  } catch (err) {
    console.warn('Firestore save failed, fallback cached locally:', err);
  }
}

export function subscribeMediaSettings(callback: (settings: MediaSettings) => void): () => void {
  // Call immediately with cache
  callback(getCachedMediaSettings());

  try {
    const docRef = doc(db, 'settings', 'media_branding');
    return onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<MediaSettings>;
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
          callback(merged);
        }
      },
      (err) => {
        console.warn('Subscription error for media settings:', err);
      }
    );
  } catch (err) {
    console.warn('Failed to setup Firestore snapshot listener:', err);
    return () => {};
  }
}
