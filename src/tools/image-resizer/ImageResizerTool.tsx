"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { FileInput } from "@/components/ui/FileInput";
import { Input } from "@/components/ui/Input";
import { downloadFile } from "@/lib/download-file";
import { loadImageFromFile } from "@/lib/load-image-from-file";
import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ACCEPTED_IMAGE_TYPES,
  calculateProportionalSize,
  getOutputExtension,
} from "./constants";
import { resizeImage } from "./resize-image";

export function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [keepAspectRatio, setKeepAspectRatio] = useState(true);
  const [resizedBlob, setResizedBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputMimeType, setOutputMimeType] = useState("image/jpeg");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!file || !originalSize) return;

    const nextWidth = Number(width);
    const nextHeight = Number(height);

    if (
      !Number.isFinite(nextWidth) ||
      !Number.isFinite(nextHeight) ||
      nextWidth < 1 ||
      nextHeight < 1
    ) {
      return;
    }

    let cancelled = false;
    let nextPreviewUrl: string | null = null;

    async function processImage() {
      setIsProcessing(true);
      setError(null);

      try {
        const result = await resizeImage(file!, {
          width: Math.round(nextWidth),
          height: Math.round(nextHeight),
        });

        if (cancelled) return;

        nextPreviewUrl = URL.createObjectURL(result.blob);
        setResizedBlob(result.blob);
        setOutputMimeType(result.mimeType);
        setPreviewUrl((current) => {
          if (current) URL.revokeObjectURL(current);
          return nextPreviewUrl;
        });
      } catch {
        if (!cancelled) {
          setResizedBlob(null);
          setPreviewUrl(null);
          setError("Impossible de redimensionner cette image.");
        }
      } finally {
        if (!cancelled) {
          setIsProcessing(false);
        }
      }
    }

    const timeoutId = window.setTimeout(() => {
      void processImage();
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      if (nextPreviewUrl) {
        URL.revokeObjectURL(nextPreviewUrl);
      }
    };
  }, [file, originalSize, width, height]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
    setError(null);

    if (!selectedFile) {
      setOriginalSize(null);
      setWidth("");
      setHeight("");
      setResizedBlob(null);
      setPreviewUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return null;
      });
      return;
    }

    try {
      const image = await loadImageFromFile(selectedFile);
      const nextWidth = image.naturalWidth;
      const nextHeight = image.naturalHeight;

      setOriginalSize({ width: nextWidth, height: nextHeight });
      setWidth(String(nextWidth));
      setHeight(String(nextHeight));
    } catch {
      setOriginalSize(null);
      setError("Impossible de lire cette image.");
    }
  }

  function updateWidth(value: string) {
    setWidth(value);

    if (!keepAspectRatio || !originalSize) return;

    const nextWidth = Number(value);
    if (!Number.isFinite(nextWidth) || nextWidth < 1) return;

    const proportional = calculateProportionalSize(
      originalSize.width,
      originalSize.height,
      nextWidth,
      0,
      "width",
    );

    setHeight(String(proportional.height));
  }

  function updateHeight(value: string) {
    setHeight(value);

    if (!keepAspectRatio || !originalSize) return;

    const nextHeight = Number(value);
    if (!Number.isFinite(nextHeight) || nextHeight < 1) return;

    const proportional = calculateProportionalSize(
      originalSize.width,
      originalSize.height,
      0,
      nextHeight,
      "height",
    );

    setWidth(String(proportional.width));
  }

  function handleDownload() {
    if (!resizedBlob || !file) return;

    const extension = getOutputExtension(outputMimeType);
    const baseName = file.name.replace(/\.[^.]+$/, "");
    downloadFile(resizedBlob, `${baseName}-${width}x${height}.${extension}`);
  }

  return (
    <div className="flex flex-col gap-6">
      <FileInput
        label="Image"
        accept={ACCEPTED_IMAGE_TYPES}
        onChange={handleFileChange}
        hint="JPEG, PNG ou WebP. Le redimensionnement se fait localement dans votre navigateur."
      />

      {originalSize ? (
        <p className="text-sm text-secondary/70">
          Dimensions originales : {originalSize.width} × {originalSize.height} px
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Largeur (px)"
          type="number"
          min={1}
          value={width}
          onChange={(event) => updateWidth(event.target.value)}
          disabled={!file}
        />
        <Input
          label="Hauteur (px)"
          type="number"
          min={1}
          value={height}
          onChange={(event) => updateHeight(event.target.value)}
          disabled={!file}
        />
      </div>

      <Checkbox
        label="Conserver les proportions"
        checked={keepAspectRatio}
        onChange={(event) => setKeepAspectRatio(event.target.checked)}
        disabled={!file}
      />

      {error ? <Alert variant="error">{error}</Alert> : null}

      {previewUrl && !isProcessing ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-secondary">Aperçu</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Aperçu de l'image redimensionnée"
            className="max-h-80 w-full rounded-lg border border-secondary/10 bg-background object-contain"
          />
        </div>
      ) : null}

      <Button
        type="button"
        onClick={handleDownload}
        disabled={!resizedBlob || isProcessing}
      >
        <Download className="size-4" aria-hidden="true" />
        Télécharger l&apos;image redimensionnée
      </Button>
    </div>
  );
}
