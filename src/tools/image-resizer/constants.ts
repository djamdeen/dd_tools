export const TOOL_ID = "image-resizer";

export const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp";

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

export function calculateProportionalSize(
  originalWidth: number,
  originalHeight: number,
  nextWidth: number,
  nextHeight: number,
  changedField: "width" | "height",
): { width: number; height: number } {
  const ratio = originalWidth / originalHeight;

  if (changedField === "width") {
    return {
      width: nextWidth,
      height: Math.max(1, Math.round(nextWidth / ratio)),
    };
  }

  return {
    width: Math.max(1, Math.round(nextHeight * ratio)),
    height: nextHeight,
  };
}
