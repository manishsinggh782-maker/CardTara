import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('ai-privacy-scrubber', 'en', false);

export default function AiPrivacyScrubberPage() {
  return <SlugPageDispatcher slug="ai-privacy-scrubber" lang="en" useLangPrefix={false} />;
}
