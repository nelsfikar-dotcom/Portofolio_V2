import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  Chip,
  Divider,
} from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import CollaborationSection from '@/components/public/CollaborationSection';

export const metadata = {
  title: 'Changelog & Releases',
  description:
    'Public shipping changelog detailing new features, system enhancements, and architectural iterations in porto_v2.',
};

interface ReleaseLog {
  version: string;
  date: string;
  title: string;
  summary: string;
  badge: 'MAJOR' | 'FEATURE' | 'ENHANCEMENT';
  accentColor: string;
  changes: {
    type: 'FEATURE' | 'PERFORMANCE' | 'UX' | 'DATABASE' | 'SECURITY';
    text: string;
  }[];
}

const RELEASES: ReleaseLog[] = [
  {
    version: 'v2.2.0',
    date: 'November 2026',
    title: 'Command Palette, Recruiter Mode & SEO CMS Engine',
    summary:
      'Elevated power-user interactions with a global Command Palette (Ctrl+K), one-click Recruiter Mode switcher for fast HR scanning, procedural Web Audio tactile sound synthesis, and an in-house SEO & OpenGraph management module.',
    badge: 'FEATURE',
    accentColor: '#10B981',
    changes: [
      {
        type: 'UX',
        text: 'Introduced Global Command Palette (Ctrl+K / Cmd+K) with keyboard navigation, fuzzy search, and instant actions.',
      },
      {
        type: 'FEATURE',
        text: 'Added Recruiter / Fast Mode switcher allowing hiring managers to bypass intensive 3D/terminal visuals for a high-density candidate dossier.',
      },
      {
        type: 'UX',
        text: 'Procedural Web Audio API sound synthesis providing tactile keypress and button click feedback with mute persistence.',
      },
      {
        type: 'DATABASE',
        text: 'Built SEO & OpenGraph Manager in Admin CMS with real-time Google search and social card previews.',
      },
      {
        type: 'PERFORMANCE',
        text: 'Implemented resilient fail-safe data fetching across all public pages to gracefully absorb serverless PostgreSQL cold-starts without crashing.',
      },
      {
        type: 'FEATURE',
        text: 'Launched dedicated Developer Arsenal & Hardware Setup page (/uses) and Public Shipping Changelog (/changelog).',
      },
    ],
  },
  {
    version: 'v2.1.0',
    date: 'November 2026',
    title: 'Interactive CLI Terminal & Tech Stack Filtering',
    summary:
      'Transformed the hero experience into a simulated bash terminal with command history and introduced the Interactive Tech Stack Explorer.',
    badge: 'FEATURE',
    accentColor: '#38BDF8',
    changes: [
      {
        type: 'FEATURE',
        text: 'Integrated dzulfikar-cli simulated terminal supporting Tab autocomplete, arrow navigation, and real-time execution.',
      },
      {
        type: 'UX',
        text: 'Interactive Tech Stack Explorer enabling visitors to click any skill badge to dynamically filter related production projects.',
      },
      {
        type: 'FEATURE',
        text: 'Upgraded career experience page into a multi-category Developer Journey Timeline (Work, Milestones, Education).',
      },
      {
        type: 'DATABASE',
        text: 'Integrated Media Library manager in Admin CMS with drag-and-drop asset uploads and clipboard URL generator.',
      },
    ],
  },
  {
    version: 'v2.0.0',
    date: 'October 2026',
    title: 'Core Architecture Rewrite (Next.js 16 + React 19)',
    summary:
      'Full architectural migration to Next.js 16 App Router, React 19 Server Components, Material UI v9, and PostgreSQL with Prisma ORM.',
    badge: 'MAJOR',
    accentColor: '#F59E0B',
    changes: [
      {
        type: 'ARCH' as any,
        text: 'Rebuilt codebase on Next.js 16 (Turbopack) with strict React Server Components and Zero Layout Shift.',
      },
      {
        type: 'DATABASE',
        text: 'Implemented PostgreSQL relational database schema with Prisma ORM and Neon connection pooler.',
      },
      {
        type: 'SECURITY',
        text: 'Server-side session authentication with password hashing (bcryptjs) for headless Admin CMS dashboard.',
      },
      {
        type: 'UX',
        text: 'Cyber-Architectural dark aesthetic styling with fluid Framer Motion micro-animations.',
      },
    ],
  },
];

export default function ChangelogPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 2,
            py: 0.6,
            mb: 2,
            borderRadius: '999px',
            bgcolor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.28)',
          }}
        >
          <HistoryIcon sx={{ fontSize: 15, color: '#10B981' }} />
          <Typography
            sx={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#34D399',
              letterSpacing: '0.1em',
            }}
          >
            SHIPPING HISTORY & RELEASE NOTES
          </Typography>
        </Box>

        <Typography
          variant="h2"
          className="gradient-text"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2.2rem', md: '3.1rem' },
            letterSpacing: '-0.03em',
            mb: 1.5,
          }}
        >
          System Changelog
        </Typography>

        <Typography
          sx={{
            color: 'var(--text-muted)',
            fontSize: { xs: '0.94rem', md: '1.05rem' },
            maxWidth: 640,
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          A transparent release log tracking code refactors, new user experiences, performance
          benchmarks, and feature deployments.
        </Typography>
      </Box>

      {/* Releases Timeline */}
      <Stack spacing={4.5} sx={{ mb: 10 }}>
        {RELEASES.map((rel, idx) => (
          <Paper
            key={idx}
            elevation={0}
            sx={{
              p: { xs: 3, md: 4.5 },
              borderRadius: '20px',
              bgcolor: 'var(--surface-card)',
              border: '1px solid var(--border-card)',
              transition: 'all 0.25s ease',
              '&:hover': {
                borderColor: `${rel.accentColor}66`,
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.2)',
              },
            }}
          >
            {/* Release Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <RocketLaunchOutlinedIcon sx={{ color: rel.accentColor, fontSize: 24 }} />
                <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: '1.2rem', md: '1.45rem' } }}>
                  {rel.title}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Chip
                  label={rel.version}
                  sx={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    bgcolor: `${rel.accentColor}20`,
                    color: rel.accentColor,
                    border: `1px solid ${rel.accentColor}44`,
                  }}
                />
                <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#64748B' }}>
                  {rel.date}
                </Typography>
              </Stack>
            </Box>

            <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, mb: 3 }}>
              {rel.summary}
            </Typography>

            <Divider sx={{ mb: 3, borderColor: 'var(--border-card)' }} />

            {/* Changes Bullet List */}
            <Typography
              sx={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#64748B',
                fontWeight: 700,
                letterSpacing: '0.08em',
                mb: 1.5,
              }}
            >
              CHANGES IN THIS RELEASE:
            </Typography>

            <Stack spacing={1.2}>
              {rel.changes.map((change, cIdx) => (
                <Stack key={cIdx} direction="row" spacing={1.2} sx={{ alignItems: 'flex-start' }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 16, color: rel.accentColor, mt: 0.25, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.5 }}>
                    <Box
                      component="span"
                      sx={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: rel.accentColor,
                        mr: 1,
                        px: 0.8,
                        py: 0.2,
                        borderRadius: '4px',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                      }}
                    >
                      {change.type}
                    </Box>
                    {change.text}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Paper>
        ))}
      </Stack>

      {/* Collaboration Call to Action */}
      <CollaborationSection
        email="dzullfkar.t@gmail.com"
        github="https://github.com/nelsfikar-dotcom"
        linkedin="https://www.linkedin.com/in/dzulfikar-tadah-b52619426"
      />
    </Container>
  );
}
