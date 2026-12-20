import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('height-comparison', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="height-comparison" lang="en" useLangPrefix={false} />;
}
