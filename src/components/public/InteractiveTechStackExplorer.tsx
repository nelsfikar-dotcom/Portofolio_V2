'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  Stack,
  Button,
  IconButton,
} from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import FilterListIcon from '@mui/icons-material/FilterList';
import LayersIcon from '@mui/icons-material/Layers';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';

interface ProjectTech {
  id: string;
  name: string;
}

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  thumbnail: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  year: number;
  technologies: ProjectTech[];
}

interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: string | null;
  sortOrder: number;
}

interface TechStackProps {
  skills: SkillItem[];
  projects: ProjectItem[];
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

function getSkillLogo(name: string): string | null {
  const n = name.toLowerCase().trim();
  if (n.includes('next')) return `${DEVICON_BASE}/nextjs/nextjs-original.svg`;
  if (n.includes('react')) return `${DEVICON_BASE}/react/react-original.svg`;
  if (n.includes('typescript') || n === 'ts') return `${DEVICON_BASE}/typescript/typescript-original.svg`;
  if (n.includes('javascript') || n === 'js') return `${DEVICON_BASE}/javascript/javascript-original.svg`;
  if (n.includes('tailwind')) return `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`;
  if (n.includes('node')) return `${DEVICON_BASE}/nodejs/nodejs-original.svg`;
  if (n.includes('postgres')) return `${DEVICON_BASE}/postgresql/postgresql-original.svg`;
  if (n.includes('mysql')) return `${DEVICON_BASE}/mysql/mysql-original.svg`;
  if (n.includes('mongo')) return `${DEVICON_BASE}/mongodb/mongodb-original.svg`;
  if (n.includes('redis')) return `${DEVICON_BASE}/redis/redis-original.svg`;
  if (n.includes('docker')) return `${DEVICON_BASE}/docker/docker-original.svg`;
  if (n.includes('git')) return `${DEVICON_BASE}/git/git-original.svg`;
  if (n.includes('python')) return `${DEVICON_BASE}/python/python-original.svg`;
  if (n.includes('php')) return `${DEVICON_BASE}/php/php-original.svg`;
  return null;
}

export default function InteractiveTechStackExplorer({ skills, projects }: TechStackProps) {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const cats = new Set(skills.map((s) => s.category));
    return ['ALL', ...Array.from(cats)];
  }, [skills]);

  const displayedSkills = useMemo(() => {
    if (selectedCategory === 'ALL') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  const filteredProjects = useMemo(() => {
    if (!selectedTech) return projects;
    const search = selectedTech.toLowerCase().trim();
    return projects.filter((p) => {
      const matchInTechs = p.technologies.some((t) =>
        t.name.toLowerCase().includes(search) || search.includes(t.name.toLowerCase())
      );
      const matchInText =
        p.title.toLowerCase().includes(search) ||
        p.summary.toLowerCase().includes(search);
      return matchInTechs || matchInText;
    });
  }, [projects, selectedTech]);

  // Count projects using each skill
  const getProjectCountForTech = (techName: string) => {
    const search = techName.toLowerCase().trim();
    return projects.filter((p) =>
      p.technologies.some((t) =>
        t.name.toLowerCase().includes(search) || search.includes(t.name.toLowerCase())
      )
    ).length;
  };

  return (
    <Box>
      {/* Category Tabs */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          mb: 3,
          flexWrap: 'wrap',
          gap: 1,
          justifyContent: 'center',
        }}
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <Chip
              key={cat}
              label={cat === 'ALL' ? 'Semua Kategori' : cat}
              onClick={() => setSelectedCategory(cat)}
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

      {/* Interactive Tech Badge Grid */}
      <Box sx={{ mb: 5 }}>
        <Grid container spacing={2}>
          {displayedSkills.map((skill) => {
            const logo = getSkillLogo(skill.name);
            const isSelected = selectedTech?.toLowerCase() === skill.name.toLowerCase();
            const projectCount = getProjectCountForTech(skill.name);

            return (
              <Grid key={skill.id} size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }}>
                <Paper
                  elevation={0}
                  onClick={() => {
                    setSelectedTech(isSelected ? null : skill.name);
                  }}
                  sx={{
                    p: 2,
                    borderRadius: '12px',
                    bgcolor: isSelected ? 'rgba(16, 185, 129, 0.12)' : 'rgba(12, 16, 25, 0.75)',
                    border: isSelected
                      ? '1px solid #10B981'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: isSelected
                      ? '0 0 20px rgba(16, 185, 129, 0.25)'
                      : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'center',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: isSelected ? '#10B981' : 'rgba(255, 255, 255, 0.2)',
                      bgcolor: isSelected
                        ? 'rgba(16, 185, 129, 0.15)'
                        : 'rgba(255, 255, 255, 0.05)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      mx: 'auto',
                      mb: 1.25,
                      borderRadius: '10px',
                      bgcolor: 'rgba(255, 255, 255, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {logo ? (
                      <Box
                        component="img"
                        src={logo}
                        alt={skill.name}
                        sx={{ width: 24, height: 24, objectFit: 'contain' }}
                      />
                    ) : (
                      <LayersIcon sx={{ fontSize: 22, color: '#10B981' }} />
                    )}
                  </Box>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      color: isSelected ? '#34D399' : '#F8FAFC',
                      mb: 0.5,
                    }}
                  >
                    {skill.name}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ justifyContent: 'center', alignItems: 'center' }}
                  >
                    <Chip
                      label={
                        projectCount > 0
                          ? `${projectCount} Proyek`
                          : 'Fondasi Utama'
                      }
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: '0.62rem',
                        fontFamily: 'var(--font-mono)',
                        bgcolor: isSelected
                          ? 'rgba(16, 185, 129, 0.2)'
                          : 'rgba(255, 255, 255, 0.04)',
                        color: isSelected ? '#34D399' : '#94A3B8',
                        border: 'none',
                      }}
                    />
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Selected Tech Filter Status & Reset */}
      <Box
        sx={{
          mb: 3,
          p: 2,
          borderRadius: '12px',
          bgcolor: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <FilterListIcon sx={{ fontSize: 18, color: '#10B981' }} />
          <Typography sx={{ fontSize: '0.88rem', color: '#CBD5E1' }}>
            {selectedTech ? (
              <>
                Menampilkan proyek yang menggunakan teknologi{' '}
                <Box
                  component="span"
                  sx={{ color: '#34D399', fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                >
                  [{selectedTech}]
                </Box>{' '}
                — ({filteredProjects.length} hasil ditemukan)
              </>
            ) : (
              <>
                Klik salah satu teknologi di atas untuk melihat proyek-proyek yang
                menggunakannya.
              </>
            )}
          </Typography>
        </Stack>

        {selectedTech && (
          <Button
            size="small"
            variant="outlined"
            onClick={() => setSelectedTech(null)}
            sx={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              borderColor: 'rgba(255, 255, 255, 0.15)',
              color: '#94A3B8',
            }}
          >
            Reset Filter
          </Button>
        )}
      </Box>

      {/* Filtered Projects Showcase */}
      {filteredProjects.length === 0 ? (
        <Box
          sx={{
            py: 6,
            textAlign: 'center',
            borderRadius: '12px',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
          }}
        >
          <Typography sx={{ color: '#94A3B8', fontSize: '0.9rem' }}>
            Belum ada proyek publik yang terdaftar secara eksplisit menggunakan teknologi ini.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '14px',
                  bgcolor: 'rgba(12, 16, 25, 0.9)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: 'rgba(16, 185, 129, 0.35)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Box>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}
                  >
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        bgcolor: 'rgba(16, 185, 129, 0.1)',
                        color: '#34D399',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: '#64748B',
                      }}
                    >
                      {project.year}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: '#F8FAFC',
                      mb: 1,
                    }}
                  >
                    {project.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: '#94A3B8',
                      fontSize: '0.86rem',
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    {project.summary}
                  </Typography>

                  {/* Technology Tags */}
                  <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
                    {project.technologies.map((t) => {
                      const isHighlighted =
                        selectedTech &&
                        t.name.toLowerCase().includes(selectedTech.toLowerCase());
                      return (
                        <Chip
                          key={t.id}
                          label={t.name}
                          size="small"
                          sx={{
                            height: 22,
                            fontSize: '0.68rem',
                            fontFamily: 'var(--font-mono)',
                            bgcolor: isHighlighted
                              ? 'rgba(16, 185, 129, 0.22)'
                              : 'rgba(255, 255, 255, 0.04)',
                            color: isHighlighted ? '#34D399' : '#CBD5E1',
                            border: isHighlighted
                              ? '1px solid rgba(16, 185, 129, 0.5)'
                              : '1px solid rgba(255, 255, 255, 0.06)',
                            fontWeight: isHighlighted ? 700 : 500,
                          }}
                        />
                      );
                    })}
                  </Stack>
                </Box>

                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ justifyContent: 'space-between', alignItems: 'center', pt: 1 }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <Button
                      size="small"
                      variant="contained"
                      endIcon={<ArrowOutwardIcon sx={{ fontSize: 14 }} />}
                      sx={{ fontSize: '0.76rem', px: 2, py: 0.6 }}
                    >
                      Studi Kasus
                    </Button>
                  </Link>

                  <Stack direction="row" spacing={1}>
                    {project.repoUrl && (
                      <IconButton
                        component="a"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        sx={{ color: '#94A3B8', '&:hover': { color: '#F8FAFC' } }}
                      >
                        <GitHubIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    )}
                    {project.liveUrl && (
                      <IconButton
                        component="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        sx={{ color: '#94A3B8', '&:hover': { color: '#10B981' } }}
                      >
                        <LaunchIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    )}
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
