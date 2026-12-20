import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('discord-timestamp-generator', 'en', false);

export default function DiscordTimestampGeneratorPage() {
  return <SlugPageDispatcher slug="discord-timestamp-generator" lang="en" useLangPrefix={false} />;
}
