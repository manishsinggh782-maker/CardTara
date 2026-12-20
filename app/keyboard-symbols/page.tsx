import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('keyboard-symbols', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="keyboard-symbols" lang="en" useLangPrefix={false} />;
}
