import {
  getCategoryById,
  getUnitById,
  type MeasurementCategory,
} from "./constants";

export function convertMeasurement(
  value: number,
  categoryId: MeasurementCategory,
  fromUnitId: string,
  toUnitId: string,
): number {
  const category = getCategoryById(categoryId);
  const fromUnit = getUnitById(category, fromUnitId);
  const toUnit = getUnitById(category, toUnitId);

  const baseValue = fromUnit.toBase(value);
  return toUnit.fromBase(baseValue);
}

export function formatMeasurementResult(value: number): string {
  if (!Number.isFinite(value)) return "—";

  const absValue = Math.abs(value);

  if (absValue === 0) return "0";
  if (absValue >= 1000) return value.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  if (absValue >= 1) return value.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
  if (absValue >= 0.001) return value.toLocaleString("fr-FR", { maximumFractionDigits: 6 });

  return value.toExponential(4);
}
