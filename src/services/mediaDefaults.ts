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
    poster: '/images/blog/seo-engineering.jpg',
    description:
      'Dynamic neural network with pulsing synaptic nodes, digital data pathways, and glowing electric blue intelligence vectors.',
  },
  {
    id: 'agency-dark-office',
    label: 'Modern International Digital Agency Office (Dark Navy & Screens)',
    url: '/videos/agency-dark-office.mp4',
    poster: '/images/blog/ux-conversion.jpg',
    description:
      'Cinematic digital marketing workplace with dark navy interior, soft electric blue reflections, Google Ads & Meta Ads analytics, and clean agency atmosphere.',
  },
  {
    id: 'agency-analytics-screens',
    label: 'High-Tech Performance Analytics (Electric Blue Glow)',
    url: '/videos/agency-analytics-screens.mp4',
    poster: '/images/blog/paid-search.jpg',
    description:
      'Dynamic data graph animations, campaign ROAS curves, digital marketing metrics, and subtle electric blue reflections.',
  },
  {
    id: 'agency-workspace',
    label: 'Futuristic Ad Operations & Engineering Workspace',
    url: '/videos/agency-workspace.mp4',
    poster: '/images/blog/erp-pos.jpg',
    description:
      'High-focus ad management, code deployment, and dark aesthetic MacBook workspace.',
  },
  {
    id: 'agency-mac-preview',
    label: 'MacBook Pro High-Tech Workstation & Analytics',
    url: '/videos/agency-mac-preview.mp4',
    poster: '/images/blog/real-estate.jpg',
    description:
      'High-definition developer workstation with screen analytics, Google & Meta dashboards.',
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
    updatedAt: 0,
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
  if (typeof window === 'undefined') return DEFAULT_MEDIA_SETTINGS;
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
  if (typeof window === 'undefined') return;
  try {
    const cacheSafe = { ...settings };
    if (
      cacheSafe.videoBackground?.videoUrl?.startsWith('data:') &&
      cacheSafe.videoBackground.videoUrl.length > 300000
    ) {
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

export function normalizeVideoUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  const gdriveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdriveMatch) {
    return `https://drive.google.com/uc?export=download&id=${gdriveMatch[1]}`;
  }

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
