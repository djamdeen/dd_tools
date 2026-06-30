export const TOOL_ID = "image-compressor";

export const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp";
export const DEFAULT_QUALITY = 0.75;
export const MIN_QUALITY = 0.35;

export type OutputFormat = "auto" | "image/jpeg" | "image/webp" | "image/png";

export const OUTPUT_FORMAT_OPTIONS = [
  {
    value: "auto",
    label: "Automatique (WebP ou JPEG selon l'image)",
  },
  { value: "image/jpeg", label: "JPEG" },
  { value: "image/webp", label: "WebP" },
  { value: "image/png", label: "PNG (sans perte, peu de gain)" },
] as const;

export function getOutputExtension(mimeType: string): string {
  switch (mimeType) {
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    default:
      return "jpg";
  }
}

export function supportsQualitySetting(mimeType: string): boolean {
  return mimeType === "image/jpeg" || mimeType === "image/webp";
}
