import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { AppThemeProvider } from '@/theme/theme';
import { getSeoConfig } from '@/lib/seo-config';
import './global.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoConfig();
  const siteUrl = seo.canonicalUrl || 'https://dzulfikar.dev';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: seo.defaultTitle,
      template: seo.titleTemplate,
    },
    description: seo.defaultDescription,
    keywords: seo.keywords ? seo.keywords.split(',').map((k) => k.trim()) : undefined,
    authors: [{ name: 'Dzulfikar Tadah' }],
    creator: 'Dzulfikar Tadah',
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: siteUrl,
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      siteName: 'Dzulfikar Tadah Portfolio',
      images: seo.ogImageUrl ? [{ url: seo.ogImageUrl, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      creator: seo.twitterHandle,
      images: seo.ogImageUrl ? [seo.ogImageUrl] : undefined,
    },
    verification: seo.googleSiteVerification
      ? { google: seo.googleSiteVerification }
      : undefined,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <AppRouterCacheProvider>
          <AppThemeProvider>{children}</AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
