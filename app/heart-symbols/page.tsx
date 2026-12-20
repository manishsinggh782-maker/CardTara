import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('heart-symbols', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="heart-symbols" lang="en" useLangPrefix={false} />;
}
