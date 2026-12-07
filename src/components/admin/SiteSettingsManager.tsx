'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  Divider,
  Alert,
  CircularProgress,
  Snackbar,
  Grid,
} from '@mui/material';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import ViewQuiltOutlinedIcon from '@mui/icons-material/ViewQuiltOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { saveSiteSetting } from '@/lib/admin-actions';

interface SettingsProps {
  initialSettings: Record<string, string>;
}

export default function SiteSettingsManager({ initialSettings }: SettingsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Settings State
  const [accentColor, setAccentColor] = useState(initialSettings['theme_accent_color'] || '#10B981');
  const [ambientGlow, setAmbientGlow] = useState(initialSettings['theme_ambient_glow'] !== 'false');

  // Homepage Builder
  const [showHero, setShowHero] = useState(initialSettings['home_show_hero'] !== 'false');
  const [showTelemetry, setShowTelemetry] = useState(initialSettings['home_show_telemetry'] !== 'false');
  const [showProjects, setShowProjects] = useState(initialSettings['home_show_projects'] !== 'false');
  const [showGithub, setShowGithub] = useState(initialSettings['home_show_github'] !== 'false');

  // SEO Manager
  const [seoTitle, setSeoTitle] = useState(
    initialSettings['seo_meta_title'] || 'Dzulfikar Tadah — Fullstack Software Engineer'
  );
  const [seoDescription, setSeoDescription] = useState(
    initialSettings['seo_meta_description'] ||
      'Portfolio & personal digital experience of Dzulfikar Tadah. Building modular web architectures with Next.js, TypeScript, and PostgreSQL.'
  );
  const [seoOgImage, setSeoOgImage] = useState(initialSettings['seo_og_image'] || '');
  const [seoKeywords, setSeoKeywords] = useState(
    initialSettings['seo_keywords'] || 'Fullstack, Next.js, React, TypeScript, PostgreSQL, Prisma, Portfolio'
  );

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await Promise.all([
        saveSiteSetting('theme_accent_color', accentColor),
        saveSiteSetting('theme_ambient_glow', String(ambientGlow)),
        saveSiteSetting('home_show_hero', String(showHero)),
        saveSiteSetting('home_show_telemetry', String(showTelemetry)),
        saveSiteSetting('home_show_projects', String(showProjects)),
        saveSiteSetting('home_show_github', String(showGithub)),
        saveSiteSetting('seo_meta_title', seoTitle),
        saveSiteSetting('seo_meta_description', seoDescription),
        saveSiteSetting('seo_og_image', seoOgImage),
        saveSiteSetting('seo_keywords', seoKeywords),
      ]);

      setToast('Pengaturan visual, homepage builder, dan SEO berhasil disimpan.');
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Gagal menyimpan pengaturan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSaveAll}>
      <Box sx={{ mb: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'var(--font-mono)',
                color: 'primary.main',
                fontWeight: 700,
                letterSpacing: '0.1em',
              }}
            >
              MODULE 09 // SITE CONFIGURATION & THEME ENGINE
            </Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mt: 0.5 }}>
              Site Settings & Homepage Builder
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Atur nuansa tema, urutan/visibilitas section homepage, serta meta SEO per halaman.
            </Typography>
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SaveOutlinedIcon />}
            sx={{ px: 3.5, py: 1.2 }}
          >
            {loading ? 'Menyimpan...' : 'Terapkan Pengaturan'}
          </Button>
        </Stack>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Grid container spacing={3.5}>
        {/* Section 1: Theme & Visual Customizer */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '14px',
              bgcolor: 'rgba(12, 16, 25, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              height: '100%',
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
              <PaletteOutlinedIcon sx={{ color: '#10B981', fontSize: 22 }} />
              <Typography variant="h3" sx={{ fontSize: '1.15rem', fontWeight: 700 }}>
                Theme & Accent Customizer
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Pilih warna aksen utama yang mempengaruhi tombol, border glowing, dan indikator terminal.
            </Typography>

            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#CBD5E1', mb: 1.5 }}>
              Warna Aksen Utama:
            </Typography>
            <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
              {[
                { name: 'Emerald', hex: '#10B981' },
                { name: 'Cyan', hex: '#06B6D4' },
                { name: 'Amber', hex: '#F59E0B' },
                { name: 'Indigo', hex: '#6366F1' },
                { name: 'Purple', hex: '#A855F7' },
                { name: 'Rose', hex: '#F43F5E' },
              ].map((c) => (
                <Box
                  key={c.hex}
                  onClick={() => setAccentColor(c.hex)}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    bgcolor: c.hex,
                    cursor: 'pointer',
                    border: accentColor === c.hex ? '3px solid #FFFFFF' : '2px solid transparent',
                    boxShadow: accentColor === c.hex ? `0 0 16px ${c.hex}` : 'none',
                    transition: 'all 0.2s ease',
                  }}
                  title={c.name}
                />
              ))}
            </Stack>

            <Divider sx={{ my: 2.5, borderColor: 'rgba(255, 255, 255, 0.06)' }} />

            <FormControlLabel
              control={
                <Switch
                  checked={ambientGlow}
                  onChange={(e) => setAmbientGlow(e.target.checked)}
                  color="primary"
                />
              }
              label={
                <Box>
                  <Typography sx={{ fontSize: '0.86rem', fontWeight: 600 }}>
                    Efek Ambient Radial Glow
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Glow halus di belakang elemen hero visual.
                  </Typography>
                </Box>
              }
            />
          </Paper>
        </Grid>

        {/* Section 2: Homepage Section Builder */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '14px',
              bgcolor: 'rgba(12, 16, 25, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              height: '100%',
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
              <ViewQuiltOutlinedIcon sx={{ color: '#38BDF8', fontSize: 22 }} />
              <Typography variant="h3" sx={{ fontSize: '1.15rem', fontWeight: 700 }}>
                Homepage Section Builder
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              Aktifkan atau sembunyikan section yang tampil di halaman depan.
            </Typography>

            <Stack spacing={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={showHero}
                    onChange={(e) => setShowHero(e.target.checked)}
                    color="primary"
                  />
                }
                label="01 // Hero Architecture & Interactive Terminal"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={showTelemetry}
                    onChange={(e) => setShowTelemetry(e.target.checked)}
                    color="primary"
                  />
                }
                label="02 // Bento Telemetry Strip (Statistis & Metrik)"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={showProjects}
                    onChange={(e) => setShowProjects(e.target.checked)}
                    color="primary"
                  />
                }
                label="03 // Featured Deployments & Case Studies"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={showGithub}
                    onChange={(e) => setShowGithub(e.target.checked)}
                    color="primary"
                  />
                }
                label="04 // Live GitHub Contribution Activity"
              />
            </Stack>
          </Paper>
        </Grid>

        {/* Section 3: SEO & Meta Manager */}
        <Grid size={{ xs: 12 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '14px',
              bgcolor: 'rgba(12, 16, 25, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
              <SearchOutlinedIcon sx={{ color: '#F59E0B', fontSize: 22 }} />
              <Typography variant="h3" sx={{ fontSize: '1.15rem', fontWeight: 700 }}>
                SEO & Open Graph Meta Manager
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Optimalkan visibilitas di mesin pencari (Google, Bing) dan tampilan preview ketika link dibagikan di media sosial.
            </Typography>

            <Stack spacing={2.5}>
              <TextField
                label="Global Meta Title"
                fullWidth
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                helperText="Judul halaman default yang muncul pada tab browser dan hasil pencarian."
              />

              <TextField
                label="Meta Description"
                fullWidth
                multiline
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                helperText="Ringkasan konten maksimal 160 karakter untuk snippet hasil pencarian."
              />

              <TextField
                label="Meta Keywords (Koma terpisah)"
                fullWidth
                value={seoKeywords}
                onChange={(e) => setSeoKeywords(e.target.value)}
              />

              <TextField
                label="Open Graph (OG) Image URL"
                fullWidth
                value={seoOgImage}
                onChange={(e) => setSeoOgImage(e.target.value)}
                placeholder="https://... atau /uploads/og-banner.png"
                helperText="Gambar yang muncul saat link website dibagikan di WhatsApp, Twitter/X, atau LinkedIn."
              />
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Toast Feedback */}
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}
