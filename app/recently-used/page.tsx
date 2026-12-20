import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('recently-used', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="recently-used" lang="en" useLangPrefix={false} />;
}
