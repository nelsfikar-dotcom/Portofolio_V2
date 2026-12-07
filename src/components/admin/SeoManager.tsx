'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Grid,
  Alert,
  Divider,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import GoogleIcon from '@mui/icons-material/Google';
import ShareIcon from '@mui/icons-material/Share';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import { updateSeoConfig } from '@/lib/admin-actions';
import { SeoConfig } from '@/types/seo';

interface SeoManagerProps {
  initialConfig: SeoConfig;
}

export default function SeoManager({ initialConfig }: SeoManagerProps) {
  const [config, setConfig] = useState<SeoConfig>(initialConfig);
  const [previewTab, setPreviewTab] = useState<'google' | 'social'>('google');
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (field: keyof SeoConfig, val: string) => {
    setConfig((prev) => ({ ...prev, [field]: val }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      await updateSeoConfig(config);
      setFeedback({ type: 'success', message: 'SEO & OpenGraph configuration successfully updated!' });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update SEO settings.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* Top Header */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
          <TravelExploreIcon sx={{ color: '#10B981', fontSize: 28 }} />
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            SEO & OpenGraph Manager
          </Typography>
        </Stack>
        <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem' }}>
          Configure global meta tags, search engine indexing attributes, and real-time social media share previews.
        </Typography>
      </Box>

      {feedback && (
        <Alert severity={feedback.type} sx={{ mb: 3 }} onClose={() => setFeedback(null)}>
          {feedback.message}
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Left Column: Configuration Form */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper
            component="form"
            onSubmit={handleSave}
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '16px',
              border: '1px solid var(--border-card)',
              bgcolor: 'var(--surface-card)',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
              Global Meta Attributes
            </Typography>

            <Stack spacing={2.5}>
              <TextField
                label="Default Meta Title"
                value={config.defaultTitle}
                onChange={(e) => handleChange('defaultTitle', e.target.value)}
                helperText="Primary title used on Homepage and fallback for other routes (Recommended: 50–60 chars)"
                fullWidth
                size="small"
                required
              />

              <TextField
                label="Title Template"
                value={config.titleTemplate}
                onChange={(e) => handleChange('titleTemplate', e.target.value)}
                helperText="Format used by subpages. E.g. '%s | Dzulfikar Tadah'"
                fullWidth
                size="small"
                required
              />

              <TextField
                label="Meta Description"
                value={config.defaultDescription}
                onChange={(e) => handleChange('defaultDescription', e.target.value)}
                helperText="Search engine snippet summary (Recommended: 120–160 chars)"
                multiline
                rows={3}
                fullWidth
                size="small"
                required
              />

              <TextField
                label="Keywords (Comma separated)"
                value={config.keywords}
                onChange={(e) => handleChange('keywords', e.target.value)}
                helperText="Key engineering terms & skills for indexing"
                multiline
                rows={2}
                fullWidth
                size="small"
              />

              <Divider sx={{ my: 1 }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#38BDF8' }}>
                OpenGraph & Social Sharing
              </Typography>

              <TextField
                label="Canonical Base URL"
                value={config.canonicalUrl}
                onChange={(e) => handleChange('canonicalUrl', e.target.value)}
                helperText="Production domain. E.g. 'https://dzulfikar.dev'"
                fullWidth
                size="small"
                required
              />

              <TextField
                label="OpenGraph Preview Image URL"
                value={config.ogImageUrl}
                onChange={(e) => handleChange('ogImageUrl', e.target.value)}
                helperText="Image preview shown when shared on LinkedIn, WhatsApp, Twitter (1200x630px recommended)"
                fullWidth
                size="small"
              />

              <TextField
                label="Twitter / X Creator Handle"
                value={config.twitterHandle}
                onChange={(e) => handleChange('twitterHandle', e.target.value)}
                helperText="Your Twitter username (e.g. '@dzulfkar._')"
                fullWidth
                size="small"
              />

              <TextField
                label="Google Site Verification Token"
                value={config.googleSiteVerification || ''}
                onChange={(e) => handleChange('googleSiteVerification', e.target.value)}
                helperText="Google Search Console verification code"
                fullWidth
                size="small"
              />

              <Box sx={{ pt: 1 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSaving}
                  startIcon={<SaveIcon />}
                  sx={{
                    px: 3.5,
                    py: 1.1,
                    fontWeight: 700,
                    borderRadius: '8px',
                  }}
                >
                  {isSaving ? 'Saving Changes...' : 'Save SEO Configuration'}
                </Button>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Right Column: Real-Time Live Previews */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '16px',
              border: '1px solid var(--border-card)',
              bgcolor: 'var(--surface-card)',
              position: 'sticky',
              top: 90,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Live Snippet Preview
            </Typography>

            <Tabs
              value={previewTab}
              onChange={(_, val) => setPreviewTab(val)}
              sx={{
                mb: 2.5,
                borderBottom: '1px solid var(--border-card)',
                '& .MuiTab-root': { fontSize: '0.78rem', minHeight: 40 },
              }}
            >
              <Tab icon={<GoogleIcon sx={{ fontSize: 16 }} />} iconPosition="start" label="Google Search" value="google" />
              <Tab icon={<ShareIcon sx={{ fontSize: 16 }} />} iconPosition="start" label="Social Card (OG)" value="social" />
            </Tabs>

            {/* Google Search Card Preview */}
            {previewTab === 'google' && (
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: '12px',
                  bgcolor: '#ffffff',
                  color: '#1f1f1f',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  fontFamily: 'arial, sans-serif',
                }}
              >
                {/* Google URL Line */}
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.5 }}>
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      bgcolor: '#0f172a',
                      color: '#10B981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                    }}
                  >
                    D
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.75rem', color: '#202124', lineHeight: 1.2 }}>
                      Dzulfikar Tadah
                    </Typography>
                    <Typography sx={{ fontSize: '0.68rem', color: '#4d5156', lineHeight: 1.2 }}>
                      {config.canonicalUrl || 'https://dzulfikar.dev'}
                    </Typography>
                  </Box>
                </Stack>

                {/* Google Title */}
                <Typography
                  sx={{
                    fontSize: '1.05rem',
                    color: '#1a0dab',
                    fontWeight: 500,
                    lineHeight: 1.3,
                    mb: 0.5,
                    cursor: 'pointer',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {config.defaultTitle || 'Dzulfikar Tadah — Fullstack Software Engineer'}
                </Typography>

                {/* Google Description */}
                <Typography
                  sx={{
                    fontSize: '0.8rem',
                    color: '#4d5156',
                    lineHeight: 1.45,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {config.defaultDescription || 'Personal digital experience and portfolio of Dzulfikar Tadah.'}
                </Typography>
              </Box>
            )}

            {/* Social / OpenGraph Card Preview */}
            {previewTab === 'social' && (
              <Box
                sx={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  bgcolor: '#0f172a',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                }}
              >
                {/* OG Image */}
                <Box
                  sx={{
                    height: 180,
                    bgcolor: '#1e293b',
                    backgroundImage: config.ogImageUrl ? `url(${config.ogImageUrl})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {!config.ogImageUrl && (
                    <Typography sx={{ color: '#64748B', fontSize: '0.8rem' }}>
                      No OG Image Configured
                    </Typography>
                  )}
                </Box>

                {/* OG Content */}
                <Box sx={{ p: 2, bgcolor: '#0B1120' }}>
                  <Typography
                    sx={{
                      fontSize: '0.65rem',
                      color: '#94A3B8',
                      textTransform: 'uppercase',
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '0.05em',
                      mb: 0.5,
                    }}
                  >
                    {config.canonicalUrl?.replace(/^https?:\/\//, '') || 'dzulfikar.dev'}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: '#F8FAFC',
                      lineHeight: 1.35,
                      mb: 0.5,
                    }}
                  >
                    {config.defaultTitle}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '0.74rem',
                      color: '#94A3B8',
                      lineHeight: 1.4,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {config.defaultDescription}
                  </Typography>
                </Box>
              </Box>
            )}

            {/* SEO Health Tips */}
            <Box sx={{ mt: 3, p: 2, borderRadius: '10px', bgcolor: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#10B981', mb: 1 }}>
                ✓ SEO Best Practices Active
              </Typography>
              <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary', lineHeight: 1.5 }}>
                • Automated dynamic `robots.txt` and `sitemap.xml` are active in your Next.js App Router.<br />
                • Fast SSR with OpenGraph meta tags ensures maximum reach when sharing links.
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
