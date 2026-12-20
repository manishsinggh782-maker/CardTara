import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('word-puzzle-games', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="word-puzzle-games" lang="en" useLangPrefix={false} />;
}
