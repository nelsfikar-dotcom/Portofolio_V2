import React from 'react';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import MediaManager from '@/components/admin/MediaManager';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const instant = false;

export default async function AdminMediaPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const mediaList = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <AdminShell adminEmail={session.email}>
      <MediaManager initialMedia={mediaList} />
    </AdminShell>
  );
}
