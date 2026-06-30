import { loadImageFromFile } from "@/lib/load-image-from-file";
import {
  MIN_QUALITY,
  type OutputFormat,
  supportsQualitySetting,
} from "./constants";

export type CompressImageOptions = {
  quality: number;
  outputFormat: OutputFormat;
};

export type CompressedImageResult = {
  blob: Blob;
  width: number;
  height: number;
  mimeType: string;
  qualityUsed: number | null;
};

function drawImageToCanvas(image: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Impossible de préparer le traitement de l'image.");
  }

  context.drawImage(image, 0, 0);
  return canvas;
}

function imageHasTransparency(image: HTMLImageElement): boolean {
  const canvas = drawImageToCanvas(image);
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) return true;

  const { width, height } = canvas;
  const pixelCount = width * height;
  const sampleStep = pixelCount > 2_000_000 ? 32 : pixelCount > 500_000 ? 16 : 4;
  const { data } = context.getImageData(0, 0, width, height);

  for (let index = 3; index < data.length; index += sampleStep * 4) {
    if (data[index] < 255) return true;
  }

  return false;
}

export function resolveCompressionMimeType(
  file: File,
  outputFormat: OutputFormat,
  hasTransparency: boolean,
): string {
  if (outputFormat !== "auto") return outputFormat;

  if (hasTransparency) {
    return "image/webp";
  }

  if (file.type === "image/jpeg") {
    return "image/jpeg";
  }

  return "image/webp";
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (!result) {
          reject(new Error("Impossible de compresser l'image."));
          return;
        }

        resolve(result);
      },
      mimeType,
      supportsQualitySetting(mimeType) ? quality : undefined,
    );
  });
}

function buildQualitySteps(targetQuality: number): number[] {
  const startQuality = Math.min(1, Math.max(MIN_QUALITY, targetQuality));
  const steps: number[] = [];

  for (
    let quality = startQuality;
    quality >= MIN_QUALITY;
    quality = Math.round((quality - 0.1) * 100) / 100
  ) {
    steps.push(quality);
  }

  if (steps[steps.length - 1] !== MIN_QUALITY) {
    steps.push(MIN_QUALITY);
  }

  return steps;
}

async function compressCanvas(
  canvas: HTMLCanvasElement,
  mimeType: string,
  targetQuality: number,
  originalSize: number,
): Promise<{ blob: Blob; qualityUsed: number | null }> {
  if (!supportsQualitySetting(mimeType)) {
    const blob = await canvasToBlob(canvas, mimeType);
    return { blob, qualityUsed: null };
  }

  let bestBlob: Blob | null = null;
  let bestQuality: number | null = null;

  for (const quality of buildQualitySteps(targetQuality)) {
    const blob = await canvasToBlob(canvas, mimeType, quality);

    if (!bestBlob || blob.size < bestBlob.size) {
      bestBlob = blob;
      bestQuality = quality;
    }

    if (blob.size <= originalSize) {
      return { blob, qualityUsed: quality };
    }
  }

  if (!bestBlob) {
    throw new Error("Impossible de compresser l'image.");
  }

  return { blob: bestBlob, qualityUsed: bestQuality };
}

export async function compressImage(
  file: File,
  options: CompressImageOptions,
): Promise<CompressedImageResult> {
  const image = await loadImageFromFile(file);
  const canvas = drawImageToCanvas(image);
  const hasTransparency =
    file.type === "image/png" || file.type === "image/webp"
      ? imageHasTransparency(image)
      : false;
  const mimeType = resolveCompressionMimeType(
    file,
    options.outputFormat,
    hasTransparency,
  );

  const { blob, qualityUsed } = await compressCanvas(
    canvas,
    mimeType,
    options.quality,
    file.size,
  );

  return {
    blob,
    width: canvas.width,
    height: canvas.height,
    mimeType,
    qualityUsed,
  };
}

export function getFormatLabel(mimeType: string): string {
  switch (mimeType) {
    case "image/png":
      return "PNG";
    case "image/webp":
      return "WebP";
    default:
      return "JPEG";
  }
}
