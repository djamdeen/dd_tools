"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Textarea } from "@/components/ui/Textarea";
import { Download } from "lucide-react";
import { useState } from "react";
import { generateQrCodeDataUrl } from "./generate-qr-code";

export function QrCodeGeneratorTool() {
  const [content, setContent] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    const trimmed = content.trim();

    if (!trimmed) {
      setError("Saisissez un texte ou une URL pour générer le QR Code.");
      setQrCodeUrl(null);
      return;
    }

    try {
      const dataUrl = await generateQrCodeDataUrl(trimmed);
      setQrCodeUrl(dataUrl);
      setError(null);
    } catch {
      setError("Impossible de générer le QR Code. Vérifiez le contenu saisi.");
      setQrCodeUrl(null);
    }
  }

  function handleDownload() {
    if (!qrCodeUrl) return;

    const link = document.createElement("a");
    link.href = qrCodeUrl;
    link.download = "qrcode.png";
    link.click();
  }

  return (
    <div className="flex flex-col gap-6">
      <Textarea
        label="Contenu"
        placeholder="Texte ou URL à encoder"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        hint="Le QR Code sera généré localement dans votre navigateur."
      />

      {error ? <Alert variant="error">{error}</Alert> : null}

      {qrCodeUrl ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm font-medium text-secondary">Aperçu</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrCodeUrl}
            alt="QR Code généré"
            className="rounded-lg border border-secondary/10 bg-white p-4"
            width={256}
            height={256}
          />
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleGenerate}>Générer</Button>
        <CopyButton text={content.trim()} label="Copier le contenu" />
        <Button
          type="button"
          variant="secondary"
          onClick={handleDownload}
          disabled={!qrCodeUrl}
        >
          <Download className="size-4" aria-hidden="true" />
          Télécharger
        </Button>
      </div>
    </div>
  );
}
