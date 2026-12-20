import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('discord-name-generator', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="discord-name-generator" lang="en" useLangPrefix={false} />;
}
