import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('arrows-signs', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="arrows-signs" lang="en" useLangPrefix={false} />;
}
