"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { FileInput } from "@/components/ui/FileInput";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { downloadFile } from "@/lib/download-file";
import { formatFileSize } from "@/lib/format-file-size";
import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import {
  compressImage,
  getFormatLabel,
} from "./compress-image";
import {
  ACCEPTED_IMAGE_TYPES,
  DEFAULT_QUALITY,
  OUTPUT_FORMAT_OPTIONS,
  getOutputExtension,
  supportsQualitySetting,
  type OutputFormat,
} from "./constants";

export function ImageCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(DEFAULT_QUALITY);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("auto");
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [outputMimeType, setOutputMimeType] = useState<string | null>(null);
  const [qualityUsed, setQualityUsed] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;

    let cancelled = false;
    let nextPreviewUrl: string | null = null;

    async function processImage() {
      setIsProcessing(true);
      setError(null);

      try {
        const result = await compressImage(file!, {
          quality,
          outputFormat,
        });

        if (cancelled) return;

        nextPreviewUrl = URL.createObjectURL(result.blob);
        setCompressedBlob(result.blob);
        setOutputMimeType(result.mimeType);
        setQualityUsed(result.qualityUsed);
        setPreviewUrl((current) => {
          if (current) URL.revokeObjectURL(current);
          return nextPreviewUrl;
        });
      } catch {
        if (!cancelled) {
          setCompressedBlob(null);
          setOutputMimeType(null);
          setQualityUsed(null);
          setPreviewUrl(null);
          setError("Impossible de compresser cette image. Essayez un autre fichier.");
        }
      } finally {
        if (!cancelled) {
          setIsProcessing(false);
        }
      }
    }

    void processImage();

    return () => {
      cancelled = true;
      if (nextPreviewUrl) {
        URL.revokeObjectURL(nextPreviewUrl);
      }
    };
  }, [file, quality, outputFormat]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
    setError(null);

    if (!selectedFile) {
      setCompressedBlob(null);
      setOutputMimeType(null);
      setQualityUsed(null);
      setPreviewUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return null;
      });
    }
  }

  function handleDownload() {
    if (!compressedBlob || !file || !outputMimeType) return;

    const extension = getOutputExtension(outputMimeType);
    const baseName = file.name.replace(/\.[^.]+$/, "");
    downloadFile(compressedBlob, `${baseName}-compresse.${extension}`);
  }

  const sizeDifference =
    file && compressedBlob
      ? Math.round((1 - compressedBlob.size / file.size) * 100)
      : null;

  const resolvedFormatSupportsQuality =
    outputFormat === "auto"
      ? true
      : supportsQualitySetting(outputFormat);

  const showSizeWarning =
    sizeDifference !== null &&
    sizeDifference < 0 &&
    !isProcessing &&
    outputFormat === "image/png";

  return (
    <div className="flex flex-col gap-6">
      <FileInput
        label="Image"
        accept={ACCEPTED_IMAGE_TYPES}
        onChange={handleFileChange}
        hint="JPEG, PNG ou WebP. Le traitement se fait localement dans votre navigateur."
      />

      {file ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3">
            <p className="text-sm text-secondary/70">Poids original</p>
            <p className="mt-1 text-lg font-semibold text-secondary">
              {formatFileSize(file.size)}
            </p>
          </div>
          <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3">
            <p className="text-sm text-secondary/70">Poids compressé</p>
            <p className="mt-1 text-lg font-semibold text-secondary">
              {isProcessing
                ? "Traitement…"
                : compressedBlob
                  ? formatFileSize(compressedBlob.size)
                  : "—"}
            </p>
            {sizeDifference !== null && !isProcessing ? (
              <p className="mt-1 text-xs text-secondary/50">
                {sizeDifference > 0
                  ? `Réduction de ${sizeDifference}%`
                  : sizeDifference < 0
                    ? `Fichier plus lourd de ${Math.abs(sizeDifference)}%`
                    : "Poids identique"}
              </p>
            ) : null}
            {outputMimeType && !isProcessing ? (
              <p className="mt-1 text-xs text-secondary/50">
                Format de sortie : {getFormatLabel(outputMimeType)}
                {qualityUsed !== null
                  ? ` · Qualité appliquée : ${Math.round(qualityUsed * 100)}%`
                  : null}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <Input
        label="Qualité"
        type="range"
        min={0.35}
        max={1}
        step={0.05}
        value={quality}
        onChange={(event) => setQuality(Number(event.target.value))}
        disabled={!file || !resolvedFormatSupportsQuality}
        hint={
          !resolvedFormatSupportsQuality
            ? "Le format PNG ne permet pas de réduire le poids efficacement."
            : "La qualité est ajustée automatiquement si le fichier reste trop lourd."
        }
      />

      <Select
        label="Format de sortie"
        value={outputFormat}
        onChange={(event) => setOutputFormat(event.target.value as OutputFormat)}
        options={OUTPUT_FORMAT_OPTIONS.map((option) => ({
          value: option.value,
          label: option.label,
        }))}
        disabled={!file}
      />

      {showSizeWarning ? (
        <Alert variant="warning" title="Compression limitée">
          Le PNG conserve tous les détails de l&apos;image. Choisissez WebP ou JPEG
          pour réduire significativement le poids.
        </Alert>
      ) : null}

      {error ? <Alert variant="error">{error}</Alert> : null}

      {previewUrl && !isProcessing ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-secondary">Aperçu</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Aperçu de l'image compressée"
            className="max-h-80 w-full rounded-lg border border-secondary/10 bg-background object-contain"
          />
        </div>
      ) : null}

      <Button
        type="button"
        onClick={handleDownload}
        disabled={!compressedBlob || isProcessing}
      >
        <Download className="size-4" aria-hidden="true" />
        Télécharger l&apos;image compressée
      </Button>
    </div>
  );
}
