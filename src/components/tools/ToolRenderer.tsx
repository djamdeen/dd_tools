"use client";

import { CurrencyConverterTool } from "@/tools/currency-converter";
import { ImageCompressorTool } from "@/tools/image-compressor";
import { ImageResizerTool } from "@/tools/image-resizer";
import { MeasurementConverterTool } from "@/tools/measurement-converter";
import { PasswordGeneratorTool } from "@/tools/password-generator";
import { PdfMergerTool } from "@/tools/pdf-merger";
import { QrCodeGeneratorTool } from "@/tools/qr-code-generator";
import { StopwatchTool } from "@/tools/stopwatch";
import { TimeConverterTool } from "@/tools/time-converter";
import { UuidGeneratorTool } from "@/tools/uuid-generator";

type ToolRendererProps = {
  toolId: string;
};

/**
 * Affiche le composant correspondant à un outil.
 * Pour ajouter un outil, déclarez-le aussi dans `src/lib/tools.ts`
 * et `src/lib/registered-tools.ts`.
 */
export function ToolRenderer({ toolId }: ToolRendererProps) {
  switch (toolId) {
    case "currency-converter":
      return <CurrencyConverterTool />;
    case "image-compressor":
      return <ImageCompressorTool />;
    case "image-resizer":
      return <ImageResizerTool />;
    case "measurement-converter":
      return <MeasurementConverterTool />;
    case "password-generator":
      return <PasswordGeneratorTool />;
    case "pdf-merger":
      return <PdfMergerTool />;
    case "uuid-generator":
      return <UuidGeneratorTool />;
    case "qr-code-generator":
      return <QrCodeGeneratorTool />;
    case "stopwatch":
      return <StopwatchTool />;
    case "time-converter":
      return <TimeConverterTool />;
    default:
      return null;
  }
}
