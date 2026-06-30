import { loadImageFromFile } from "@/lib/load-image-from-file";

export type ResizeImageOptions = {
  width: number;
  height: number;
};

export type ResizedImageResult = {
  blob: Blob;
  width: number;
  height: number;
  mimeType: string;
};

export async function resizeImage(
  file: File,
  options: ResizeImageOptions,
): Promise<ResizedImageResult> {
  const image = await loadImageFromFile(file);
  const canvas = document.createElement("canvas");
  canvas.width = options.width;
  canvas.height = options.height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Impossible de préparer le redimensionnement.");
  }

  context.drawImage(image, 0, 0, options.width, options.height);

  const mimeType =
    file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp"
      ? file.type
      : "image/jpeg";

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (!result) {
          reject(new Error("Impossible de redimensionner l'image."));
          return;
        }

        resolve(result);
      },
      mimeType,
      mimeType === "image/png" ? undefined : 0.92,
    );
  });

  return {
    blob,
    width: options.width,
    height: options.height,
    mimeType,
  };
}
