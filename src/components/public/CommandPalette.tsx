'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  Box,
  Typography,
  InputBase,
  Stack,
  Chip,
  IconButton,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ComputerOutlinedIcon from '@mui/icons-material/ComputerOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import VolumeUpOutlinedIcon from '@mui/icons-material/VolumeUpOutlined';
import VolumeOffOutlinedIcon from '@mui/icons-material/VolumeOffOutlined';
import TerminalOutlinedIcon from '@mui/icons-material/TerminalOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { useExperience } from '@/context/ExperienceContext';
import { soundFx } from '@/lib/sound';

interface PaletteItem {
  id: string;
  title: string;
  category: 'ACTIONS' | 'NAVIGATION' | 'EXTERNAL';
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    isRecruiterMode,
    toggleRecruiterMode,
    isSoundEnabled,
    toggleSound,
  } = useExperience();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setCommandPaletteOpen(false);
    setQuery('');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('dzullfkar.t@gmail.com');
    setCopiedToast(true);
    soundFx.playChime();
    setTimeout(() => {
      setCopiedToast(false);
      handleClose();
    }, 1200);
  };

  const items: PaletteItem[] = [
    // Actions
    {
      id: 'recruiter-mode',
      title: isRecruiterMode ? 'Switch to Immersive Experience Mode' : 'Switch to Recruiter / Fast Mode',
      category: 'ACTIONS',
      badge: isRecruiterMode ? 'ACTIVE' : 'TOGGLE',
      icon: <BoltOutlinedIcon sx={{ fontSize: 18, color: '#F59E0B' }} />,
      action: () => {
        toggleRecruiterMode();
        handleClose();
      },
    },
    {
      id: 'toggle-sound',
      title: isSoundEnabled ? 'Disable Tactile Sound Effects' : 'Enable Tactile Sound Effects',
      category: 'ACTIONS',
      badge: isSoundEnabled ? 'ON' : 'OFF',
      icon: isSoundEnabled ? (
        <VolumeUpOutlinedIcon sx={{ fontSize: 18, color: '#10B981' }} />
      ) : (
        <VolumeOffOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
      ),
      action: () => {
        toggleSound();
        handleClose();
      },
    },
    {
      id: 'copy-email',
      title: copiedToast ? '✓ Email Copied to Clipboard!' : 'Copy Public Email (dzullfkar.t@gmail.com)',
      category: 'ACTIONS',
      badge: 'CLIPBOARD',
      icon: <ContentCopyIcon sx={{ fontSize: 18, color: '#38BDF8' }} />,
      action: copyEmail,
    },
    {
      id: 'download-cv',
      title: 'Download Curriculum Vitae (PDF)',
      category: 'ACTIONS',
      badge: 'RESUME',
      icon: <FileDownloadOutlinedIcon sx={{ fontSize: 18, color: '#A855F7' }} />,
      action: () => {
        window.open('/dzulfikar-tadah-cv.pdf', '_blank');
        handleClose();
      },
    },
    {
      id: 'open-terminal',
      title: 'Jump to Interactive Terminal (dzulfikar-cli)',
      category: 'ACTIONS',
      badge: 'CONSOLE',
      icon: <TerminalOutlinedIcon sx={{ fontSize: 18, color: '#10B981' }} />,
      action: () => {
        router.push('/#terminal');
        handleClose();
      },
    },

    // Navigation
    {
      id: 'nav-home',
      title: 'Home / Hero Overview',
      category: 'NAVIGATION',
      icon: <HomeOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/');
        handleClose();
      },
    },
    {
      id: 'nav-projects',
      title: 'Projects & Deep Case Studies',
      category: 'NAVIGATION',
      badge: 'PORTFOLIO',
      icon: <FolderOpenOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/projects');
        handleClose();
      },
    },
    {
      id: 'nav-about',
      title: 'About / Biography & Values',
      category: 'NAVIGATION',
      icon: <PersonOutlineOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/about');
        handleClose();
      },
    },
    {
      id: 'nav-experience',
      title: 'Developer Journey & Experience Timeline',
      category: 'NAVIGATION',
      icon: <TimelineOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/experience');
        handleClose();
      },
    },
    {
      id: 'nav-skills',
      title: 'Interactive Tech Stack Explorer',
      category: 'NAVIGATION',
      icon: <CodeOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/skills');
        handleClose();
      },
    },
    {
      id: 'nav-journal',
      title: 'Engineering Journal & Articles',
      category: 'NAVIGATION',
      icon: <ArticleOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/journal');
        handleClose();
      },
    },
    {
      id: 'nav-uses',
      title: 'Tech Setup, Hardware & Gear (/uses)',
      category: 'NAVIGATION',
      badge: 'GEAR',
      icon: <ComputerOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/uses');
        handleClose();
      },
    },
    {
      id: 'nav-changelog',
      title: 'Public Shipping Changelog (/changelog)',
      category: 'NAVIGATION',
      badge: 'RELEASES',
      icon: <HistoryOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/changelog');
        handleClose();
      },
    },
    {
      id: 'nav-contact',
      title: 'Contact & Collaboration Inquiry',
      category: 'NAVIGATION',
      icon: <MailOutlineOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />,
      action: () => {
        router.push('/contact');
        handleClose();
      },
    },

    // External
    {
      id: 'ext-github',
      title: 'GitHub Profile (@nelsfikar-dotcom)',
      category: 'EXTERNAL',
      badge: 'EXTERNAL',
      icon: <GitHubIcon sx={{ fontSize: 18, color: '#E2E8F0' }} />,
      action: () => {
        window.open('https://github.com/nelsfikar-dotcom', '_blank');
        handleClose();
      },
    },
    {
      id: 'ext-linkedin',
      title: 'LinkedIn Profile (Dzulfikar Tadah)',
      category: 'EXTERNAL',
      badge: 'EXTERNAL',
      icon: <LinkedInIcon sx={{ fontSize: 18, color: '#38BDF8' }} />,
      action: () => {
        window.open('https://www.linkedin.com/in/dzulfikar-tadah-b52619426', '_blank');
        handleClose();
      },
    },
  ];

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    (item.badge && item.badge.toLowerCase().includes(query.toLowerCase())) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
      soundFx.playKeyClick();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
      soundFx.playKeyClick();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        soundFx.playButtonClick();
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      handleClose();
    }
  };

  return (
    <Dialog
      open={isCommandPaletteOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            bgcolor: 'rgba(12, 16, 25, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '16px',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
            overflow: 'hidden',
            m: 2,
          },
        },
      }}
    >
      {/* Search Header Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.5,
          py: 2,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <SearchIcon sx={{ color: '#10B981', fontSize: 22 }} />
        <InputBase
          autoFocus
          inputRef={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            soundFx.playKeyClick();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Type a command or search (e.g. 'project', 'resume', 'email')..."
          sx={{
            flex: 1,
            color: '#F8FAFC',
            fontFamily: 'var(--font-mono), monospace',
            fontSize: '0.92rem',
            '& input::placeholder': {
              color: '#64748B',
              opacity: 1,
            },
          }}
        />
        <Chip
          label="ESC"
          size="small"
          onClick={handleClose}
          sx={{
            height: 22,
            fontSize: '0.65rem',
            fontFamily: 'var(--font-mono), monospace',
            color: '#94A3B8',
            bgcolor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            cursor: 'pointer',
          }}
        />
      </Box>

      {/* Results List */}
      <Box sx={{ maxHeight: 380, overflowY: 'auto', p: 1.5 }}>
        {filteredItems.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <Typography sx={{ color: '#64748B', fontSize: '0.88rem' }}>
              No commands or pages found for &quot;{query}&quot;
            </Typography>
          </Box>
        ) : (
          <Stack spacing={0.5}>
            {filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <Box
                  key={item.id}
                  onClick={() => {
                    soundFx.playButtonClick();
                    item.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 1.8,
                    py: 1.2,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    bgcolor: isSelected ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                    border: '1px solid',
                    borderColor: isSelected ? 'rgba(16, 185, 129, 0.35)' : 'transparent',
                  }}
                >
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>{item.icon}</Box>
                    <Typography
                      sx={{
                        fontSize: '0.85rem',
                        fontWeight: isSelected ? 600 : 400,
                        color: isSelected ? '#34D399' : '#E2E8F0',
                        fontFamily: item.category === 'ACTIONS' ? 'var(--font-mono), monospace' : 'inherit',
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    {item.badge && (
                      <Chip
                        label={item.badge}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.62rem',
                          fontFamily: 'var(--font-mono), monospace',
                          color: isSelected ? '#10B981' : '#64748B',
                          bgcolor: isSelected ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                        }}
                      />
                    )}
                    {isSelected && (
                      <Typography
                        sx={{
                          fontFamily: 'var(--font-mono), monospace',
                          fontSize: '0.65rem',
                          color: '#10B981',
                        }}
                      >
                        [↵]
                      </Typography>
                    )}
                  </Stack>
                </Box>
              );
            })}
          </Stack>
        )}
      </Box>

      {/* Footer Instructions */}
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.06)' }} />
      <Box
        sx={{
          px: 2.5,
          py: 1.2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: 'rgba(6, 8, 13, 0.6)',
        }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography sx={{ fontSize: '0.68rem', color: '#64748B', fontFamily: 'var(--font-mono), monospace' }}>
            ↑↓ Navigate
          </Typography>
          <Typography sx={{ fontSize: '0.68rem', color: '#64748B', fontFamily: 'var(--font-mono), monospace' }}>
            ↵ Execute
          </Typography>
          <Typography sx={{ fontSize: '0.68rem', color: '#64748B', fontFamily: 'var(--font-mono), monospace' }}>
            Esc Exit
          </Typography>
        </Stack>

        <Typography sx={{ fontSize: '0.68rem', color: '#10B981', fontFamily: 'var(--font-mono), monospace' }}>
          dzulfikar.dev // console
        </Typography>
      </Box>
    </Dialog>
  );
}
