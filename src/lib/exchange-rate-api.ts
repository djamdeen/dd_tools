const EXCHANGE_RATE_API_BASE = "https://v6.exchangerate-api.com/v6";

type ExchangeRateApiErrorResponse = {
  result: "error";
  "error-type": string;
};

type SupportedCodesResponse = {
  result: "success";
  supported_codes: [string, string][];
};

type PairConversionResponse = {
  result: "success";
  time_last_update_utc: string;
  base_code: string;
  target_code: string;
  conversion_rate: number;
};

export type SupportedCurrency = {
  code: string;
  name: string;
};

export type PairRateResult = {
  rate: number;
  date: string;
  baseCode: string;
  targetCode: string;
};

function getApiKey(): string {
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;

  if (!apiKey) {
    throw new Error("missing_api_key");
  }

  return apiKey;
}

function mapApiError(errorType: string): string {
  switch (errorType) {
    case "invalid-key":
      return "Clé API invalide. Vérifiez la configuration du serveur.";
    case "inactive-account":
      return "Compte ExchangeRate-API inactif. Confirmez votre adresse e-mail.";
    case "quota-reached":
      return "Quota mensuel de l'API atteint. Réessayez plus tard.";
    case "unsupported-code":
    case "unknown-code":
      return "Devise non prise en charge.";
    case "malformed-request":
      return "Requête de conversion invalide.";
    default:
      return "Impossible de récupérer les taux de change.";
  }
}

async function parseExchangeRateResponse<T>(
  response: Response,
): Promise<T | ExchangeRateApiErrorResponse> {
  return (await response.json()) as T | ExchangeRateApiErrorResponse;
}

export async function fetchSupportedCurrencies(): Promise<SupportedCurrency[]> {
  const apiKey = getApiKey();
  const response = await fetch(
    `${EXCHANGE_RATE_API_BASE}/${apiKey}/codes`,
    { next: { revalidate: 86_400 } },
  );

  const data = await parseExchangeRateResponse<SupportedCodesResponse>(response);

  if (!response.ok || data.result === "error") {
    const errorType = data.result === "error" ? data["error-type"] : "unknown";
    throw new Error(mapApiError(errorType));
  }

  return data.supported_codes
    .map(([code, name]) => ({ code, name }))
    .sort((left, right) => left.code.localeCompare(right.code, "fr"));
}

export async function fetchPairConversionRate(
  fromCurrency: string,
  toCurrency: string,
): Promise<PairRateResult> {
  if (fromCurrency === toCurrency) {
    return {
      rate: 1,
      date: new Date().toISOString(),
      baseCode: fromCurrency,
      targetCode: toCurrency,
    };
  }

  const apiKey = getApiKey();
  const response = await fetch(
    `${EXCHANGE_RATE_API_BASE}/${apiKey}/pair/${fromCurrency}/${toCurrency}`,
    { next: { revalidate: 3600 } },
  );

  const data = await parseExchangeRateResponse<PairConversionResponse>(response);

  if (!response.ok || data.result === "error") {
    const errorType = data.result === "error" ? data["error-type"] : "unknown";
    throw new Error(mapApiError(errorType));
  }

  return {
    rate: data.conversion_rate,
    date: data.time_last_update_utc,
    baseCode: data.base_code,
    targetCode: data.target_code,
  };
}
