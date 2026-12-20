import React from 'react';
import { WORKSHEET_STARTER_TEMPLATES } from '@/data/worksheetTemplates';
import { SITE_CONFIG } from '@/lib/config/site';
import { JsonLd } from '@/components/common/JsonLd';

export function WorksheetSeoBlock() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free Printable Worksheet Templates for Teachers & Parents',
    description:
      '12 ready-to-print worksheet starters including Math Addition, Analog Clock Quiz, Custom Name Tracing, Cursive Practice, Hindi Matra Abhyas, Word Search, Kids Sudoku, and Printable Mazes.',
    numberOfItems: WORKSHEET_STARTER_TEMPLATES.length,
    itemListElement: WORKSHEET_STARTER_TEMPLATES.map((tpl, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'LearningResource',
        name: tpl.title,
        description: tpl.description,
        educationalLevel: tpl.gradeTag,
        learningResourceType: 'Worksheet',
        isAccessibleForFree: true,
        url: `${SITE_CONFIG.url}/teacher-worksheet-maker#${tpl.id}`,
      },
    })),
  };

  return (
    <section
      aria-label="Printable Worksheet Templates Directory"
      className="mt-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 p-5"
    >
      <JsonLd data={schema} />

      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2 className="text-base font-bold text-zinc-950 dark:text-white">
          Printable Worksheet Pack Directory ({WORKSHEET_STARTER_TEMPLATES.length} Ready Starters)
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          A4 &amp; US Letter · Instant Answer Keys · Multi-page PDF export
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
        {WORKSHEET_STARTER_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            id={tpl.id}
            className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 px-3 py-2.5 text-zinc-700 dark:text-zinc-300"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {tpl.title}
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
                {tpl.categoryLabel} · {tpl.gradeTag}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
              {tpl.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
