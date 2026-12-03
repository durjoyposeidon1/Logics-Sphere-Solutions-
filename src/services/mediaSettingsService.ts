import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { saveLocalVideoBlob, getLocalVideoBlob } from '../utils/videoStorage';
import {
  type MediaSettings,
  PRESET_BACKGROUND_VIDEOS,
  DEFAULT_MEDIA_SETTINGS,
  getCachedMediaSettings,
  cacheMediaSettings,
  normalizeVideoUrl,
} from './mediaDefaults';

export {
  type MediaSettings,
  PRESET_BACKGROUND_VIDEOS,
  DEFAULT_MEDIA_SETTINGS,
  getCachedMediaSettings,
  cacheMediaSettings,
  normalizeVideoUrl,
};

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
