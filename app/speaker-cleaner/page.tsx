import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('speaker-cleaner', 'en', false);

export default function SpeakerCleanerPage() {
  return <SlugPageDispatcher slug="speaker-cleaner" lang="en" useLangPrefix={false} />;
}
