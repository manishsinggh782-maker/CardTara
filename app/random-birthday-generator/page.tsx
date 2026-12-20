import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('random-birthday-generator', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="random-birthday-generator" lang="en" useLangPrefix={false} />;
}
