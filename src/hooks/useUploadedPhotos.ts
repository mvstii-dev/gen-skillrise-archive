import { useEffect, useState } from 'react';

const STORAGE_KEY = 'pda_uploaded_slot_photos_v1';

type PhotoOverrideMap = Record<string, string>;

export function useUploadedPhotos() {
  const [overrides, setOverrides] = useState<PhotoOverrideMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PhotoOverrideMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [overrides]);

  const setPhotoForSlot = (slotId: string, file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setOverrides((prev) => ({ ...prev, [slotId]: reader.result as string }));
          resolve();
        } else {
          reject(new Error('Could not read file'));
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  };

  const clearPhotoForSlot = (slotId: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const resolveSrc = (slotId: string, fallbackSrc: string) => overrides[slotId] || fallbackSrc;

  return { overrides, resolveSrc, setPhotoForSlot, clearPhotoForSlot };
}
