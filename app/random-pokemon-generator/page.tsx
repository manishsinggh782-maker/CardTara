import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('random-pokemon-generator', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="random-pokemon-generator" lang="en" useLangPrefix={false} />;
}
