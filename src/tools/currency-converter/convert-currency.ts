export type ExchangeRateResult = {
  rate: number;
  date: string;
  baseCode: string;
  targetCode: string;
};

export type SupportedCurrency = {
  code: string;
  name: string;
};

type SupportedCurrenciesResponse = {
  currencies?: SupportedCurrency[];
  error?: string;
};

type PairRateResponse = ExchangeRateResult & {
  error?: string;
};

export async function fetchSupportedCurrencies(): Promise<SupportedCurrency[]> {
  const response = await fetch("/api/exchange-rates/codes");
  const data = (await response.json()) as SupportedCurrenciesResponse;

  if (!response.ok || !data.currencies) {
    throw new Error(
      data.error ?? "Impossible de charger la liste des devises.",
    );
  }

  return data.currencies;
}

export async function fetchExchangeRate(
  fromCurrency: string,
  toCurrency: string,
): Promise<ExchangeRateResult> {
  const response = await fetch(
    `/api/exchange-rates/pair?from=${fromCurrency}&to=${toCurrency}`,
  );
  const data = (await response.json()) as PairRateResponse;

  if (!response.ok || typeof data.rate !== "number") {
    throw new Error(
      data.error ?? "Impossible de récupérer le taux de change.",
    );
  }

  return {
    rate: data.rate,
    date: data.date,
    baseCode: data.baseCode,
    targetCode: data.targetCode,
  };
}

export function convertCurrencyAmount(amount: number, rate: number): number {
  return amount * rate;
}

export function formatCurrencyAmount(
  amount: number,
  currencyCode: string,
): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: currencyCode === "JPY" ? 0 : 2,
  }).format(amount);
}

export function formatExchangeRate(
  rate: number,
  fromCurrency: string,
  toCurrency: string,
): string {
  const formattedRate = rate.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });

  return `1 ${fromCurrency} = ${formattedRate} ${toCurrency}`;
}

export function formatRateDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleString("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  });
}
