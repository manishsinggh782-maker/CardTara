import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('car-speed-test', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="car-speed-test" lang="en" useLangPrefix={false} />;
}
