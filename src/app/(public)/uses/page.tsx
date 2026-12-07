import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Chip,
  Divider,
} from '@mui/material';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import TerminalIcon from '@mui/icons-material/Terminal';
import CodeIcon from '@mui/icons-material/Code';
import AppsIcon from '@mui/icons-material/Apps';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import CollaborationSection from '@/components/public/CollaborationSection';

export const metadata = {
  title: 'Uses & Dev Setup',
  description:
    'A living document of the hardware, development environment, editor configurations, and developer tools used by Dzulfikar Tadah.',
};

interface ToolItem {
  name: string;
  desc: string;
  badge?: string;
  highlight?: boolean;
}

interface ToolCategory {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
  items: ToolItem[];
}

const USES_DATA: ToolCategory[] = [
  {
    title: 'Workstation & Hardware',
    subtitle: 'Daily driver machines and physical battle-station equipment',
    icon: <LaptopMacIcon sx={{ fontSize: 24 }} />,
    accentColor: '#10B981',
    items: [
      {
        name: 'High-Performance Dev Machine',
        desc: 'Multi-core workstation engineered for high-concurrency Node.js builds, Next.js Turbopack compilation, and Docker containers.',
        badge: 'HARDWARE',
        highlight: true,
      },
      {
        name: 'Mechanical Custom Keyboard',
        desc: 'Tactile linear switches with custom keycaps optimized for long hours of ergonomic code authoring.',
        badge: 'PERIPHERAL',
      },
      {
        name: 'High-DPI Ultra-Wide / Dual Display',
        desc: 'Color-calibrated screen estate for side-by-side terminal debugging, design inspect, and code editor.',
        badge: 'DISPLAY',
      },
      {
        name: 'Precision Wireless Ergonomic Mouse',
        desc: 'Fast tracking sensor with multi-device Bluetooth/2.4G toggle for fluid navigation across OS environments.',
        badge: 'PERIPHERAL',
      },
    ],
  },
  {
    title: 'Editor & IDE Environment',
    subtitle: 'Software code crafting workbench and aesthetic configurations',
    icon: <CodeIcon sx={{ fontSize: 24 }} />,
    accentColor: '#38BDF8',
    items: [
      {
        name: 'Visual Studio Code',
        desc: 'Primary engineering cockpit with customized dark cyber theme, minimap disabled, and breadcrumb navigation.',
        badge: 'PRIMARY IDE',
        highlight: true,
      },
      {
        name: 'JetBrains Mono / Fira Code',
        desc: 'Monospaced programming typeface with custom ligatures, 14px size, and 1.6 line height.',
        badge: 'TYPOGRAPHY',
      },
      {
        name: 'Prisma, Tailwind & Next.js Extensions',
        desc: 'Official Prisma schema formatter, Tailwind CSS IntelliSense, ES7+ React snippets, and TypeScript language tools.',
        badge: 'EXTENSIONS',
      },
      {
        name: 'GitLens & GitHub Copilot',
        desc: 'Deep Git commit visualizer for tracking file blame, revision heatmaps, and AI pair-programming assistant.',
        badge: 'WORKFLOW',
      },
    ],
  },
  {
    title: 'Terminal & Command Line',
    subtitle: 'Fast CLI interfaces, shell environments, and automation tools',
    icon: <TerminalIcon sx={{ fontSize: 24 }} />,
    accentColor: '#D4FF00',
    items: [
      {
        name: 'Modern GPU-Accelerated Terminal',
        desc: 'Lightning-fast terminal emulator with 60fps rendering, split panes, and true-color support.',
        badge: 'SHELL EMULATOR',
        highlight: true,
      },
      {
        name: 'PowerShell 7 / Zsh + Starship Prompt',
        desc: 'Ultra-fast, cross-shell prompt displaying Git branch status, Node.js version, and execution duration.',
        badge: 'PROMPT',
      },
      {
        name: 'Git CLI & GitHub CLI (gh)',
        desc: 'Direct command-line Git workflow with rebase interactive, feature branching, and pull request management.',
        badge: 'VCS',
      },
    ],
  },
  {
    title: 'Database & Productivity Apps',
    subtitle: 'Software used for API testing, data modeling, and project planning',
    icon: <AppsIcon sx={{ fontSize: 24 }} />,
    accentColor: '#F59E0B',
    items: [
      {
        name: 'PostgreSQL & Prisma Studio',
        desc: 'Local and cloud PostgreSQL instances managed with Prisma ORM, migrations, and interactive web visualizer.',
        badge: 'DATABASE',
        highlight: true,
      },
      {
        name: 'Postman & Thunder Client',
        desc: 'REST API endpoint testing, request payloads simulation, and automated bearer token validation.',
        badge: 'API TESTING',
      },
      {
        name: 'Figma',
        desc: 'UI/UX prototyping, vector icon styling, responsive layout specs, and token design system handoff.',
        badge: 'DESIGN',
      },
      {
        name: 'Notion & Obsidian',
        desc: 'Markdown knowledge base for architectural decision records (ADR), technical summaries, and sprint roadmaps.',
        badge: 'NOTES',
      },
    ],
  },
  {
    title: 'Cloud Infrastructure & Hosting',
    subtitle: 'Production hosting, serverless databases, and deployment pipelines',
    icon: <CloudQueueIcon sx={{ fontSize: 24 }} />,
    accentColor: '#A855F7',
    items: [
      {
        name: 'Vercel Edge Platform',
        desc: 'Automated CI/CD git pushes, serverless functions, and ISR caching for Next.js App Router applications.',
        badge: 'HOSTING',
        highlight: true,
      },
      {
        name: 'Neon Serverless PostgreSQL',
        desc: 'Autoscaling cloud PostgreSQL database with connection pooling and instant branch rollouts.',
        badge: 'STORAGE',
      },
      {
        name: 'Docker Containers',
        desc: 'Containerization for local development parity, microservices, and reproducible production environments.',
        badge: 'DEVOPS',
      },
    ],
  },
];

export default function UsesPage() {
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
          <TerminalIcon sx={{ fontSize: 15, color: '#10B981' }} />
          <Typography
            sx={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#34D399',
              letterSpacing: '0.1em',
            }}
          >
            DEVELOPER ARSENAL & TOOLING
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
          What I Use Daily
        </Typography>

        <Typography
          sx={{
            color: 'var(--text-muted)',
            fontSize: { xs: '0.94rem', md: '1.05rem' },
            maxWidth: 680,
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          A curated catalog of the hardware, terminal setup, editor configurations, and software
          tools I rely on to design, engineer, and ship web applications.
        </Typography>
      </Box>

      {/* Categories Grid */}
      <Stack spacing={5} sx={{ mb: 10 }}>
        {USES_DATA.map((cat, idx) => (
          <Paper
            key={idx}
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: '20px',
              bgcolor: 'var(--surface-card)',
              border: '1px solid var(--border-card)',
              transition: 'all 0.25s ease',
              '&:hover': {
                borderColor: `${cat.accentColor}55`,
                boxShadow: `0 12px 36px rgba(0, 0, 0, 0.2)`,
              },
            }}
          >
            {/* Category Header */}
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: `${cat.accentColor}18`,
                  color: cat.accentColor,
                  border: `1px solid ${cat.accentColor}44`,
                }}
              >
                {cat.icon}
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: '1.15rem', md: '1.3rem' } }}>
                  {cat.title}
                </Typography>
                <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  {cat.subtitle}
                </Typography>
              </Box>
            </Stack>

            <Divider sx={{ mb: 3, borderColor: 'var(--border-card)' }} />

            {/* Category Items */}
            <Grid container spacing={2.5}>
              {cat.items.map((item, itemIdx) => (
                <Grid key={itemIdx} size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      p: 2.25,
                      height: '100%',
                      borderRadius: '14px',
                      bgcolor: item.highlight ? `${cat.accentColor}0A` : 'var(--surface-subtle)',
                      border: '1px solid',
                      borderColor: item.highlight ? `${cat.accentColor}33` : 'var(--border-card)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: cat.accentColor,
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <Box sx={{ mb: 1.5 }}>
                      <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                          {item.name}
                        </Typography>
                        {item.badge && (
                          <Chip
                            label={item.badge}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.62rem',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 700,
                              bgcolor: `${cat.accentColor}20`,
                              color: cat.accentColor,
                              border: `1px solid ${cat.accentColor}44`,
                            }}
                          />
                        )}
                      </Stack>
                      <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.55 }}>
                        {item.desc}
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
                      <CheckCircleOutlineIcon sx={{ fontSize: 13, color: cat.accentColor }} />
                      <Typography sx={{ fontSize: '0.68rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                        Verified Daily Gear
                      </Typography>
                    </Stack>
                  </Box>
                </Grid>
              ))}
            </Grid>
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
