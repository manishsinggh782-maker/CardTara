import React from 'react';
import { COLORING_TEMPLATES } from '@/data/coloringTemplates';
import { SITE_CONFIG } from '@/lib/config/site';
import { JsonLd } from '@/components/common/JsonLd';

export function ColoringTemplatesSeoBlock() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free Online Printable Coloring Book Templates (42 SVG Pages)',
    description:
      '42 original free printable coloring pages across Animals, Vehicles & Space, Fantasy, Nature, Mandalas, and Kawaii Food. Color online or download A4 PDF.',
    numberOfItems: COLORING_TEMPLATES.length,
    itemListElement: COLORING_TEMPLATES.map((tpl, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'ImageObject',
        name: `${tpl.title} Coloring Page`,
        caption: tpl.description,
        contentUrl: `${SITE_CONFIG.url}/coloring-templates/${tpl.id}.svg`,
        thumbnailUrl: `${SITE_CONFIG.url}/coloring-templates/${tpl.id}.svg`,
        encodingFormat: 'image/svg+xml',
        width: 600,
        height: 600,
        isAccessibleForFree: true,
      },
    })),
  };

  return (
    <section
      aria-label="Printable Coloring Page Directory"
      className="mt-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 p-5"
    >
      <JsonLd data={itemListSchema} />

      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2 className="text-base font-bold text-zinc-950 dark:text-white">
          Printable Coloring Pages Index ({COLORING_TEMPLATES.length} Free SVG Sheets)
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Direct vector outlines · A4 Print &amp; PNG/WebP/PDF export
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
        {COLORING_TEMPLATES.map((tpl) => (
          <a
            key={tpl.id}
            href={`/coloring-templates/${tpl.id}.svg`}
            download={`${tpl.id}-coloring-page.svg`}
            title={`Download ${tpl.title} blank SVG coloring sheet`}
            className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 px-2.5 py-2 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate"
          >
            {tpl.title}
          </a>
        ))}
      </div>
    </section>
  );
}
