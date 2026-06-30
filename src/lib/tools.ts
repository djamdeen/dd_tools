import {
  Clock,
  Coins,
  FileStack,
  Hash,
  ImageDown,
  ImageIcon,
  KeyRound,
  QrCode,
  Ruler,
  Timer,
  type LucideIcon,
} from "lucide-react";

export type ToolDefinition = {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export const tools: ToolDefinition[] = [
  {
    id: "currency-converter",
    name: "Convertisseur de devises",
    description: "Convertissez un montant d'une devise vers une autre.",
    href: "/tools/currency-converter",
    icon: Coins,
  },
  {
    id: "password-generator",
    name: "Générateur de mots de passe",
    description: "Créez rapidement un mot de passe sécurisé.",
    href: "/tools/password-generator",
    icon: KeyRound,
  },
  {
    id: "qr-code-generator",
    name: "Générateur de QR Code",
    description: "Générez un QR Code à partir d'un texte ou d'une URL.",
    href: "/tools/qr-code-generator",
    icon: QrCode,
  },
  {
    id: "uuid-generator",
    name: "Générateur d'UUID",
    description: "Générez un ou plusieurs identifiants UUID.",
    href: "/tools/uuid-generator",
    icon: Hash,
  },
  {
    id: "image-compressor",
    name: "Compresseur d'images",
    description: "Réduisez le poids d'une image sans la stocker en ligne.",
    href: "/tools/image-compressor",
    icon: ImageDown,
  },
  {
    id: "image-resizer",
    name: "Redimensionneur d'images",
    description: "Modifiez les dimensions d'une image simplement.",
    href: "/tools/image-resizer",
    icon: ImageIcon,
  },
  {
    id: "pdf-merger",
    name: "Fusionner des PDF",
    description: "Combinez plusieurs fichiers PDF en un seul document.",
    href: "/tools/pdf-merger",
    icon: FileStack,
  },
  {
    id: "time-converter",
    name: "Convertisseur d'heure",
    description: "Convertissez une heure entre plusieurs fuseaux horaires.",
    href: "/tools/time-converter",
    icon: Clock,
  },
  {
    id: "stopwatch",
    name: "Chronomètre",
    description: "Mesurez une durée avec démarrage, pause et reprise.",
    href: "/tools/stopwatch",
    icon: Timer,
  },
  {
    id: "measurement-converter",
    name: "Convertisseur de mesure",
    description: "Convertissez rapidement entre les unités courantes.",
    href: "/tools/measurement-converter",
    icon: Ruler,
  },
];

export function getToolById(id: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.id === id);
}
