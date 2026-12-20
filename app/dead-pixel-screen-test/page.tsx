import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('dead-pixel-screen-test', 'en', false);

export default function DeadPixelScreenTestPage() {
  return <SlugPageDispatcher slug="dead-pixel-screen-test" lang="en" useLangPrefix={false} />;
}
