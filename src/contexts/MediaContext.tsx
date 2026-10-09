import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  MediaSettings,
  DEFAULT_MEDIA_SETTINGS,
  subscribeMediaSettings,
  saveMediaSettings as persistMediaSettings,
  getCachedMediaSettings,
} from '../services/mediaSettingsService';

interface MediaContextType {
  settings: MediaSettings;
  updateSettings: (newSettings: Partial<MediaSettings>) => Promise<void>;
  updateVideoSettings: (videoSettings: Partial<MediaSettings['videoBackground']>) => Promise<void>;
  setFounderPhoto: (photoBase64OrUrl: string | null) => Promise<void>;
  setAgencyOfficePhoto: (photoBase64OrUrl: string | null) => Promise<void>;
}

const MediaContext = createContext<MediaContextType | undefined>(undefined);

export const MediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<MediaSettings>(getCachedMediaSettings);

  useEffect(() => {
    const unsubscribe = subscribeMediaSettings((newSettings) => {
      setSettings(newSettings);
    });
    return () => unsubscribe();
  }, []);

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
    await persistMediaSettings(updated);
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
    await persistMediaSettings(updated);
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
    await persistMediaSettings(updated);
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
    await persistMediaSettings(updated);
  };

  return (
    <MediaContext.Provider
      value={{
        settings,
        updateSettings,
        updateVideoSettings,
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
      setFounderPhoto: async () => {},
      setAgencyOfficePhoto: async () => {},
    };
  }
  return context;
};
