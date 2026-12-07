import React from 'react';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import SiteSettingsManager from '@/components/admin/SiteSettingsManager';
import { getAdminSession } from '@/lib/auth';
import { getSiteSettings } from '@/lib/admin-actions';

export const instant = false;

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const settings = await getSiteSettings();

  return (
    <AdminShell adminEmail={session.email}>
      <SiteSettingsManager initialSettings={settings} />
    </AdminShell>
  );
}
