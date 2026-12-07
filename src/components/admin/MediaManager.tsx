'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Stack,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Snackbar,
  Alert,
  TextField,
  InputAdornment,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import SearchIcon from '@mui/icons-material/Search';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import LaunchIcon from '@mui/icons-material/Launch';
import { deleteMedia } from '@/lib/admin-actions';

interface MediaItem {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  createdAt: Date;
}

export default function MediaManager({ initialMedia }: { initialMedia: MediaItem[] }) {
  const router = useRouter();
  const [mediaList, setMediaList] = useState<MediaItem[]>(initialMedia);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || `Gagal mengunggah ${file.name}`);
        }
      }

      setToast('Semua berkas berhasil diunggah.');
      router.refresh();
      window.location.reload();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Terjadi kesalahan saat mengunggah berkas.');
    } finally {
      setUploading(false);
    }
  };

  const handleCopyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.fileUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMedia(deleteTarget.id);
      setMediaList((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      setToast(`Berkas "${deleteTarget.fileName}" berhasil dihapus.`);
      setDeleteTarget(null);
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Gagal menghapus berkas.');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filtered = mediaList.filter((m) =>
    m.fileName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* Header */}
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
              MODULE 08 // ASSET STORAGE & MEDIA REPOSITORY
            </Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mt: 0.5 }}>
              Media Library
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Kelola tangkapan layar, grafis arsitektur, foto thumbnail, dan dokumen aset.
            </Typography>
          </Box>

          <Button
            component="label"
            variant="contained"
            disabled={uploading}
            startIcon={
              uploading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <CloudUploadOutlinedIcon />
              )
            }
            sx={{ px: 3, py: 1.2 }}
          >
            {uploading ? 'Mengunggah...' : 'Upload Berkas Baru'}
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              onChange={handleFileUpload}
            />
          </Button>
        </Stack>
      </Box>

      {/* Error alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Search Bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          size="small"
          placeholder="Cari berdasarkan nama berkas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ maxWidth: 360, width: '100%' }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ fontSize: 18, color: '#64748B' }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      {/* Media Grid */}
      {filtered.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            py: 8,
            textAlign: 'center',
            borderRadius: '12px',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
            bgcolor: 'rgba(255, 255, 255, 0.01)',
          }}
        >
          <InsertDriveFileOutlinedIcon sx={{ fontSize: 44, color: '#64748B', mb: 1 }} />
          <Typography color="text.secondary">
            {mediaList.length === 0
              ? 'Belum ada aset media yang diunggah ke pustaka.'
              : 'Tidak ditemukan berkas yang cocok dengan pencarian.'}
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={2.5}>
          {filtered.map((item) => {
            const isCopied = copiedId === item.id;
            const isImage = item.fileType.startsWith('image/') || item.fileUrl.startsWith('data:image/');

            return (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: '12px',
                    bgcolor: 'rgba(12, 16, 25, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(16, 185, 129, 0.35)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {/* Thumbnail / Visual View */}
                  <Box
                    onClick={() => setPreviewMedia(item)}
                    sx={{
                      height: 160,
                      bgcolor: '#06080D',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {isImage ? (
                      <Box
                        component="img"
                        src={item.fileUrl}
                        alt={item.fileName}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease',
                          '&:hover': { transform: 'scale(1.05)' },
                        }}
                      />
                    ) : (
                      <InsertDriveFileOutlinedIcon sx={{ fontSize: 48, color: '#64748B' }} />
                    )}

                    <Chip
                      label={formatFileSize(item.fileSize)}
                      size="small"
                      sx={{
                        position: 'absolute',
                        bottom: 8,
                        right: 8,
                        height: 20,
                        fontSize: '0.62rem',
                        fontFamily: 'var(--font-mono)',
                        bgcolor: 'rgba(0, 0, 0, 0.75)',
                        color: '#E2E8F0',
                        backdropFilter: 'blur(4px)',
                      }}
                    />
                  </Box>

                  {/* Info & Action Controls */}
                  <Box sx={{ p: 1.75 }}>
                    <Typography
                      noWrap
                      title={item.fileName}
                      sx={{
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: '#F8FAFC',
                        mb: 0.5,
                      }}
                    >
                      {item.fileName}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'var(--font-mono)',
                        color: '#64748B',
                        fontSize: '0.68rem',
                        display: 'block',
                        mb: 1.5,
                      }}
                    >
                      {item.fileType}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                    >
                      <Button
                        size="small"
                        onClick={() => handleCopyUrl(item)}
                        startIcon={
                          isCopied ? (
                            <CheckIcon sx={{ fontSize: 13, color: '#10B981' }} />
                          ) : (
                            <ContentCopyIcon sx={{ fontSize: 13 }} />
                          )
                        }
                        sx={{
                          fontSize: '0.68rem',
                          fontFamily: 'var(--font-mono)',
                          color: isCopied ? '#34D399' : '#94A3B8',
                          py: 0.3,
                          px: 1,
                        }}
                      >
                        {isCopied ? 'Tersalin' : 'Salin URL'}
                      </Button>

                      <IconButton
                        size="small"
                        onClick={() => setDeleteTarget(item)}
                        sx={{ color: '#64748B', '&:hover': { color: '#EF4444' } }}
                      >
                        <DeleteOutlineIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Stack>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(previewMedia)}
        onClose={() => setPreviewMedia(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography noWrap sx={{ fontWeight: 700, fontSize: '0.96rem', maxWidth: 450 }}>
            {previewMedia?.fileName}
          </Typography>
          {previewMedia && (
            <Button
              size="small"
              onClick={() => handleCopyUrl(previewMedia)}
              startIcon={<ContentCopyIcon sx={{ fontSize: 14 }} />}
            >
              Salin URL
            </Button>
          )}
        </DialogTitle>
        <DialogContent sx={{ p: 2, textAlign: 'center', bgcolor: '#06080D' }}>
          {previewMedia && (
            <Box
              component="img"
              src={previewMedia.fileUrl}
              alt={previewMedia.fileName}
              sx={{
                maxWidth: '100%',
                maxHeight: '65vh',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Hapus Berkas Media?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Berkas{' '}
            <Box component="span" sx={{ color: '#F8FAFC', fontWeight: 700 }}>
              {deleteTarget?.fileName}
            </Box>{' '}
            akan dihapus dari pustaka media. Tindakan ini tidak dapat dibatalkan.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteTarget(null)} color="inherit">
            Batal
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Hapus Berkas
          </Button>
        </DialogActions>
      </Dialog>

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
