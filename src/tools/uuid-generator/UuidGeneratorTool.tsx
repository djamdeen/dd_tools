"use client";

import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Input } from "@/components/ui/Input";
import { useState } from "react";
import { generateUuid, generateUuids } from "./generate-uuid";

export function UuidGeneratorTool() {
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>(() => [generateUuid()]);

  function handleGenerate() {
    setUuids(generateUuids(count));
  }

  const allUuids = uuids.join("\n");

  return (
    <div className="flex flex-col gap-6">
      <Input
        label="Nombre d'UUID"
        type="number"
        min={1}
        max={50}
        value={count}
        onChange={(event) => setCount(Number(event.target.value) || 1)}
        hint="Maximum 50 identifiants à la fois."
      />

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-secondary">Résultat</p>
        <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3">
          {uuids.map((uuid, index) => (
            <p
              key={`${index}-${uuid}`}
              className="font-mono text-sm break-all text-secondary"
            >
              {uuid}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleGenerate}>Générer</Button>
        <CopyButton text={allUuids} />
      </div>
    </div>
  );
}
