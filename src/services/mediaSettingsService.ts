import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { saveLocalVideoBlob, getLocalVideoBlob } from '../utils/videoStorage';

export interface MediaSettings {
  videoBackground: {
    enabled: boolean;
    videoUrl: string;
    posterUrl?: string;
    overlayOpacity: number; // 0.4 to 0.95
    blur: number; // 0 to 5
    title?: string;
    videoType?: 'preset' | 'url' | 'cloud_upload';
    chunkCount?: number;
    mimeType?: string;
    updatedAt?: number;
  };
  customImages: {
    customLogo: string | null;
    founderPhoto: string | null;
    agencyOfficePhoto: string | null;
    agencyTeamPhoto: string | null;
  };
}

export const PRESET_BACKGROUND_VIDEOS = [
  {
    id: 'neural-network',
    label: 'AI Neural Network & Synaptic Nexus (Electric Cyan & Navy)',
    url: '/videos/neural-network.mp4',
    poster: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80',
    description: 'Dynamic neural network with pulsing synaptic nodes, digital data pathways, and glowing electric blue intelligence vectors.',
  },
  {
    id: 'agency-dark-office',
    label: 'Modern International Digital Agency Office (Dark Navy & Screens)',
    url: '/videos/agency-dark-office.mp4',
    poster: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
    description: 'Cinematic digital marketing workplace with dark navy interior, soft electric blue reflections, Google Ads & Meta Ads analytics, and clean agency atmosphere.',
  },
  {
    id: 'agency-analytics-screens',
    label: 'High-Tech Performance Analytics (Electric Blue Glow)',
    url: '/videos/agency-analytics-screens.mp4',
    poster: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80',
    description: 'Dynamic data graph animations, campaign ROAS curves, digital marketing metrics, and subtle electric blue reflections.',
  },
  {
    id: 'agency-workspace',
    label: 'Futuristic Ad Operations & Engineering Workspace',
    url: '/videos/agency-workspace.mp4',
    poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80',
    description: 'High-focus ad management, code deployment, and dark aesthetic MacBook workspace.',
  },
  {
    id: 'agency-mac-preview',
    label: 'MacBook Pro High-Tech Workstation & Analytics',
    url: '/videos/agency-mac-preview.mp4',
    poster: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=80',
    description: 'High-definition developer workstation with screen analytics, Google & Meta dashboards.',
  },
];

export const DEFAULT_MEDIA_SETTINGS: MediaSettings = {
  videoBackground: {
    enabled: true,
    videoUrl: PRESET_BACKGROUND_VIDEOS[0].url,
    posterUrl: PRESET_BACKGROUND_VIDEOS[0].poster,
    overlayOpacity: 0.32,
    blur: 0,
    title: PRESET_BACKGROUND_VIDEOS[0].label,
    videoType: 'preset',
    updatedAt: Date.now(),
  },
  customImages: {
    customLogo: null,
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
    const cacheSafe = { ...settings };
    // Avoid filling up localStorage's 5MB quota with raw video strings
    if (cacheSafe.videoBackground?.videoUrl?.startsWith('data:') && cacheSafe.videoBackground.videoUrl.length > 300000) {
      cacheSafe.videoBackground = {
        ...cacheSafe.videoBackground,
        videoUrl: 'cloud_chunked_video',
      };
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cacheSafe));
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

/**
 * Uploads a user video file to Firestore via subcollection chunks.
 * This guarantees the video is stored in Google Firebase Cloud Firestore
 * and syncs across all devices, mobile phones, and browsers!
 */
export async function uploadVideoFileToCloud(
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ videoUrl: string; chunkCount: number; updatedAt: number }> {
  const CHUNK_SIZE = 450 * 1024; // 450KB per chunk to stay safely below Firestore 1MB doc limit
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  
  // Convert binary buffer to binary string for base64 encoding
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64Data = btoa(binary);

  const totalLength = base64Data.length;
  const chunkCount = Math.ceil(totalLength / CHUNK_SIZE);
  const updatedAt = Date.now();

  if (onProgress) onProgress(10);

  // Write chunks to subcollection
  for (let i = 0; i < chunkCount; i++) {
    const start = i * CHUNK_SIZE;
    const end = Math.min(start + CHUNK_SIZE, totalLength);
    const chunkStr = base64Data.substring(start, end);

    const chunkDocRef = doc(db, 'settings', 'media_branding', 'video_chunks', `chunk_${i}`);
    await setDoc(chunkDocRef, {
      index: i,
      data: chunkStr,
      updatedAt,
    });

    if (onProgress) {
      const pct = Math.round(10 + ((i + 1) / chunkCount) * 85);
      onProgress(pct);
    }
  }

  // Also cache locally in IndexedDB so the uploader doesn't have to re-fetch
  try {
    await saveLocalVideoBlob('cached_cloud_video', new Blob([buffer], { type: file.type || 'video/mp4' }));
    localStorage.setItem('cached_cloud_video_updated', String(updatedAt));
  } catch (e) {
    console.warn('Could not cache video to local IndexedDB:', e);
  }

  if (onProgress) onProgress(100);

  return {
    videoUrl: 'cloud_chunked_video',
    chunkCount,
    updatedAt,
  };
}

/**
 * Loads the cloud chunked video from Firestore (or local IndexedDB cache)
 * and returns a playable Blob URL.
 */
export async function loadCloudVideoBlobUrl(
  chunkCount: number,
  updatedAt: number,
  mimeType = 'video/mp4'
): Promise<string | null> {
  // Check local IndexedDB cache first
  const cachedStamp = localStorage.getItem('cached_cloud_video_updated');
  if (cachedStamp && Number(cachedStamp) === updatedAt) {
    const cachedBlob = await getLocalVideoBlob('cached_cloud_video');
    if (cachedBlob && cachedBlob.size > 0) {
      return URL.createObjectURL(cachedBlob);
    }
  }

  // Otherwise, fetch all chunks from Firestore
  try {
    let fullBase64 = '';
    for (let i = 0; i < chunkCount; i++) {
      const chunkDocRef = doc(db, 'settings', 'media_branding', 'video_chunks', `chunk_${i}`);
      const snap = await getDoc(chunkDocRef);
      if (snap.exists()) {
        const data = snap.data();
        fullBase64 += data.data || '';
      } else {
        console.warn(`Missing video chunk ${i}`);
        return null;
      }
    }

    // Convert full base64 back to binary Blob
    const binary = atob(fullBase64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });

    // Cache in IndexedDB for subsequent visits
    try {
      await saveLocalVideoBlob('cached_cloud_video', blob);
      localStorage.setItem('cached_cloud_video_updated', String(updatedAt));
    } catch (e) {
      console.warn('Could not cache downloaded video:', e);
    }

    return URL.createObjectURL(blob);
  } catch (err) {
    console.error('Failed to load cloud chunked video:', err);
    return null;
  }
}

/**
 * Saves media settings to Firestore safely.
 */
export async function saveMediaSettings(settings: MediaSettings): Promise<void> {
  cacheMediaSettings(settings);

  // Prepare Firestore payload
  const firestorePayload = { ...settings };

  // Guard against Firestore 1MB document limit for the main doc
  if (
    firestorePayload.videoBackground?.videoUrl?.startsWith('data:') &&
    firestorePayload.videoBackground.videoUrl.length > 500000
  ) {
    firestorePayload.videoBackground = {
      ...firestorePayload.videoBackground,
      videoUrl: 'cloud_chunked_video',
    };
  }

  try {
    const docRef = doc(db, 'settings', 'media_branding');
    await setDoc(docRef, firestorePayload, { merge: true });
    console.log('Media settings successfully saved to Google Firebase Firestore!');
  } catch (err) {
    console.error('Firestore save failed:', err);
    throw err;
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
          const currentLocal = getCachedMediaSettings();

          const merged: MediaSettings = {
            ...DEFAULT_MEDIA_SETTINGS,
            ...data,
            videoBackground: {
              ...DEFAULT_MEDIA_SETTINGS.videoBackground,
              ...(data.videoBackground || {}),
              videoUrl: data.videoBackground?.videoUrl || currentLocal.videoBackground.videoUrl || PRESET_BACKGROUND_VIDEOS[0].url,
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

/**
 * Normalizes Google Drive, Dropbox, or YouTube share links to direct streaming MP4 links
 */
export function normalizeVideoUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  // Google Drive: https://drive.google.com/file/d/ID/view?usp=sharing
  const gdriveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveMatch) {
    return `https://drive.google.com/uc?export=download&id=${gdriveMatch[1]}`;
  }

  // Dropbox: dl=0 -> raw=1
  if (trimmed.includes('dropbox.com')) {
    if (trimmed.includes('dl=0')) {
      return trimmed.replace('dl=0', 'raw=1');
    }
    if (!trimmed.includes('raw=1')) {
      return trimmed + (trimmed.includes('?') ? '&raw=1' : '?raw=1');
    }
  }

  return trimmed;
}
