import React, { Suspense } from 'react';
import { Box } from '@mui/material';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { ExperienceProvider } from '@/context/ExperienceContext';
import CommandPalette from '@/components/public/CommandPalette';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <ExperienceProvider>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Suspense fallback={<Box sx={{ height: 72 }} />}>
          <Navbar />
        </Suspense>
        <Box component="main" sx={{ flexGrow: 1 }}>
          {children}
        </Box>
        <Footer />
        <CommandPalette />
      </Box>
    </ExperienceProvider>
  );
}
