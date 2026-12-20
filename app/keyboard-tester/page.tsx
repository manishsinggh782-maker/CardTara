import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('keyboard-tester', 'en', false);

export default function KeyboardTesterPage() {
  return <SlugPageDispatcher slug="keyboard-tester" lang="en" useLangPrefix={false} />;
}
