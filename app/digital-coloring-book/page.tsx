import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('digital-coloring-book', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="digital-coloring-book" lang="en" useLangPrefix={false} />;
}
