import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MediaSettings,
  DEFAULT_MEDIA_SETTINGS,
  getCachedMediaSettings,
} from '../services/mediaDefaults';
import { fetchMediaBrandingRest } from '../services/firestoreRest';

interface MediaContextType {
  settings: MediaSettings;
  updateSettings: (newSettings: Partial<MediaSettings>) => Promise<void>;
  updateVideoSettings: (videoSettings: Partial<MediaSettings['videoBackground']>) => Promise<void>;
  setCustomLogo: (logoBase64OrUrl: string | null) => Promise<void>;
  setFounderPhoto: (photoBase64OrUrl: string | null) => Promise<void>;
  setAgencyOfficePhoto: (photoBase64OrUrl: string | null) => Promise<void>;
}

const MediaContext = createContext<MediaContextType | undefined>(undefined);

export const MediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [settings, setSettings] = useState<MediaSettings>(getCachedMediaSettings);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let isCancelled = false;
    let unsubscribe: (() => void) | undefined;

    const isPriorityRoute = /^\/(admin|dashboard|about)/.test(location.pathname);

    if (isPriorityRoute) {
      import('../services/mediaSettingsService')
        .then(({ subscribeMediaSettings }) => {
          if (isCancelled) return;
          unsubscribe = subscribeMediaSettings((newSettings) => {
            if (!isCancelled) setSettings(newSettings);
          });
        })
        .catch(() => {});

      return () => {
        isCancelled = true;
        if (unsubscribe) unsubscribe();
      };
    }

    // On public marketing/blog routes, sync branding settings via tiny REST fetch after initial paint
    const timer = window.setTimeout(() => {
      fetchMediaBrandingRest()
        .then((remote) => {
          if (!isCancelled && remote) {
            setSettings(remote);
          }
        })
        .catch(() => {});
    }, 3500);

    return () => {
      isCancelled = true;
      window.clearTimeout(timer);
    };
  }, [location.pathname]);

  const persistRemote = async (updated: MediaSettings) => {
    const { saveMediaSettings } = await import('../services/mediaSettingsService');
    await saveMediaSettings(updated);
  };

  const updateSettings = async (partial: Partial<MediaSettings>) => {
    const updated: MediaSettings = {
      ...settings,
      ...partial,
      videoBackground: {
        ...settings.videoBackground,
        ...(partial.videoBackground || {}),
      },
      customImages: {
        ...settings.customImages,
        ...(partial.customImages || {}),
      },
    };
    setSettings(updated);
    await persistRemote(updated);
  };

  const updateVideoSettings = async (videoPartial: Partial<MediaSettings['videoBackground']>) => {
    const updated: MediaSettings = {
      ...settings,
      videoBackground: {
        ...settings.videoBackground,
        ...videoPartial,
      },
    };
    setSettings(updated);
    await persistRemote(updated);
  };

  const setCustomLogo = async (logo: string | null) => {
    const updated: MediaSettings = {
      ...settings,
      customImages: {
        ...settings.customImages,
        customLogo: logo,
      },
    };
    setSettings(updated);
    await persistRemote(updated);
  };

  const setFounderPhoto = async (photo: string | null) => {
    const updated: MediaSettings = {
      ...settings,
      customImages: {
        ...settings.customImages,
        founderPhoto: photo,
      },
    };
    setSettings(updated);
    await persistRemote(updated);
  };

  const setAgencyOfficePhoto = async (photo: string | null) => {
    const updated: MediaSettings = {
      ...settings,
      customImages: {
        ...settings.customImages,
        agencyOfficePhoto: photo,
      },
    };
    setSettings(updated);
    await persistRemote(updated);
  };

  return (
    <MediaContext.Provider
      value={{
        settings,
        updateSettings,
        updateVideoSettings,
        setCustomLogo,
        setFounderPhoto,
        setAgencyOfficePhoto,
      }}
    >
      {children}
    </MediaContext.Provider>
  );
};

export const useMedia = () => {
  const context = useContext(MediaContext);
  if (!context) {
    return {
      settings: DEFAULT_MEDIA_SETTINGS,
      updateSettings: async () => {},
      updateVideoSettings: async () => {},
      setCustomLogo: async () => {},
      setFounderPhoto: async () => {},
      setAgencyOfficePhoto: async () => {},
    };
  }
  return context;
};
