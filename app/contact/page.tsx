import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('contact', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="contact" lang="en" useLangPrefix={false} />;
}
