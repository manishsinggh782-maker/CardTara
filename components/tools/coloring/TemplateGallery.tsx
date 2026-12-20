'use client';

import React, { useMemo, useState } from 'react';
import { Search, Paintbrush, Sparkles } from 'lucide-react';
import {
  COLORING_CATEGORIES,
  COLORING_TEMPLATES,
  ColoringCategory,
  ColoringTemplate,
} from '@/data/coloringTemplates';
import { TemplateSvgPreview } from './TemplateSvgPreview';

function TemplateCardThumbnail({ template }: { template: ColoringTemplate }) {
  const [useInlineFallback, setUseInlineFallback] = useState(false);

  if (useInlineFallback) {
    return <TemplateSvgPreview template={template} strokeWidth={5.2} />;
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/coloring-templates/${template.id}.svg`}
      alt={`${template.title} free printable coloring page outline`}
      width={600}
      height={600}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setUseInlineFallback(true)}
      className="w-full h-full object-contain block select-none"
    />
  );
}

export function TemplateGallery({
  onSelectTemplate,
  activeTemplateId,
}: {
  onSelectTemplate: (template: ColoringTemplate) => void;
  activeTemplateId?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ColoringCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COLORING_TEMPLATES.filter((t) => {
      const catOk = selectedCategory === 'all' || t.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-5">
      {/* Search + Category Tabs */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Coloring template categories">
          {COLORING_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mandala, rocket, duck..."
            aria-label="Search coloring templates"
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center">
          <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            No matching templates found
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Try clearing your search or switching back to All Templates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filtered.map((tpl) => {
            const isActive = activeTemplateId === tpl.id;
            return (
              <figure key={tpl.id} className="m-0 flex">
                <button
                  type="button"
                  onClick={() => onSelectTemplate(tpl)}
                  className={`group w-full text-left rounded-2xl border p-3 transition-all cursor-pointer flex flex-col bg-white dark:bg-zinc-900/90 hover:-translate-y-0.5 hover:shadow-md ${
                    isActive
                      ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500/60'
                  }`}
                >
                  <div className="aspect-square w-full rounded-xl overflow-hidden bg-white border border-zinc-200/80 dark:border-zinc-700/80 p-1.5 relative">
                    <TemplateCardThumbnail template={tpl} />
                    {tpl.featured && (
                      <span
                        title="Popular coloring template"
                        className="absolute top-2 right-2 w-6 h-6 rounded-lg bg-amber-500/90 text-white flex items-center justify-center shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <figcaption className="mt-2.5 flex-1 flex flex-col justify-between gap-1.5 w-full">
                    <div>
                      <h3 className="text-sm font-bold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                        {tpl.title}
                      </h3>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-0.5 leading-snug">
                        {tpl.description}
                      </p>
                    </div>

                    <div className="pt-1.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      <span className="tabular-nums">
                        {tpl.difficulty} · {tpl.regions.length} parts
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                        <Paintbrush className="w-3 h-3" />
                        Color
                      </span>
                    </div>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      )}
    </div>
  );
}
