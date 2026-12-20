import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('greeting-card-maker', 'en', false);

export default function GreetingCardMakerPage() {
  return <SlugPageDispatcher slug="greeting-card-maker" lang="en" useLangPrefix={false} />;
}
