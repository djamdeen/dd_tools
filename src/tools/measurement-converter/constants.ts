export const TOOL_ID = "measurement-converter";

export type MeasurementCategory = "length" | "weight" | "temperature" | "volume";

export type MeasurementUnit = {
  id: string;
  label: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
};

export type MeasurementCategoryDefinition = {
  id: MeasurementCategory;
  label: string;
  units: MeasurementUnit[];
};

function linearUnit(factor: number) {
  return {
    toBase: (value: number) => value * factor,
    fromBase: (value: number) => value / factor,
  };
}

export const MEASUREMENT_CATEGORIES: MeasurementCategoryDefinition[] = [
  {
    id: "length",
    label: "Longueur",
    units: [
      { id: "mm", label: "Millimètres (mm)", ...linearUnit(0.001) },
      { id: "cm", label: "Centimètres (cm)", ...linearUnit(0.01) },
      { id: "m", label: "Mètres (m)", ...linearUnit(1) },
      { id: "km", label: "Kilomètres (km)", ...linearUnit(1000) },
      { id: "in", label: "Pouces (in)", ...linearUnit(0.0254) },
      { id: "ft", label: "Pieds (ft)", ...linearUnit(0.3048) },
      { id: "mi", label: "Miles (mi)", ...linearUnit(1609.344) },
    ],
  },
  {
    id: "weight",
    label: "Poids",
    units: [
      { id: "g", label: "Grammes (g)", ...linearUnit(1) },
      { id: "kg", label: "Kilogrammes (kg)", ...linearUnit(1000) },
      { id: "oz", label: "Onces (oz)", ...linearUnit(28.3495) },
      { id: "lb", label: "Livres (lb)", ...linearUnit(453.592) },
    ],
  },
  {
    id: "temperature",
    label: "Température",
    units: [
      {
        id: "c",
        label: "Celsius (°C)",
        toBase: (value) => value,
        fromBase: (value) => value,
      },
      {
        id: "f",
        label: "Fahrenheit (°F)",
        toBase: (value) => ((value - 32) * 5) / 9,
        fromBase: (value) => (value * 9) / 5 + 32,
      },
      {
        id: "k",
        label: "Kelvin (K)",
        toBase: (value) => value - 273.15,
        fromBase: (value) => value + 273.15,
      },
    ],
  },
  {
    id: "volume",
    label: "Volume",
    units: [
      { id: "ml", label: "Millilitres (ml)", ...linearUnit(1) },
      { id: "l", label: "Litres (l)", ...linearUnit(1000) },
      { id: "tsp", label: "Cuillères à café (tsp)", ...linearUnit(4.92892) },
      { id: "tbsp", label: "Cuillères à soupe (tbsp)", ...linearUnit(14.7868) },
      { id: "cup", label: "Tasses (cup)", ...linearUnit(236.588) },
      { id: "floz", label: "Onces liquides (fl oz)", ...linearUnit(29.5735) },
      { id: "gal", label: "Gallons US (gal)", ...linearUnit(3785.41) },
    ],
  },
];

export function getCategoryById(
  categoryId: MeasurementCategory,
): MeasurementCategoryDefinition {
  return (
    MEASUREMENT_CATEGORIES.find((category) => category.id === categoryId) ??
    MEASUREMENT_CATEGORIES[0]
  );
}

export function getUnitById(
  category: MeasurementCategoryDefinition,
  unitId: string,
): MeasurementUnit {
  return (
    category.units.find((unit) => unit.id === unitId) ?? category.units[0]
  );
}
