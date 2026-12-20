import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('kaomoji', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="kaomoji" lang="en" useLangPrefix={false} />;
}
