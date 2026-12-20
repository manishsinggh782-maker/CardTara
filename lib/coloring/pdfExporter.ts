/**
 * Pure client-side binary PDF 1.4 generator with zero external dependencies.
 * Embeds a high-resolution JPEG coloring page proportionally centered on an
 * A4 Portrait (595.28 x 841.89 pt) or A4 Landscape (841.89 x 595.28 pt) page
 * with clean margins and zero cropping.
 */

export type PdfOrientation = 'portrait' | 'landscape';

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function generateA4PdfBlobFromCanvas(
  sourceCanvas: HTMLCanvasElement,
  orientation: PdfOrientation = 'portrait'
): Blob {
  // Ensure opaque white canvas for JPEG embedding inside PDF
  const pdfCanvas = document.createElement('canvas');
  pdfCanvas.width = sourceCanvas.width;
  pdfCanvas.height = sourceCanvas.height;
  const ctx = pdfCanvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, pdfCanvas.width, pdfCanvas.height);
  ctx.drawImage(sourceCanvas, 0, 0);

  const jpegDataUrl = pdfCanvas.toDataURL('image/jpeg', 0.94);
  const base64Part = jpegDataUrl.split(',')[1] || '';
  const jpegBytes = base64ToUint8Array(base64Part);

  const pageWidth = orientation === 'portrait' ? 595.28 : 841.89;
  const pageHeight = orientation === 'portrait' ? 841.89 : 595.28;
  const margin = 32;

  const maxDrawW = pageWidth - margin * 2;
  const maxDrawH = pageHeight - margin * 2;
  const aspect = pdfCanvas.width / pdfCanvas.height;

  let drawW = maxDrawW;
  let drawH = drawW / aspect;
  if (drawH > maxDrawH) {
    drawH = maxDrawH;
    drawW = drawH * aspect;
  }

  const offsetX = (pageWidth - drawW) / 2;
  const offsetY = (pageHeight - drawH) / 2;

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
    pushStr(`\nendobj\n`);
  };

  // PDF Header
  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  // 2: Pages
  startObj(2);
  pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  endObj();

  // 3: Page
  startObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(
      2
    )}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`
  );
  endObj();

  // 4: Image XObject (DCTDecode = JPEG)
  startObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${pdfCanvas.width} /Height ${pdfCanvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream');
  endObj();

  // 5: Page Content Stream
  const contentStream = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${offsetX.toFixed(
    2
  )} ${offsetY.toFixed(2)} cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);
  startObj(5);
  pushStr(`<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream');
  endObj();

  // Xref table
  const xrefStart = currentOffset;
  pushStr('xref\n0 6\n');
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= 5; i++) {
    const offStr = String(offsets[i]).padStart(10, '0');
    pushStr(`${offStr} 00000 n \n`);
  }

  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  const blobParts: BlobPart[] = chunks.map(
    (c) => new Uint8Array(c).buffer as ArrayBuffer
  );
  return new Blob(blobParts, { type: 'application/pdf' });
}

export function downloadPdfBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
