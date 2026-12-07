import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { DEFAULT_SEO_CONFIG, type SeoConfig } from '@/types/seo';

export async function getSeoConfig(): Promise<SeoConfig> {
  'use cache';
  cacheLife('hours');
  cacheTag('seo-config');

  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: 'seo_config' },
    });
    if (setting?.value) {
      return { ...DEFAULT_SEO_CONFIG, ...JSON.parse(setting.value) };
    }
  } catch (error) {
    console.warn('[Prisma] Could not fetch SEO config:', error);
  }

  return DEFAULT_SEO_CONFIG;
}
