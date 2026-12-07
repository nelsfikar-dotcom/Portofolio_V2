'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Stack, Paper, Chip, Button, Grid } from '@mui/material';
import TerminalIcon from '@mui/icons-material/Terminal';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import CodeIcon from '@mui/icons-material/Code';
import HeroCanvasWrapper from '@/components/canvas/HeroCanvasWrapper';
import InteractiveTerminal from '@/components/public/InteractiveTerminal';
import BoltIcon from '@mui/icons-material/Bolt';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LaunchIcon from '@mui/icons-material/Launch';
import { useExperience } from '@/context/ExperienceContext';
import { soundFx } from '@/lib/sound';

const ROLES = [
  'Full-Stack Software Engineer',
  'Next.js & TypeScript Architect',
  'Backend & Database Engineer',
  'Modern UI/UX Craftsman',
];

export function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ROLES[roleIndex];
    const speed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && displayed.length < currentWord.length) {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      } else if (!isDeleting && displayed.length === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      } else if (isDeleting && displayed.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <Typography
      sx={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: { xs: '1.05rem', md: '1.25rem' },
        fontWeight: 700,
        color: '#10B981',
        minHeight: '1.9rem',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {'> '}
      {displayed}
      <span className="typewriter-cursor" />
    </Typography>
  );
}

function FloatingTechBadgeIcon({ id }: { id: 'nextjs' | 'ts' | 'react' | 'prisma' }) {
  const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
  if (id === 'prisma') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path
          d="M19.8 16.5 13.2 3.1a1.1 1.1 0 0 0-1.95-.08L4.2 14.8a1.1 1.1 0 0 0 .35 1.48l5.8 3.9a1.5 1.5 0 0 0 1.38.17l7.32-2.38a1.1 1.1 0 0 0 .75-1.47Zm-8.2 1.85L13 5.9l4.9 10.1-6.3 2.35Z"
          fill="#34D399"
        />
      </svg>
    );
  }

  const urls: Record<'nextjs' | 'ts' | 'react', string> = {
    nextjs: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    ts: `${DEVICON_BASE}/typescript/typescript-original.svg`,
    react: `${DEVICON_BASE}/react/react-original.svg`,
  };

  return (
    <Box
      component="img"
      src={urls[id]}
      alt={id}
      sx={{ width: 15, height: 15, objectFit: 'contain', display: 'block' }}
    />
  );
}

const FLOATING_TECH_BADGES = [
  {
    id: 'nextjs' as const,
    label: 'Next.js',
    className: 'float-tech-1',
    hideOnMobile: false,
    sx: { top: -16, left: { xs: 14, sm: 22 } },
  },
  {
    id: 'ts' as const,
    label: 'TypeScript',
    className: 'float-tech-2',
    hideOnMobile: false,
    sx: { top: -18, right: { xs: 16, sm: 26 } },
  },
  {
    id: 'prisma' as const,
    label: 'Prisma ORM',
    className: 'float-tech-3',
    hideOnMobile: true,
    sx: { bottom: -16, left: 28 },
  },
  {
    id: 'react' as const,
    label: 'React 19',
    className: 'float-tech-4',
    hideOnMobile: true,
    sx: { bottom: -14, right: 30 },
  },
];

interface HeroDeveloperVisualProps {
  availabilityText?: string;
  availabilityColor?: string;
}

export default function HeroDeveloperVisual({
  availabilityText = 'AVAILABLE FOR FULL-STACK & ENGINEERING PROJECTS',
  availabilityColor = '#10B981',
}: HeroDeveloperVisualProps) {
  const { isRecruiterMode } = useExperience();
  const [viewMode, setViewMode] = useState<'terminal' | 'spec' | '3d' | 'recruiter'>('terminal');
  const [activeSpecTab, setActiveSpecTab] = useState<'profile' | 'architecture' | 'runtime'>('profile');

  useEffect(() => {
    if (isRecruiterMode) {
      setViewMode('recruiter');
    } else if (viewMode === 'recruiter') {
      setViewMode('terminal');
    }
  }, [isRecruiterMode]);

  return (
    <Box sx={{ position: 'relative', width: '100%', maxWidth: 580, mx: 'auto' }}>
      {/* Ambient Radial Glow */}
      <Box
        sx={{
          position: 'absolute',
          inset: -20,
          background:
            'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.16) 0%, rgba(6, 182, 212, 0.08) 45%, transparent 70%)',
          filter: 'blur(32px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Floating Tech Badges */}
      {FLOATING_TECH_BADGES.map((badge) => (
        <Box
          key={badge.id}
          className={badge.className}
          sx={{
            position: 'absolute',
            zIndex: 3,
            display: badge.hideOnMobile ? { xs: 'none', sm: 'inline-flex' } : 'inline-flex',
            alignItems: 'center',
            gap: 0.9,
            px: 1.5,
            py: 0.65,
            borderRadius: '999px',
            bgcolor: 'rgba(10, 14, 23, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            transition: 'all 0.25s ease',
            cursor: 'default',
            '&:hover': {
              borderColor: 'rgba(16, 185, 129, 0.45)',
              transform: 'translateY(-2px) scale(1.04)',
            },
            ...badge.sx,
          }}
        >
          <FloatingTechBadgeIcon id={badge.id} />
          <Typography
            sx={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#F8FAFC',
              letterSpacing: '0.02em',
            }}
          >
            {badge.label}
          </Typography>
        </Box>
      ))}

      {/* Outer Card Container */}
      <Paper
        elevation={0}
        sx={{
          position: 'relative',
          zIndex: 1,
          borderRadius: '18px',
          bgcolor: 'rgba(12, 16, 25, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Top Control Bar: View Switcher (Terminal / Spec / 3D Canvas) */}
        <Box
          sx={{
            px: 2,
            py: 1.1,
            bgcolor: 'rgba(22, 29, 43, 0.9)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            flexWrap: 'wrap',
          }}
        >
          <Stack direction="row" spacing={0.8} sx={{ alignItems: 'center' }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#EF4444' }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#F59E0B' }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#10B981' }} />
            <Typography
              sx={{
                ml: 1,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: '#64748B',
                display: { xs: 'none', sm: 'inline-block' },
              }}
            >
              dzulfikar.dev // console
            </Typography>
          </Stack>

          {/* Mode Switcher Buttons */}
          <Stack direction="row" spacing={0.6}>
            <Button
              size="small"
              onClick={() => {
                soundFx.playButtonClick();
                setViewMode('recruiter');
              }}
              startIcon={<BoltIcon sx={{ fontSize: 13 }} />}
              sx={{
                py: 0.35,
                px: 1.1,
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                bgcolor: viewMode === 'recruiter' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                color: viewMode === 'recruiter' ? '#F59E0B' : '#94A3B8',
                border:
                  viewMode === 'recruiter'
                    ? '1px solid rgba(245, 158, 11, 0.45)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                '&:hover': { color: '#F8FAFC' },
              }}
            >
              Recruiter
            </Button>

            <Button
              size="small"
              onClick={() => {
                soundFx.playButtonClick();
                setViewMode('terminal');
              }}
              startIcon={<TerminalIcon sx={{ fontSize: 13 }} />}
              sx={{
                py: 0.35,
                px: 1.1,
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                bgcolor: viewMode === 'terminal' ? 'rgba(16, 185, 129, 0.16)' : 'transparent',
                color: viewMode === 'terminal' ? '#34D399' : '#94A3B8',
                border:
                  viewMode === 'terminal'
                    ? '1px solid rgba(16, 185, 129, 0.4)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                '&:hover': { color: '#F8FAFC' },
              }}
            >
              Terminal
            </Button>

            <Button
              size="small"
              onClick={() => {
                soundFx.playButtonClick();
                setViewMode('spec');
              }}
              startIcon={<CodeIcon sx={{ fontSize: 13 }} />}
              sx={{
                py: 0.35,
                px: 1.1,
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                bgcolor: viewMode === 'spec' ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                color: viewMode === 'spec' ? '#38BDF8' : '#94A3B8',
                border:
                  viewMode === 'spec'
                    ? '1px solid rgba(56, 189, 248, 0.4)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                '&:hover': { color: '#F8FAFC' },
              }}
            >
              Spec
            </Button>

            <Button
              size="small"
              onClick={() => {
                soundFx.playButtonClick();
                setViewMode('3d');
              }}
              startIcon={<ViewInArIcon sx={{ fontSize: 13 }} />}
              sx={{
                py: 0.35,
                px: 1.1,
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                bgcolor: viewMode === '3d' ? 'rgba(212, 255, 0, 0.14)' : 'transparent',
                color: viewMode === '3d' ? '#D4FF00' : '#94A3B8',
                border:
                  viewMode === '3d'
                    ? '1px solid rgba(212, 255, 0, 0.4)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                '&:hover': { color: '#F8FAFC' },
              }}
            >
              3D
            </Button>
          </Stack>
        </Box>

        {/* View Mode 0: Recruiter Fast Dossier */}
        {viewMode === 'recruiter' && (
          <Box sx={{ p: { xs: 2.5, sm: 3 }, bgcolor: '#080C14', minHeight: 380 }}>
            {/* Header Status */}
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10B981', boxShadow: '0 0 10px #10B981' }} />
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#10B981', fontWeight: 700, letterSpacing: '0.05em' }}>
                CANDIDATE DOSSIER // HIGH-DENSITY BRIEF
              </Typography>
            </Stack>

            <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8FAFC', mb: 0.5, fontSize: '1.15rem' }}>
              Dzulfikar Tadah
            </Typography>
            <Typography sx={{ fontFamily: 'var(--font-mono)', color: '#38BDF8', fontSize: '0.8rem', mb: 2 }}>
              Fullstack Software Engineer & Next.js Architect
            </Typography>

            {/* Quick Spec Matrix */}
            <Box sx={{ p: 1.5, borderRadius: '10px', bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', mb: 2 }}>
              <Grid container spacing={1.5}>
                <Grid size={{ xs: 6 }}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PRIMARY TECH</Typography>
                  <Typography sx={{ fontSize: '0.78rem', color: '#E2E8F0', fontWeight: 600 }}>Next.js 16, TypeScript, React 19</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DATABASE & BACKEND</Typography>
                  <Typography sx={{ fontSize: '0.78rem', color: '#E2E8F0', fontWeight: 600 }}>PostgreSQL, Prisma, REST, Docker</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>WORK ARRANGEMENT</Typography>
                  <Typography sx={{ fontSize: '0.78rem', color: '#34D399', fontWeight: 600 }}>Full-Time / Remote / Hybrid</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVAILABILITY</Typography>
                  <Typography sx={{ fontSize: '0.78rem', color: '#F59E0B', fontWeight: 600 }}>Immediate Start Available</Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Core Competencies Checklist */}
            <Stack spacing={0.8} sx={{ mb: 2.5 }}>
              {[
                'Full lifecycle fullstack engineering with modular, production-ready TypeScript.',
                'Relational schema architecture with Prisma ORM, pooling & query optimization.',
                'Modern UI craftsmanship with 60fps animations, MUI, Tailwind & a11y focus.',
              ].map((text, i) => (
                <Stack key={i} direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 15, color: '#10B981', mt: 0.2 }} />
                  <Typography sx={{ fontSize: '0.74rem', color: '#94A3B8', lineHeight: 1.45 }}>{text}</Typography>
                </Stack>
              ))}
            </Stack>

            {/* Quick Action Buttons */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button
                component="a"
                href="/dzulfikar-tadah-cv.pdf"
                target="_blank"
                variant="contained"
                size="small"
                startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 16 }} />}
                sx={{
                  bgcolor: '#F59E0B',
                  color: '#06080D',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  '&:hover': { bgcolor: '#D97706' },
                }}
              >
                Download CV (PDF)
              </Button>
              <Button
                component="a"
                href="mailto:dzullfkar.t@gmail.com"
                variant="outlined"
                size="small"
                startIcon={<EmailOutlinedIcon sx={{ fontSize: 16 }} />}
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#E2E8F0',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  '&:hover': { borderColor: '#10B981', color: '#10B981' },
                }}
              >
                Direct Email
              </Button>
              <Button
                component="a"
                href="https://wa.me/6285705291761"
                target="_blank"
                variant="outlined"
                size="small"
                startIcon={<WhatsAppIcon sx={{ fontSize: 16 }} />}
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#34D399',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  '&:hover': { borderColor: '#34D399', bgcolor: 'rgba(52, 211, 153, 0.1)' },
                }}
              >
                WhatsApp
              </Button>
            </Stack>
          </Box>
        )}

        {/* View Mode 1: Interactive Terminal */}
        {viewMode === 'terminal' && (
          <InteractiveTerminal
            availabilityText={availabilityText}
            availabilityColor={availabilityColor}
          />
        )}

        {/* View Mode 2: 3D Canvas */}
        {viewMode === '3d' && (
          <Box sx={{ width: '100%', height: 380, bgcolor: '#080B12' }}>
            <HeroCanvasWrapper />
          </Box>
        )}

        {/* View Mode 3: Architecture & Blueprint Spec */}
        {viewMode === 'spec' && (
          <Box>
            {/* Sub-tabs for Spec */}
            <Box
              sx={{
                px: 2,
                py: 0.75,
                bgcolor: 'rgba(255, 255, 255, 0.02)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                gap: 0.5,
              }}
            >
              {[
                { id: 'profile' as const, label: 'engineer.ts', icon: <TerminalIcon sx={{ fontSize: 13 }} /> },
                { id: 'architecture' as const, label: 'stack.config', icon: <HubOutlinedIcon sx={{ fontSize: 13 }} /> },
                { id: 'runtime' as const, label: 'telemetry', icon: <SpeedOutlinedIcon sx={{ fontSize: 13 }} /> },
              ].map((tab) => {
                const isActive = activeSpecTab === tab.id;
                return (
                  <Box
                    key={tab.id}
                    onClick={() => setActiveSpecTab(tab.id)}
                    sx={{
                      px: 1.1,
                      py: 0.35,
                      borderRadius: '5px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? '#38BDF8' : '#94A3B8',
                      bgcolor: isActive ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                      border: isActive ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent',
                    }}
                  >
                    {tab.icon}
                    {tab.label}
                  </Box>
                );
              })}
            </Box>

            <Box sx={{ p: { xs: 2.5, md: 3 }, minHeight: 310 }}>
              {activeSpecTab === 'profile' && (
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: { xs: '0.74rem', sm: '0.78rem' },
                    lineHeight: 1.75,
                    color: '#94A3B8',
                    overflowX: 'auto',
                  }}
                >
                  <Typography component="span" sx={{ color: '#F43F5E', fontWeight: 600 }}>
                    import
                  </Typography>{' '}
                  {'{ FullStackEngineer, Systems }'}{' '}
                  <Typography component="span" sx={{ color: '#F43F5E', fontWeight: 600 }}>
                    from
                  </Typography>{' '}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;@dzulfikar/core&apos;
                  </Typography>
                  ;{'\n\n'}
                  <Typography component="span" sx={{ color: '#6366F1', fontWeight: 600 }}>
                    const
                  </Typography>{' '}
                  <Typography component="span" sx={{ color: '#F8FAFC', fontWeight: 700 }}>
                    engineer
                  </Typography>{' '}
                  : FullStackEngineer = {'{\n'}
                  {'  name: '}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;Dzulfikar Tadah&apos;
                  </Typography>
                  ,{'\n'}
                  {'  primaryStack: ['}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;TypeScript&apos;
                  </Typography>
                  ,{' '}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;Next.js 16&apos;
                  </Typography>
                  ,{' '}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;PostgreSQL&apos;
                  </Typography>
                  ],{'\n'}
                  {'  focus: ['}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;Modular Architecture&apos;
                  </Typography>
                  ,{' '}
                  <Typography component="span" sx={{ color: '#38BDF8' }}>
                    &apos;Prisma Data Layers&apos;
                  </Typography>
                  ],{'\n'}
                  {'  status: '}
                  <Typography component="span" sx={{ color: '#34D399', fontWeight: 600 }}>
                    &apos;Ready for Production&apos;
                  </Typography>
                  ,{'\n'}
                  {'};'}
                </Box>
              )}

              {activeSpecTab === 'architecture' && (
                <Stack spacing={1.5}>
                  {[
                    {
                      layer: '01 / PRESENTATION LAYER',
                      tech: 'Next.js 16 • React 19 • Tailwind v4 • MUI v9 • Three.js',
                      color: '#10B981',
                    },
                    {
                      layer: '02 / APPLICATION & API',
                      tech: 'Server Actions • REST API • Strict Zod/TS Contracts',
                      color: '#06B6D4',
                    },
                    {
                      layer: '03 / DATA & INFRASTRUCTURE',
                      tech: 'PostgreSQL • Prisma ORM • Neon Cloud • Linux CI/CD',
                      color: '#F59E0B',
                    },
                  ].map((row) => (
                    <Box
                      key={row.layer}
                      sx={{
                        p: 1.5,
                        borderRadius: '10px',
                        bgcolor: 'rgba(255, 255, 255, 0.025)',
                        borderLeft: `3px solid ${row.color}`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          color: row.color,
                          mb: 0.3,
                        }}
                      >
                        {row.layer}
                      </Typography>
                      <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#F8FAFC' }}>
                        {row.tech}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}

              {activeSpecTab === 'runtime' && (
                <Stack spacing={1.5}>
                  {[
                    { label: 'Type Safety & Schema Contracts', val: '100%', color: '#10B981' },
                    { label: 'Core Web Vitals / Performance', val: '99 / 100', color: '#06B6D4' },
                    { label: 'Modular Architecture Quality', val: 'Production Ready', color: '#F59E0B' },
                  ].map((metric) => (
                    <Box
                      key={metric.label}
                      sx={{
                        p: 1.5,
                        borderRadius: '10px',
                        bgcolor: 'rgba(255, 255, 255, 0.025)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                        <CheckCircleOutlineIcon sx={{ fontSize: 17, color: metric.color }} />
                        <Typography sx={{ fontSize: '0.82rem', color: '#E2E8F0', fontWeight: 600 }}>
                          {metric.label}
                        </Typography>
                      </Stack>
                      <Typography
                        sx={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          color: metric.color,
                        }}
                      >
                        {metric.val}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </Box>
        )}

        {/* Bottom Status Bar */}
        <Box
          sx={{
            px: 2.5,
            py: 1,
            bgcolor: 'rgba(8, 11, 17, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box
              className="pulse-indicator"
              sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: availabilityColor }}
            />
            <Typography
              sx={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: '#94A3B8',
              }}
            >
              {availabilityText}
            </Typography>
          </Stack>
          <Typography
            sx={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: '#10B981',
              fontWeight: 700,
            }}
          >
            UTF-8 // READY
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
