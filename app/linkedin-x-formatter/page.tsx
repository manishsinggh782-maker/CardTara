import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('linkedin-x-formatter', 'en', false);

export default function LinkedinXFormatterPage() {
  return <SlugPageDispatcher slug="linkedin-x-formatter" lang="en" useLangPrefix={false} />;
}
