import React from 'react';
import type { Metadata } from 'next';
import { buildHomeMetadata } from '@/lib/seo/metadata';
import { SiteShell } from '@/components/layout/SiteShell';
import { HomeView } from '@/components/home/HomeView';

export const metadata: Metadata = buildHomeMetadata('en', false);

export default function HomePage() {
  return (
    <SiteShell lang="en" useLangPrefix={false}>
      <HomeView lang="en" useLangPrefix={false} />
    </SiteShell>
  );
}
