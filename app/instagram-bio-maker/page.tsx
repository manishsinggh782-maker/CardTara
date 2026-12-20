import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('instagram-bio-maker', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="instagram-bio-maker" lang="en" useLangPrefix={false} />;
}
