import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('roblox-nickname-generator', 'en', false);

export default function Page() {
  return <SlugPageDispatcher slug="roblox-nickname-generator" lang="en" useLangPrefix={false} />;
}
