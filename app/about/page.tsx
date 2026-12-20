import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('about', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="about" lang="en" useLangPrefix={false} />;
}
