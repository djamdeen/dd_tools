"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { CopyButton } from "@/components/ui/CopyButton";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import {
  generatePassword,
  getPasswordStrength,
  getPasswordStrengthLabel,
  type PasswordOptions,
} from "./generate-password";

const defaultOptions: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  special: true,
};

const strengthStyles = {
  weak: "bg-error/10 text-error",
  medium: "bg-warning/10 text-warning",
  strong: "bg-success/10 text-success",
};

export function PasswordGeneratorTool() {
  const [options, setOptions] = useState<PasswordOptions>(defaultOptions);
  const [password, setPassword] = useState(() => generatePassword(defaultOptions));

  const hasCharset =
    options.uppercase ||
    options.lowercase ||
    options.numbers ||
    options.special;

  const strength = useMemo(
    () => getPasswordStrength(password),
    [password],
  );

  function updateOption<Key extends keyof PasswordOptions>(
    key: Key,
    value: PasswordOptions[Key],
  ) {
    setOptions((current) => ({ ...current, [key]: value }));
  }

  function handleGenerate() {
    if (!hasCharset) return;
    setPassword(generatePassword(options));
  }

  return (
    <div className="flex flex-col gap-6">
      <Input
        label="Longueur"
        type="number"
        min={4}
        max={128}
        value={options.length}
        onChange={(event) =>
          updateOption("length", Number(event.target.value) || 4)
        }
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <Checkbox
          label="Majuscules"
          checked={options.uppercase}
          onChange={(event) => updateOption("uppercase", event.target.checked)}
        />
        <Checkbox
          label="Minuscules"
          checked={options.lowercase}
          onChange={(event) => updateOption("lowercase", event.target.checked)}
        />
        <Checkbox
          label="Chiffres"
          checked={options.numbers}
          onChange={(event) => updateOption("numbers", event.target.checked)}
        />
        <Checkbox
          label="Caractères spéciaux"
          checked={options.special}
          onChange={(event) => updateOption("special", event.target.checked)}
        />
      </div>

      {!hasCharset ? (
        <Alert variant="warning" title="Option requise">
          Sélectionnez au moins un type de caractère pour générer un mot de passe.
        </Alert>
      ) : null}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-secondary">Résultat</p>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              strengthStyles[strength],
            )}
          >
            {getPasswordStrengthLabel(strength)}
          </span>
        </div>
        <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3 font-mono text-sm break-all text-secondary">
          {password || "—"}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleGenerate} disabled={!hasCharset}>
          Générer
        </Button>
        <CopyButton text={password} disabled={!password} />
      </div>
    </div>
  );
}
