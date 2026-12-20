import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('aesthetic-symbols', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="aesthetic-symbols" lang="en" useLangPrefix={false} />;
}
