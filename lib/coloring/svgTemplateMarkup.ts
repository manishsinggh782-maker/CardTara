import type { ColoringTemplate, SvgRegionElement, SvgStrokeElement } from '@/data/coloringTemplates';

export function escapeXmlAttr(val: string | number): string {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSvgAttrs(attrs: Record<string, string | number>): string {
  return Object.entries(attrs)
    .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
    .join(' ');
}

export function buildRegionSvgMarkup(
  regions: SvgRegionElement[],
  fills: Record<string, string>,
  mode: 'fills-only' | 'outlines-only',
  transparentBg: boolean,
  strokeWidth = 5
): string {
  return regions
    .map((r) => {
      const attrs = renderSvgAttrs(r.attrs);
      if (mode === 'fills-only') {
        const fill = fills[r.id];
        const resolvedFill = fill || (transparentBg ? 'none' : '#FFFFFF');
        return `<${r.tag} ${attrs} fill="${escapeXmlAttr(resolvedFill)}" stroke="none" />`;
      }
      return `<${r.tag} ${attrs} fill="none" stroke="#111827" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    })
    .join('');
}

export function buildDetailSvgMarkup(
  details: SvgStrokeElement[],
  strokeWidth = 4.5
): string {
  return details
    .map((d) => {
      const attrs = renderSvgAttrs(d.attrs);
      const fill = d.fill ? escapeXmlAttr(d.fill) : 'none';
      const stroke = d.fill && d.fill !== 'none' ? 'none' : '#111827';
      return `<${d.tag} ${attrs} fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    })
    .join('');
}

export function buildBlankPrintableSvg(template: ColoringTemplate, size = 600): string {
  const regions = buildRegionSvgMarkup(template.regions, {}, 'outlines-only', false, 4.8);
  const details = buildDetailSvgMarkup(template.details, 4.2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${escapeXmlAttr(
    template.viewBox
  )}" width="${size}" height="${size}" role="img" aria-label="${escapeXmlAttr(
    template.title
  )} printable coloring page"><rect x="0" y="0" width="600" height="600" fill="#FFFFFF" />${regions}${details}</svg>`;
}
