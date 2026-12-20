import { NextRequest, NextResponse } from 'next/server';
import { COLORING_TEMPLATES } from '@/data/coloringTemplates';
import { buildBlankPrintableSvg } from '@/lib/coloring/svgTemplateMarkup';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.svg$/i, '').toLowerCase();
  const template = COLORING_TEMPLATES.find((t) => t.id === cleanId);

  if (!template) {
    return NextResponse.json({ error: 'Coloring template not found' }, { status: 404 });
  }

  const svg = buildBlankPrintableSvg(template, 600);

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
