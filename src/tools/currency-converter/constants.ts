export const TOOL_ID = "currency-converter";

export const DEFAULT_SOURCE_CURRENCY = "EUR";
export const DEFAULT_TARGET_CURRENCY = "USD";

export type CurrencyOption = {
  code: string;
  label: string;
};

const currencyLabelFormatter = new Intl.DisplayNames(["fr"], {
  type: "currency",
});

export function formatCurrencyLabel(code: string, fallbackName?: string): string {
  const localizedName = currencyLabelFormatter.of(code);

  if (localizedName && localizedName !== code) {
    return `${localizedName} (${code})`;
  }

  if (fallbackName) {
    return `${fallbackName} (${code})`;
  }

  return code;
}

export function toCurrencyOptions(
  currencies: Array<{ code: string; name: string }>,
): CurrencyOption[] {
  return currencies.map((currency) => ({
    code: currency.code,
    label: formatCurrencyLabel(currency.code, currency.name),
  }));
}
