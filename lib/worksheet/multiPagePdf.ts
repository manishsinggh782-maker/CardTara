import { PaperOrientation, PaperSize } from './types';

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function getPdfPagePoints(
  paperSize: PaperSize,
  orientation: PaperOrientation
): { width: number; height: number } {
  // A4: 595.28 x 841.89 pt | US Letter: 612 x 792 pt
  const baseW = paperSize === 'a4' ? 595.28 : 612;
  const baseH = paperSize === 'a4' ? 841.89 : 792;
  return orientation === 'portrait'
    ? { width: baseW, height: baseH }
    : { width: baseH, height: baseW };
}

/**
 * Pure zero-dependency multi-page PDF 1.4 binary builder.
 * Supports arbitrary page count, A4 or US Letter, Portrait or Landscape.
 */
export function generateMultiPagePdfFromCanvases(
  canvases: HTMLCanvasElement[],
  paperSize: PaperSize = 'a4',
  orientation: PaperOrientation = 'portrait'
): Blob {
  if (canvases.length === 0) {
    throw new Error('At least one worksheet page canvas is required for PDF export.');
  }

  const { width: pageWidth, height: pageHeight } = getPdfPagePoints(paperSize, orientation);
  const margin = 18;
  const maxDrawW = pageWidth - margin * 2;
  const maxDrawH = pageHeight - margin * 2;

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0 unused
  let currentOffset = 0;

  const pushStr = (s: string) => {
    const encoded = encoder.encode(s);
    chunks.push(encoded);
    currentOffset += encoded.length;
  };

  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    currentOffset += b.length;
  };

  const startObj = (id: number) => {
    offsets[id] = currentOffset;
    pushStr(`${id} 0 obj\n`);
  };

  const endObj = () => {
    pushStr('\nendobj\n');
  };

  // PDF Header
  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // Object allocation:
  // 1: Catalog
  // 2: Pages
  // For page i (0..N-1):
  //   pageObjId = 3 + i * 3
  //   imgObjId  = 3 + i * 3 + 1
  //   cntObjId  = 3 + i * 3 + 2
  const pageIds = canvases.map((_, i) => 3 + i * 3);

  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  startObj(2);
  pushStr(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${canvases.length} >>`);
  endObj();

  canvases.forEach((sourceCanvas, i) => {
    const pageObjId = 3 + i * 3;
    const imgObjId = pageObjId + 1;
    const cntObjId = pageObjId + 2;

    // Flatten onto crisp white paper canvas
    const pdfCanvas = document.createElement('canvas');
    pdfCanvas.width = sourceCanvas.width;
    pdfCanvas.height = sourceCanvas.height;
    const ctx = pdfCanvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, pdfCanvas.width, pdfCanvas.height);
    ctx.drawImage(sourceCanvas, 0, 0);

    const jpegDataUrl = pdfCanvas.toDataURL('image/jpeg', 0.92);
    const base64Part = jpegDataUrl.split(',')[1] || '';
    const jpegBytes = base64ToUint8Array(base64Part);

    const aspect = pdfCanvas.width / pdfCanvas.height;
    let drawW = maxDrawW;
    let drawH = drawW / aspect;
    if (drawH > maxDrawH) {
      drawH = maxDrawH;
      drawW = drawH * aspect;
    }
    const offsetX = (pageWidth - drawW) / 2;
    const offsetY = (pageHeight - drawH) / 2;

    startObj(pageObjId);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(
        2
      )}] /Resources << /XObject << /Im0 ${imgObjId} 0 R >> >> /Contents ${cntObjId} 0 R >>`
    );
    endObj();

    startObj(imgObjId);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${pdfCanvas.width} /Height ${pdfCanvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream');
    endObj();

    const contentStream = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${offsetX.toFixed(
      2
    )} ${offsetY.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);
    startObj(cntObjId);
    pushStr(`<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream');
    endObj();
  });

  const totalObjects = 2 + canvases.length * 3;
  const xrefStart = currentOffset;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    const offStr = String(offsets[i]).padStart(10, '0');
    pushStr(`${offStr} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );

  const blobParts: BlobPart[] = chunks.map((c) => new Uint8Array(c).buffer as ArrayBuffer);
  return new Blob(blobParts, { type: 'application/pdf' });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
