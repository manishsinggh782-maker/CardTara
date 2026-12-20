import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('teacher-worksheet-maker', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="teacher-worksheet-maker" lang="en" useLangPrefix={false} />;
}
