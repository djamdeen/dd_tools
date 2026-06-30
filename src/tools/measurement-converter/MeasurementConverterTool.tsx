"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useMemo, useState } from "react";
import {
  MEASUREMENT_CATEGORIES,
  getCategoryById,
  type MeasurementCategory,
} from "./constants";
import {
  convertMeasurement,
  formatMeasurementResult,
} from "./convert-measurement";

export function MeasurementConverterTool() {
  const [categoryId, setCategoryId] = useState<MeasurementCategory>("length");
  const [value, setValue] = useState("1");
  const [fromUnitId, setFromUnitId] = useState("m");
  const [toUnitId, setToUnitId] = useState("cm");

  const category = getCategoryById(categoryId);

  const unitOptions = category.units.map((unit) => ({
    value: unit.id,
    label: unit.label,
  }));

  const categoryOptions = MEASUREMENT_CATEGORIES.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  const result = useMemo(() => {
    const numericValue = Number(value.replace(",", "."));

    if (!Number.isFinite(numericValue)) return "—";

    const converted = convertMeasurement(
      numericValue,
      categoryId,
      fromUnitId,
      toUnitId,
    );

    return formatMeasurementResult(converted);
  }, [value, categoryId, fromUnitId, toUnitId]);

  function handleCategoryChange(nextCategoryId: MeasurementCategory) {
    const nextCategory = getCategoryById(nextCategoryId);
    setCategoryId(nextCategoryId);
    setFromUnitId(nextCategory.units[0].id);
    setToUnitId(nextCategory.units[1]?.id ?? nextCategory.units[0].id);
  }

  return (
    <div className="flex flex-col gap-6">
      <Select
        label="Type de mesure"
        value={categoryId}
        onChange={(event) =>
          handleCategoryChange(event.target.value as MeasurementCategory)
        }
        options={categoryOptions}
      />

      <Input
        label="Valeur"
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Unité source"
          value={fromUnitId}
          onChange={(event) => setFromUnitId(event.target.value)}
          options={unitOptions}
        />
        <Select
          label="Unité cible"
          value={toUnitId}
          onChange={(event) => setToUnitId(event.target.value)}
          options={unitOptions}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-secondary">Résultat</p>
        <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3 font-mono text-sm text-secondary">
          {result}
        </div>
      </div>
    </div>
  );
}
