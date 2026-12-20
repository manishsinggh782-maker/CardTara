'use client';

import React from 'react';
import { ColoringTemplate, SvgRegionElement, SvgStrokeElement } from '@/data/coloringTemplates';

function renderSvgElement(
  tag: SvgRegionElement['tag'] | SvgStrokeElement['tag'],
  attrs: Record<string, string | number>,
  key: string,
  extraProps: React.SVGProps<SVGElement>
) {
  const props = { ...attrs, ...extraProps, key } as Record<string, unknown>;
  switch (tag) {
    case 'path':
      return <path {...(props as React.SVGProps<SVGPathElement>)} key={key} />;
    case 'circle':
      return <circle {...(props as React.SVGProps<SVGCircleElement>)} key={key} />;
    case 'ellipse':
      return <ellipse {...(props as React.SVGProps<SVGEllipseElement>)} key={key} />;
    case 'rect':
      return <rect {...(props as React.SVGProps<SVGRectElement>)} key={key} />;
    case 'polygon':
      return <polygon {...(props as React.SVGProps<SVGPolygonElement>)} key={key} />;
    case 'line':
      return <line {...(props as React.SVGProps<SVGLineElement>)} key={key} />;
  }
}

export function TemplateSvgPreview({
  template,
  className = 'w-full h-full',
  strokeWidth = 4.5,
}: {
  template: ColoringTemplate;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox={template.viewBox}
      className={className}
      role="img"
      aria-label={`${template.title} coloring template`}
    >
      <rect x="0" y="0" width="600" height="600" fill="#FFFFFF" />
      {template.regions.map((region) =>
        renderSvgElement(region.tag, region.attrs, `preview-r-${region.id}`, {
          fill: '#FFFFFF',
          stroke: '#111827',
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      )}
      {template.details.map((detail, idx) =>
        renderSvgElement(detail.tag, detail.attrs, `preview-d-${idx}`, {
          fill: detail.fill || 'none',
          stroke: detail.fill && detail.fill !== 'none' ? 'none' : '#111827',
          strokeWidth: strokeWidth - 0.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      )}
    </svg>
  );
}

export function TemplateSvgLayer({
  template,
  layer,
  fills,
  interactive = false,
  onRegionClick,
}: {
  template: ColoringTemplate;
  layer: 'fills' | 'outlines';
  fills: Record<string, string>;
  interactive?: boolean;
  onRegionClick?: (regionId: string) => void;
}) {
  if (layer === 'fills') {
    return (
      <svg
        viewBox={template.viewBox}
        className="w-full h-full block select-none"
        aria-label={`${template.title} color regions`}
      >
        {template.regions.map((region) => {
          const fillColor = fills[region.id] || 'transparent';
          return renderSvgElement(region.tag, region.attrs, `fill-${region.id}`, {
            fill: fillColor,
            stroke: 'none',
            style: interactive ? { cursor: 'pointer' } : undefined,
            onClick: interactive && onRegionClick ? () => onRegionClick(region.id) : undefined,
          });
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox={template.viewBox}
      className="w-full h-full block pointer-events-none select-none"
      aria-hidden="true"
    >
      {template.regions.map((region) =>
        renderSvgElement(region.tag, region.attrs, `outline-${region.id}`, {
          fill: 'none',
          stroke: '#111827',
          strokeWidth: 4.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      )}
      {template.details.map((detail, idx) =>
        renderSvgElement(detail.tag, detail.attrs, `detail-${idx}`, {
          fill: detail.fill || 'none',
          stroke: detail.fill && detail.fill !== 'none' ? 'none' : '#111827',
          strokeWidth: 4.2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      )}
    </svg>
  );
}
