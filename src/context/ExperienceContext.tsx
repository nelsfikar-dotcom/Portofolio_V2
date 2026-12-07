'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { soundFx } from '@/lib/sound';

interface ExperienceContextType {
  isRecruiterMode: boolean;
  toggleRecruiterMode: () => void;
  isSoundEnabled: boolean;
  toggleSound: () => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
}

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [isRecruiterMode, setIsRecruiterMode] = useState<boolean>(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(false);
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  useEffect(() => {
    const savedRecruiter = localStorage.getItem('porto_recruiter_mode');
    if (savedRecruiter === 'true') {
      setIsRecruiterMode(true);
    }
    setIsSoundEnabled(soundFx.isEnabled());

    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Command Palette on Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleRecruiterMode = () => {
    setIsRecruiterMode((prev) => {
      const next = !prev;
      localStorage.setItem('porto_recruiter_mode', String(next));
      soundFx.playButtonClick();
      return next;
    });
  };

  const toggleSound = () => {
    const next = !isSoundEnabled;
    setIsSoundEnabled(next);
    soundFx.setEnabled(next);
  };

  return (
    <ExperienceContext.Provider
      value={{
        isRecruiterMode,
        toggleRecruiterMode,
        isSoundEnabled,
        toggleSound,
        isCommandPaletteOpen,
        setCommandPaletteOpen,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperience must be used within an ExperienceProvider');
  }
  return context;
}
