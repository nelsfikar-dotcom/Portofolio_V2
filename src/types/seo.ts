export interface SeoConfig {
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogImageUrl: string;
  twitterHandle: string;
  googleSiteVerification?: string;
}

export const DEFAULT_SEO_CONFIG: SeoConfig = {
  defaultTitle: 'Dzulfikar Tadah — Fullstack Software Engineer & Architect',
  titleTemplate: '%s | Dzulfikar Tadah',
  defaultDescription:
    'Personal Digital Experience and engineering portfolio of Dzulfikar Tadah (@NelsFikar). Building modular, high-performance web applications with Next.js 16, React 19, TypeScript, and PostgreSQL.',
  keywords:
    'Dzulfikar Tadah, NelsFikar, Fullstack Developer, Next.js 16, React 19, TypeScript, PostgreSQL, Prisma ORM, Software Engineer, Indonesia Developer',
  canonicalUrl: 'https://dzulfikar.dev',
  ogImageUrl: '/me.png',
  twitterHandle: '@dzulfkar._',
  googleSiteVerification: '',
};
