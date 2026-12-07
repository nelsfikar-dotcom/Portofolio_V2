'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Typography, Stack, Chip, IconButton } from '@mui/material';
import TerminalIcon from '@mui/icons-material/Terminal';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import RefreshIcon from '@mui/icons-material/Refresh';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import { recordAnalyticsEvent } from '@/lib/admin-actions';

interface OutputLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
  text?: string;
  nodes?: React.ReactNode;
}

const COMMAND_LIST = [
  { cmd: 'help', desc: 'Tampilkan daftar perintah yang tersedia' },
  { cmd: 'about', desc: 'Profil singkat & filosofi engineering Dzulfikar' },
  { cmd: 'skills', desc: 'Daftar teknologi & tools spesialisasi' },
  { cmd: 'projects', desc: 'Daftar karya & studi kasus terpilih' },
  { cmd: 'journey', desc: 'Timeline perjalanan coding & milestones' },
  { cmd: 'status', desc: 'Status ketersediaan proyek saat ini' },
  { cmd: 'contact', desc: 'Kontak langsung & saluran komunikasi' },
  { cmd: 'cat resume.txt', desc: 'Ringkasan CV & kredensial' },
  { cmd: 'clear', desc: 'Bersihkan layar terminal' },
];

export default function InteractiveTerminal({
  availabilityText = 'AVAILABLE FOR FULL-STACK & ENGINEERING PROJECTS',
  availabilityColor = '#10B981',
}: {
  availabilityText?: string;
  availabilityColor?: string;
}) {
  const router = useRouter();
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<OutputLine[]>([
    {
      id: 'welcome-1',
      type: 'system',
      text: 'Dzulfikar OS Terminal [v2.4.0-release] — Next.js 16 / TypeScript / Prisma Engine',
    },
    {
      id: 'welcome-2',
      type: 'system',
      text: 'Ketik "help" atau klik saran di bawah untuk mengeksplorasi portfolio ini.',
    },
  ]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Track command execution in telemetry
    recordAnalyticsEvent('TERMINAL_COMMAND', trimmed).catch(() => {});

    // Save to history
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    const newLines: OutputLine[] = [
      ...lines,
      { id: `${Date.now()}-in`, type: 'input', text: trimmed },
    ];

    const lower = trimmed.toLowerCase();

    if (lower === 'clear' || lower === 'cls') {
      setLines([
        {
          id: `${Date.now()}-cleared`,
          type: 'system',
          text: 'Terminal dibersihkan. Ketik "help" untuk bantuan.',
        },
      ]);
      setInputVal('');
      return;
    }

    if (lower === 'help') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ mt: 0.5, mb: 1 }}>
            <Typography sx={{ color: '#10B981', fontWeight: 700, mb: 1, fontSize: '0.82rem' }}>
              Daftar Perintah Tersedia:
            </Typography>
            <Stack spacing={0.6}>
              {COMMAND_LIST.map((c) => (
                <Box
                  key={c.cmd}
                  onClick={() => handleCommand(c.cmd)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    cursor: 'pointer',
                    '&:hover span:first-of-type': { color: '#34D399', textDecoration: 'underline' },
                  }}
                >
                  <Typography
                    component="span"
                    sx={{ color: '#F8FAFC', width: 140, fontWeight: 700, fontSize: '0.78rem' }}
                  >
                    {c.cmd}
                  </Typography>
                  <Typography component="span" sx={{ color: '#94A3B8', fontSize: '0.78rem' }}>
                    — {c.desc}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        ),
      });
    } else if (lower === 'about' || lower === 'bio') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75, maxWidth: 650 }}>
            <Typography sx={{ color: '#38BDF8', fontWeight: 700, mb: 0.5, fontSize: '0.82rem' }}>
              Dzulfikar Tadah — Fullstack Software Engineer
            </Typography>
            <Typography sx={{ color: '#CBD5E1', fontSize: '0.78rem', lineHeight: 1.75, mb: 1 }}>
              Fokus mendesain dan membangun aplikasi web end-to-end yang tangguh, modular, dan terukur.
              Menggabungkan ketatnya tipe data TypeScript di frontend & backend, arsitektur relasional
              PostgreSQL melalui Prisma, serta performa tinggi dengan Next.js App Router.
            </Typography>
            <Typography sx={{ color: '#94A3B8', fontSize: '0.75rem' }}>
              💡 Lokasi: Indonesia | Minat Utama: Sistem Terdistribusi, Web Architecture, DX.
            </Typography>
          </Box>
        ),
      });
    } else if (lower === 'skills' || lower === 'stack') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75 }}>
            <Typography sx={{ color: '#F59E0B', fontWeight: 700, mb: 1, fontSize: '0.82rem' }}>
              ⚡ Core Technical Arsenal:
            </Typography>
            <Stack spacing={0.75}>
              <Box>
                <Typography component="span" sx={{ color: '#6366F1', fontWeight: 700, fontSize: '0.76rem' }}>
                  Frontend:
                </Typography>{' '}
                <Typography component="span" sx={{ color: '#E2E8F0', fontSize: '0.76rem' }}>
                  Next.js 16, React 19, TypeScript, Tailwind CSS, MUI, Framer Motion, Three.js
                </Typography>
              </Box>
              <Box>
                <Typography component="span" sx={{ color: '#38BDF8', fontWeight: 700, fontSize: '0.76rem' }}>
                  Backend & APIs:
                </Typography>{' '}
                <Typography component="span" sx={{ color: '#E2E8F0', fontSize: '0.76rem' }}>
                  Node.js, Express, Next.js Server Actions / API Routes, RESTful, Auth Security
                </Typography>
              </Box>
              <Box>
                <Typography component="span" sx={{ color: '#10B981', fontWeight: 700, fontSize: '0.76rem' }}>
                  Database & Cloud:
                </Typography>{' '}
                <Typography component="span" sx={{ color: '#E2E8F0', fontSize: '0.76rem' }}>
                  PostgreSQL, Prisma ORM, Neon Serverless, Redis, Git, Vercel CI/CD
                </Typography>
              </Box>
            </Stack>
          </Box>
        ),
      });
    } else if (lower === 'projects') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75 }}>
            <Typography sx={{ color: '#10B981', fontWeight: 700, mb: 1, fontSize: '0.82rem' }}>
              🚀 Proyek Terpilih & Studi Kasus:
            </Typography>
            <Stack spacing={0.6}>
              <Box
                sx={{ cursor: 'pointer', '&:hover span': { color: '#34D399' } }}
                onClick={() => router.push('/projects')}
              >
                <Typography component="span" sx={{ color: '#F8FAFC', fontWeight: 700, fontSize: '0.78rem' }}>
                  1. Porto v2 (Personal Experience & CMS)
                </Typography>{' '}
                <Typography component="span" sx={{ color: '#94A3B8', fontSize: '0.75rem' }}>
                  — Next.js 16, React 19, Three.js, PostgreSQL [Lihat arsip →]
                </Typography>
              </Box>
              <Box
                sx={{ cursor: 'pointer', '&:hover span': { color: '#34D399' } }}
                onClick={() => router.push('/projects')}
              >
                <Typography component="span" sx={{ color: '#F8FAFC', fontWeight: 700, fontSize: '0.78rem' }}>
                  2. Full-Stack Web Applications
                </Typography>{' '}
                <Typography component="span" sx={{ color: '#94A3B8', fontSize: '0.75rem' }}>
                  — Klik di sini untuk membuka halaman galeri proyek lengkap.
                </Typography>
              </Box>
            </Stack>
          </Box>
        ),
      });
    } else if (lower === 'status') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: availabilityColor }} />
            <Typography sx={{ color: availabilityColor, fontWeight: 700, fontSize: '0.8rem' }}>
              {availabilityText}
            </Typography>
          </Box>
        ),
      });
    } else if (lower === 'journey') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75 }}>
            <Typography sx={{ color: '#F59E0B', fontWeight: 700, mb: 0.75, fontSize: '0.82rem' }}>
              🛤️ Developer Journey Milestones:
            </Typography>
            <Stack spacing={0.5}>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • <strong>2022:</strong> Memulai penulisan baris kode pertama, fondasi Web & JavaScript.
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • <strong>2023:</strong> Mendalami React, REST APIs, serta relational database schema design.
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • <strong>2024:</strong> Produksi fullstack: Next.js App Router, TypeScript, Prisma, dan PostgreSQL.
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • <strong>2025–Sekarang:</strong> Membangun sistem modular, interaktivitas 3D, dan CMS kustom performa tinggi.
              </Typography>
            </Stack>
          </Box>
        ),
      });
    } else if (lower === 'contact') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        nodes: (
          <Box sx={{ my: 0.75 }}>
            <Typography sx={{ color: '#38BDF8', fontWeight: 700, mb: 0.5, fontSize: '0.82rem' }}>
              📫 Hubungi Langsung Dzulfikar:
            </Typography>
            <Stack spacing={0.5}>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • Email: <strong>dzullfkar.t@gmail.com</strong>
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • GitHub: <strong>github.com/nelsfikar-dotcom</strong>
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • WhatsApp: <strong>+62 857 0529 1761</strong>
              </Typography>
              <Typography sx={{ color: '#CBD5E1', fontSize: '0.76rem' }}>
                • Instagram: <strong>@dzulfkar._</strong>
              </Typography>
            </Stack>
          </Box>
        ),
      });
    } else if (lower.startsWith('cat ')) {
      const target = lower.replace('cat ', '').trim();
      if (target === 'resume.txt' || target === 'cv') {
        newLines.push({
          id: `${Date.now()}-out`,
          type: 'output',
          text: `[RESUME SUMMARY]\nNama: Dzulfikar Tadah\nPeran: Fullstack Software Engineer\nSpesialisasi: TypeScript, Next.js, Node.js, PostgreSQL, UI/UX Systems\nPengalaman: Mendesain arsitektur web modern, integrasi database, dan deployment siap produksi.\nStatus: Terbuka untuk kolaborasi engineering & freelance.`,
        });
      } else {
        newLines.push({
          id: `${Date.now()}-err`,
          type: 'error',
          text: `cat: ${target}: File tidak ditemukan. Coba: "cat resume.txt"`,
        });
      }
    } else if (lower.startsWith('sudo')) {
      newLines.push({
        id: `${Date.now()}-err`,
        type: 'error',
        text: 'Permission denied: dzulfikar is the sole root user in this environment 😉',
      });
    } else if (lower === 'date') {
      newLines.push({
        id: `${Date.now()}-out`,
        type: 'output',
        text: new Date().toUTCString(),
      });
    } else {
      newLines.push({
        id: `${Date.now()}-err`,
        type: 'error',
        text: `zsh: command not found: ${trimmed}. Ketik "help" untuk melihat perintah yang tersedia.`,
      });
    }

    setLines(newLines);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      if (current) {
        const match = COMMAND_LIST.find((c) => c.cmd.startsWith(current));
        if (match) {
          setInputVal(match.cmd);
        }
      }
    }
  };

  const handleCopyHistory = () => {
    const textToCopy = lines
      .map((l) => (l.type === 'input' ? `$ ${l.text}` : l.text || ''))
      .join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box
      sx={{
        width: '100%',
        borderRadius: '14px',
        bgcolor: '#090C14',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        overflow: 'hidden',
        fontFamily: 'var(--font-mono), monospace',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Header Chrome */}
      <Box
        sx={{
          px: 2,
          py: 1.1,
          bgcolor: 'rgba(255, 255, 255, 0.03)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#EF4444' }} />
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#F59E0B' }} />
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#10B981' }} />
          <Typography
            sx={{
              ml: 1.25,
              fontSize: '0.72rem',
              color: '#64748B',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
            }}
          >
            <TerminalIcon sx={{ fontSize: 13, color: '#10B981' }} />
            dzulfikar@workspace: ~/terminal
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.5}>
          <IconButton
            size="small"
            onClick={handleCopyHistory}
            title="Salin isi terminal"
            sx={{ color: '#64748B', '&:hover': { color: '#F8FAFC' } }}
          >
            {copied ? <CheckIcon sx={{ fontSize: 14, color: '#10B981' }} /> : <ContentCopyIcon sx={{ fontSize: 14 }} />}
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleCommand('clear')}
            title="Reset layar"
            sx={{ color: '#64748B', '&:hover': { color: '#F8FAFC' } }}
          >
            <RefreshIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Stack>
      </Box>

      {/* Terminal Output Area */}
      <Box
        onClick={() => inputRef.current?.focus()}
        sx={{
          p: { xs: 2, sm: 2.5 },
          minHeight: 280,
          maxHeight: 380,
          overflowY: 'auto',
          fontSize: '0.78rem',
          lineHeight: 1.7,
          cursor: 'text',
          color: '#E2E8F0',
        }}
      >
        {lines.map((l) => {
          if (l.type === 'input') {
            return (
              <Box key={l.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 0.35 }}>
                <Typography sx={{ color: '#10B981', fontWeight: 700, fontSize: 'inherit', fontFamily: 'inherit' }}>
                  dzulfikar@sys:~$
                </Typography>
                <Typography sx={{ color: '#F8FAFC', fontWeight: 600, fontSize: 'inherit', fontFamily: 'inherit' }}>
                  {l.text}
                </Typography>
              </Box>
            );
          }
          if (l.type === 'error') {
            return (
              <Typography
                key={l.id}
                sx={{ color: '#F43F5E', my: 0.35, fontSize: 'inherit', fontFamily: 'inherit' }}
              >
                {l.text}
              </Typography>
            );
          }
          if (l.type === 'system') {
            return (
              <Typography
                key={l.id}
                sx={{ color: '#64748B', my: 0.25, fontSize: 'inherit', fontFamily: 'inherit' }}
              >
                {l.text}
              </Typography>
            );
          }
          return (
            <Box key={l.id} sx={{ my: 0.35 }}>
              {l.text && (
                <Typography sx={{ whiteSpace: 'pre-wrap', fontSize: 'inherit', fontFamily: 'inherit' }}>
                  {l.text}
                </Typography>
              )}
              {l.nodes}
            </Box>
          );
        })}

        {/* Live Input Line */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.75 }}>
          <Typography sx={{ color: '#10B981', fontWeight: 700, fontSize: 'inherit', fontFamily: 'inherit' }}>
            dzulfikar@sys:~$
          </Typography>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik perintah (contoh: help, skills, projects)..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#F8FAFC',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              padding: 0,
            }}
          />
        </Box>
        <div ref={terminalEndRef} />
      </Box>

      {/* Quick Suggestion Command Chips */}
      <Box
        sx={{
          px: 2,
          py: 1.1,
          bgcolor: 'rgba(255, 255, 255, 0.02)',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        <Typography sx={{ fontSize: '0.68rem', color: '#64748B', whiteSpace: 'nowrap' }}>
          Saran:
        </Typography>
        {['help', 'about', 'skills', 'projects', 'journey', 'status', 'contact'].map((cmd) => (
          <Chip
            key={cmd}
            label={cmd}
            size="small"
            onClick={() => handleCommand(cmd)}
            sx={{
              height: 22,
              fontSize: '0.68rem',
              fontFamily: 'inherit',
              bgcolor: 'rgba(255, 255, 255, 0.04)',
              color: '#94A3B8',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              cursor: 'pointer',
              '&:hover': {
                bgcolor: 'rgba(16, 185, 129, 0.12)',
                color: '#10B981',
                borderColor: 'rgba(16, 185, 129, 0.35)',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
