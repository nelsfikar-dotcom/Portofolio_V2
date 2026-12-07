'use client';

import React, { useRef, useState } from 'react';
import { Box, Typography, Stack, Chip, Button } from '@mui/material';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import SpotlightCard from '@/components/public/SpotLightCard';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';

export interface ExperienceTimelineItem {
  id: string;
  title: string;
  organization: string;
  periodLabel: string;
  description: string;
  isCurrent?: boolean;
  categoryType?: string;
}

const CATEGORY_MAP: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  WORK: {
    label: 'Career Role',
    color: '#10B981',
    icon: <BusinessCenterOutlinedIcon sx={{ fontSize: 13 }} />,
  },
  MILESTONE: {
    label: 'Milestone / Breakthrough',
    color: '#F59E0B',
    icon: <EmojiEventsOutlinedIcon sx={{ fontSize: 13 }} />,
  },
  EDUCATION: {
    label: 'Education & Certs',
    color: '#38BDF8',
    icon: <SchoolOutlinedIcon sx={{ fontSize: 13 }} />,
  },
};

export default function ScrollExperienceTimeline({
  items,
}: {
  items: ExperienceTimelineItem[];
}) {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'WORK' | 'MILESTONE' | 'EDUCATION'>('ALL');
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const displayedItems =
    selectedFilter === 'ALL'
      ? items
      : items.filter((i) => (i.categoryType || 'WORK') === selectedFilter);

  return (
    <Box
      ref={containerRef}
      sx={{
        maxWidth: 860,
        mx: 'auto',
        width: '100%',
        position: 'relative',
      }}
    >
      {/* Category Filter Chips */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          mb: 4.5,
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        {[
          { id: 'ALL' as const, label: 'Semua Perjalanan' },
          { id: 'WORK' as const, label: 'Karier & Engineering', color: '#10B981' },
          { id: 'MILESTONE' as const, label: 'Milestones & Origins', color: '#F59E0B' },
          { id: 'EDUCATION' as const, label: 'Edukasi & Fondasi', color: '#38BDF8' },
        ].map((tab) => {
          const isActive = selectedFilter === tab.id;
          return (
            <Chip
              key={tab.id}
              label={tab.label}
              onClick={() => setSelectedFilter(tab.id)}
              sx={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: isActive ? 700 : 500,
                bgcolor: isActive ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                color: isActive ? '#34D399' : '#94A3B8',
                border: isActive
                  ? '1px solid rgba(16, 185, 129, 0.4)'
                  : '1px solid rgba(255, 255, 255, 0.07)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  color: '#F8FAFC',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                },
              }}
            />
          );
        })}
      </Stack>

      {/* Base Muted Track Line */}
      <Box
        sx={{
          position: 'absolute',
          left: { xs: 16, md: 24 },
          top: 60,
          bottom: 16,
          width: '2px',
          bgcolor: 'var(--border-card)',
          borderRadius: '999px',
        }}
      />

      {/* Scroll-Filled Emerald-Cyan Progress Line */}
      <Box
        component={motion.div}
        style={{
          scaleY: prefersReducedMotion ? 1 : smoothProgress,
          transformOrigin: 'top',
        }}
        sx={{
          position: 'absolute',
          left: { xs: 16, md: 24 },
          top: 60,
          bottom: 16,
          width: '2px',
          borderRadius: '999px',
          background: 'linear-gradient(180deg, #10B981 0%, #06B6D4 65%, #34D399 100%)',
          boxShadow: '0 0 10px rgba(16, 185, 129, 0.35)',
          zIndex: 1,
        }}
      />

      {displayedItems.length === 0 ? (
        <Box
          sx={{
            py: 6,
            textAlign: 'center',
            borderRadius: '12px',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
          }}
        >
          <Typography sx={{ color: '#94A3B8', fontSize: '0.88rem' }}>
            Belum ada catatan pada kategori ini.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={3.5}>
          {displayedItems.map((exp, index) => {
            const isLatest = index === 0 || exp.isCurrent;
            const cat = CATEGORY_MAP[exp.categoryType || 'WORK'] || CATEGORY_MAP.WORK;

            return (
              <Box
                key={exp.id}
                component={motion.div}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                sx={{
                  position: 'relative',
                  pl: { xs: 6, md: 8 },
                }}
              >
                {/* Timeline Node Indicator */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 9, md: 17 },
                    top: 26,
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    bgcolor: isLatest ? cat.color : '#06B6D4',
                    border: '3px solid var(--bg-obsidian)',
                    boxShadow: isLatest
                      ? `0 0 0 3px ${cat.color}33, 0 0 12px ${cat.color}88`
                      : '0 0 0 3px rgba(6, 182, 212, 0.16)',
                    zIndex: 2,
                    transition: 'transform 0.22s ease',
                  }}
                />

                <SpotlightCard
                  sx={{
                    p: { xs: 3, md: 3.5 },
                    '&:hover': {
                      borderColor: `${cat.color}66`,
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <Box>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={1.25}
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        mb: 1.5,
                      }}
                    >
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <Chip
                          label={exp.periodLabel}
                          size="small"
                          sx={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            bgcolor: 'rgba(16, 185, 129, 0.12)',
                            color: 'primary.main',
                            border: '1px solid rgba(16, 185, 129, 0.28)',
                          }}
                        />
                        <Chip
                          icon={cat.icon as React.ReactElement}
                          label={cat.label}
                          size="small"
                          sx={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            bgcolor: `${cat.color}15`,
                            color: cat.color,
                            border: `1px solid ${cat.color}35`,
                          }}
                        />
                      </Stack>

                      {isLatest && (
                        <Typography
                          sx={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            color: '#10B981',
                            letterSpacing: '0.06em',
                          }}
                        >
                          ● ACTIVE / CURRENT
                        </Typography>
                      )}
                    </Stack>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.15rem',
                        color: 'var(--text-main)',
                        mb: 0.4,
                      }}
                    >
                      {exp.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        color: 'secondary.main',
                        mb: 1.5,
                      }}
                    >
                      {exp.organization}
                    </Typography>
                    <Typography
                      sx={{
                        color: 'var(--text-muted)',
                        fontSize: '0.88rem',
                        lineHeight: 1.7,
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {exp.description}
                    </Typography>
                  </Box>
                </SpotlightCard>
              </Box>
            );
          })}
        </Stack>
      )}
    </Box>
  );
}
