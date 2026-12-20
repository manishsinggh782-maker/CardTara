declare module 'gifenc' {
  export type PaletteRGB = number[][];

  export interface GifFrameOptions {
    transparent?: boolean;
    transparentIndex?: number;
    delay?: number;
    palette?: PaletteRGB | null;
    repeat?: number;
    colorDepth?: number;
    dispose?: number;
    first?: boolean;
  }

  export interface GifEncoderInstance {
    reset: () => void;
    finish: () => void;
    bytes: () => Uint8Array;
    bytesView: () => Uint8Array;
    buffer: ArrayBuffer;
    writeHeader: () => void;
    writeFrame: (
      index: Uint8Array | Uint16Array,
      width: number,
      height: number,
      opts?: GifFrameOptions
    ) => void;
  }

  export function GIFEncoder(opt?: {
    initialCapacity?: number;
    auto?: boolean;
  }): GifEncoderInstance;

  export function quantize(
    rgba: Uint8Array | Uint8ClampedArray,
    maxColors: number,
    options?: {
      format?: 'rgb565' | 'rgb444' | 'rgba4444';
      oneBitAlpha?: boolean | number;
      clearAlpha?: boolean;
      clearAlphaThreshold?: number;
      clearAlphaColor?: number;
    }
  ): PaletteRGB;

  export function applyPalette(
    rgba: Uint8Array | Uint8ClampedArray,
    palette: PaletteRGB,
    format?: 'rgb565' | 'rgb444' | 'rgba4444'
  ): Uint8Array;
}
