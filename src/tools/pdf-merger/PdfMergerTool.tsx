"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { FileInput } from "@/components/ui/FileInput";
import { downloadFile } from "@/lib/download-file";
import { formatFileSize } from "@/lib/format-file-size";
import { ArrowDown, ArrowUp, Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { ACCEPTED_PDF_TYPES } from "./constants";
import { mergePdfFiles } from "./merge-pdfs";

type PdfFileItem = {
  id: string;
  file: File;
};

function createPdfItem(file: File): PdfFileItem {
  return {
    id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
    file,
  };
}

export function PdfMergerTool() {
  const [items, setItems] = useState<PdfFileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleFilesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);

    if (selectedFiles.length === 0) return;

    setItems((current) => [
      ...current,
      ...selectedFiles.map((file) => createPdfItem(file)),
    ]);
    setError(null);
    setSuccessMessage(null);
    event.target.value = "";
  }

  function handleRemove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    setSuccessMessage(null);
  }

  function moveItem(id: string, direction: "up" | "down") {
    setItems((current) => {
      const index = current.findIndex((item) => item.id === id);

      if (index === -1) return current;

      const targetIndex = direction === "up" ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= current.length) {
        return current;
      }

      const nextItems = [...current];
      const [movedItem] = nextItems.splice(index, 1);
      nextItems.splice(targetIndex, 0, movedItem);
      return nextItems;
    });
    setSuccessMessage(null);
  }

  async function handleMerge() {
    if (items.length < 2) {
      setError("Ajoutez au moins deux fichiers PDF à fusionner.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const mergedBytes = await mergePdfFiles(items.map((item) => item.file));
      const blob = new Blob([Uint8Array.from(mergedBytes)], {
        type: "application/pdf",
      });
      downloadFile(blob, "document-fusionne.pdf");
      setSuccessMessage(`${items.length} fichiers fusionnés avec succès.`);
    } catch {
      setError("Impossible de fusionner ces fichiers PDF. Vérifiez qu'ils ne sont pas protégés.");
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <FileInput
        label="Fichiers PDF"
        accept={ACCEPTED_PDF_TYPES}
        multiple
        onChange={handleFilesChange}
        hint="Ajoutez plusieurs PDF. L'ordre de la liste détermine l'ordre final du document."
      />

      {items.length > 0 ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-secondary">
            Fichiers sélectionnés ({items.length})
          </p>
          <div className="rounded-lg border border-secondary/10 bg-background">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 border-b border-secondary/5 px-4 py-3 last:border-b-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-secondary">
                    {index + 1}. {item.file.name}
                  </p>
                  <p className="text-xs text-secondary/60">
                    {formatFileSize(item.file.size)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => moveItem(item.id, "up")}
                    disabled={index === 0}
                    aria-label={`Monter ${item.file.name}`}
                  >
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => moveItem(item.id, "down")}
                    disabled={index === items.length - 1}
                    aria-label={`Descendre ${item.file.name}`}
                  >
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Supprimer ${item.file.name}`}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {error ? <Alert variant="error">{error}</Alert> : null}
      {successMessage ? (
        <Alert variant="success" title="Fusion terminée">
          {successMessage}
        </Alert>
      ) : null}

      <Button
        type="button"
        onClick={handleMerge}
        disabled={items.length < 2 || isProcessing}
      >
        <Download className="size-4" aria-hidden="true" />
        {isProcessing ? "Fusion en cours…" : "Fusionner et télécharger"}
      </Button>
    </div>
  );
}
