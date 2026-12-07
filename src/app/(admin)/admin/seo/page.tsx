import React from 'react';
import { getSeoConfig } from '@/lib/seo-config';
import SeoManager from '@/components/admin/SeoManager';

export const metadata = {
  title: 'SEO & OpenGraph Manager | Admin Console',
};

export default async function AdminSeoPage() {
  const config = await getSeoConfig();
  return <SeoManager initialConfig={config} />;
}
