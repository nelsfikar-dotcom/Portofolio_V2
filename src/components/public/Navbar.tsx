'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Container,
  Stack,
  Chip,
  Tooltip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import SearchIcon from '@mui/icons-material/Search';
import BoltIcon from '@mui/icons-material/Bolt';
import VolumeUpOutlinedIcon from '@mui/icons-material/VolumeUpOutlined';
import VolumeOffOutlinedIcon from '@mui/icons-material/VolumeOffOutlined';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useColorMode } from '@/theme/theme';
import { useExperience } from '@/context/ExperienceContext';
import { soundFx } from '@/lib/sound';

const navLinks = [
  { title: 'Home', path: '/' },
  { title: 'About', path: '/about' },
  { title: 'Projects', path: '/projects' },
  { title: 'Skills', path: '/skills' },
  { title: 'Experience', path: '/experience' },
  { title: 'Journal', path: '/journal' },
  { title: 'Uses', path: '/uses' },
  { title: 'Changelog', path: '/changelog' },
  { title: 'Contact', path: '/contact' },
];

const subscribeToMount = () => () => undefined;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasMounted = useSyncExternalStore(subscribeToMount, () => true, () => false);
  const { mode, toggleColorMode } = useColorMode();
  const {
    isRecruiterMode,
    toggleRecruiterMode,
    isSoundEnabled,
    toggleSound,
    setCommandPaletteOpen,
  } = useExperience();

  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const recruiterMode = hasMounted && isRecruiterMode;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const handleDrawerToggle = () => {
    soundFx.playButtonClick();
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          zIndex: 1100,
          bgcolor: 'var(--navbar-bg)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-card)',
          color: 'var(--text-main)',
        }}
      >
        {/* Thin Scroll Progress Indicator */}
        <Box
          component={motion.div}
          style={{ scaleX, transformOrigin: '0% 50%' }}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, #10B981 0%, #06B6D4 100%)',
            zIndex: 1200,
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 64, md: 74 }, gap: 1 }}>
            {/* Left Brand Emblem with Profile Photo */}
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }} onClick={() => soundFx.playButtonClick()}>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: 'center',
                  '&:hover .navbar-avatar-img': {
                    transform: 'scale(1.08)',
                  },
                  '&:hover .navbar-avatar-box': {
                    borderColor: 'primary.main',
                    boxShadow: '0 0 16px rgba(16, 185, 129, 0.4)',
                  },
                }}
              >
                <Box
                  className="navbar-avatar-box"
                  sx={{
                    position: 'relative',
                    width: 38,
                    height: 38,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1.5px solid rgba(16, 185, 129, 0.45)',
                    bgcolor: '#0a0f18',
                    transition: 'all 0.25s ease',
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/me1.png"
                    alt="Dzulfikar Tadah"
                    fill
                    sizes="38px"
                    className="navbar-avatar-img"
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                      transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </Box>
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.96rem',
                      color: 'var(--text-main)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.15,
                    }}
                  >
                    Dzulfikar Tadah
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      color: 'primary.main',
                      fontWeight: 600,
                    }}
                  >
                    @NelsFikar // ENGINEER
                  </Typography>
                </Box>
              </Stack>
            </Link>

            {/* Center Navigation Links (Desktop) */}
            {!isMobile && (
              <Stack direction="row" spacing={0.3} sx={{ alignItems: 'center' }}>
                {navLinks.map((link) => {
                  const isActive =
                    link.path === '/' ? pathname === '/' : pathname.startsWith(link.path);
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      style={{ textDecoration: 'none' }}
                      onClick={() => soundFx.playButtonClick()}
                    >
                      <Box
                        sx={{
                          px: 1.4,
                          py: 0.75,
                          borderRadius: '8px',
                          position: 'relative',
                          color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                          bgcolor: isActive ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                          fontWeight: isActive ? 700 : 500,
                          fontSize: '0.82rem',
                          transition: 'all 0.18s ease',
                          '&:hover': {
                            color: 'var(--text-main)',
                            bgcolor: isActive
                              ? 'rgba(16, 185, 129, 0.16)'
                              : 'var(--surface-subtle)',
                          },
                        }}
                      >
                        {link.title}
                        {isActive && (
                          <Box
                            sx={{
                              position: 'absolute',
                              bottom: 2,
                              left: '25%',
                              right: '25%',
                              height: 2,
                              borderRadius: 2,
                              bgcolor: '#10B981',
                            }}
                          />
                        )}
                      </Box>
                    </Link>
                  );
                })}
              </Stack>
            )}

            {/* Right Action Controls */}
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              {/* Recruiter Mode Toggle Button */}
              <Tooltip title={recruiterMode ? "Click to return to Interactive 3D Mode" : "Click to switch to fast, ultra-clean Recruiter Mode"}>
                <Button
                  size="small"
                  onClick={toggleRecruiterMode}
                  startIcon={<BoltIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    px: { xs: 1.2, sm: 1.6 },
                    py: 0.5,
                    borderRadius: '8px',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono), monospace',
                    fontWeight: 700,
                    textTransform: 'none',
                    bgcolor: recruiterMode ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                    color: recruiterMode ? '#F59E0B' : '#94A3B8',
                    border: '1px solid',
                    borderColor: recruiterMode ? 'rgba(245, 158, 11, 0.45)' : 'rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      bgcolor: recruiterMode ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                      borderColor: '#F59E0B',
                      color: '#F59E0B',
                    },
                  }}
                >
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    {recruiterMode ? 'Recruiter: ON' : 'Recruiter Mode'}
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    {recruiterMode ? 'HR ON' : 'HR'}
                  </Box>
                </Button>
              </Tooltip>

              {/* Command Palette Trigger Button (Ctrl + K) */}
              <Tooltip title="Open Command Palette (Ctrl+K)">
                <Button
                  size="small"
                  onClick={() => {
                    soundFx.playButtonClick();
                    setCommandPaletteOpen(true);
                  }}
                  startIcon={<SearchIcon sx={{ fontSize: 14 }} />}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    px: 1.2,
                    py: 0.45,
                    borderRadius: '8px',
                    fontSize: '0.7rem',
                    fontFamily: 'var(--font-mono), monospace',
                    color: '#94A3B8',
                    bgcolor: 'var(--surface-subtle)',
                    border: '1px solid var(--border-card)',
                    '&:hover': {
                      borderColor: '#10B981',
                      color: '#34D399',
                    },
                  }}
                >
                  Search
                  <Chip
                    label="⌘K"
                    size="small"
                    sx={{
                      ml: 0.8,
                      height: 18,
                      fontSize: '0.62rem',
                      fontFamily: 'var(--font-mono), monospace',
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                      color: 'inherit',
                      borderRadius: '4px',
                    }}
                  />
                </Button>
              </Tooltip>

              {/* Sound Toggle Button */}
              <Tooltip title={isSoundEnabled ? "Disable tactile sounds" : "Enable tactile sound effects"}>
                <IconButton
                  onClick={toggleSound}
                  size="small"
                  aria-label="Toggle Sound"
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    border: '1px solid var(--border-card)',
                    bgcolor: 'var(--surface-subtle)',
                    color: isSoundEnabled ? '#10B981' : '#94A3B8',
                    '&:hover': {
                      borderColor: '#10B981',
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                    },
                  }}
                >
                  {isSoundEnabled ? (
                    <VolumeUpOutlinedIcon sx={{ fontSize: 17 }} />
                  ) : (
                    <VolumeOffOutlinedIcon sx={{ fontSize: 17 }} />
                  )}
                </IconButton>
              </Tooltip>

              {/* Theme Mode Toggle */}
              <Tooltip title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
                <IconButton
                  onClick={() => {
                    soundFx.playButtonClick();
                    toggleColorMode();
                  }}
                  size="small"
                  aria-label="Toggle Light/Dark Mode"
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    border: '1px solid var(--border-card)',
                    bgcolor: 'var(--surface-subtle)',
                    color: mode === 'dark' ? '#FBBF24' : '#0284C7',
                    '&:hover': {
                      borderColor: '#10B981',
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      transform: 'rotate(15deg)',
                    },
                  }}
                >
                  {mode === 'dark' ? (
                    <LightModeOutlinedIcon sx={{ fontSize: 17 }} />
                  ) : (
                    <DarkModeOutlinedIcon sx={{ fontSize: 17 }} />
                  )}
                </IconButton>
              </Tooltip>

              {/* Mobile Menu Icon */}
              {isMobile && (
                <IconButton
                  onClick={handleDrawerToggle}
                  aria-label="Open navigation"
                  size="small"
                  sx={{
                    color: 'var(--text-main)',
                    border: '1px solid var(--border-card)',
                    borderRadius: '8px',
                    width: 36,
                    height: 36,
                  }}
                >
                  <MenuIcon fontSize="small" />
                </IconButton>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              bgcolor: 'var(--surface-card)',
              color: 'var(--text-main)',
              borderLeft: '1px solid var(--border-card)',
              p: 2.5,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#10B981', fontFamily: 'var(--font-mono)' }}>
            NAVIGATION
          </Typography>
          <IconButton onClick={handleDrawerToggle} size="small" sx={{ color: 'var(--text-muted)' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<SearchIcon />}
          onClick={() => {
            handleDrawerToggle();
            setCommandPaletteOpen(true);
          }}
          sx={{
            mb: 2.5,
            py: 0.8,
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            borderColor: 'var(--border-card)',
            color: 'var(--text-muted)',
            justifyContent: 'space-between',
          }}
        >
          Quick Command
          <Chip label="⌘K" size="small" sx={{ height: 18, fontSize: '0.62rem' }} />
        </Button>

        <List disablePadding>
          {navLinks.map((link) => {
            const isActive =
              link.path === '/' ? pathname === '/' : pathname.startsWith(link.path);
            return (
              <ListItem key={link.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={link.path}
                  onClick={handleDrawerToggle}
                  sx={{
                    borderRadius: '8px',
                    py: 1,
                    px: 1.5,
                    bgcolor: isActive ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                    color: isActive ? '#10B981' : 'var(--text-main)',
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography sx={{ fontSize: '0.9rem', fontWeight: isActive ? 700 : 500 }}>
                        {link.title}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
