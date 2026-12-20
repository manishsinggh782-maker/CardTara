import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('emojis', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="emojis" lang="en" useLangPrefix={false} />;
}
