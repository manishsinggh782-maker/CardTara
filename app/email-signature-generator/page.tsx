import type { Metadata } from 'next';
import { buildSlugMetadata } from '@/lib/seo/metadata';
import { SlugPageDispatcher } from '@/components/pages/SlugPageDispatcher';

export const metadata: Metadata = buildSlugMetadata('email-signature-generator', 'en', false);

export default function EmailSignatureGeneratorPage() {
  return <SlugPageDispatcher slug="email-signature-generator" lang="en" useLangPrefix={false} />;
}
