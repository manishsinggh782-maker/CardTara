import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('mic-webcam-tester', 'en', false);

export default function MicWebcamTesterPage() {
  return <SlugPageDispatcher slug="mic-webcam-tester" lang="en" useLangPrefix={false} />;
}
