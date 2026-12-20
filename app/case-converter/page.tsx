import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('case-converter', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="case-converter" lang="en" useLangPrefix={false} />;
}
