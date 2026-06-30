"use client";

import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ArrowLeftRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  DEFAULT_SOURCE_CURRENCY,
  DEFAULT_TARGET_CURRENCY,
  toCurrencyOptions,
} from "./constants";
import {
  convertCurrencyAmount,
  fetchExchangeRate,
  fetchSupportedCurrencies,
  formatCurrencyAmount,
  formatExchangeRate,
  formatRateDate,
  type ExchangeRateResult,
} from "./convert-currency";

function pickDefaultCurrency(
  currencies: Array<{ code: string }>,
  preferredCode: string,
  fallbackCode: string,
): string {
  if (currencies.some((currency) => currency.code === preferredCode)) {
    return preferredCode;
  }

  if (currencies.some((currency) => currency.code === fallbackCode)) {
    return fallbackCode;
  }

  return currencies[0]?.code ?? preferredCode;
}

export function CurrencyConverterTool() {
  const [amount, setAmount] = useState("100");
  const [currencies, setCurrencies] = useState<
    Array<{ code: string; name: string }>
  >([]);
  const [sourceCurrency, setSourceCurrency] = useState(DEFAULT_SOURCE_CURRENCY);
  const [targetCurrency, setTargetCurrency] = useState(DEFAULT_TARGET_CURRENCY);
  const [rateData, setRateData] = useState<ExchangeRateResult | null>(null);
  const [isLoadingCurrencies, setIsLoadingCurrencies] = useState(true);
  const [isLoadingRate, setIsLoadingRate] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCurrencies() {
      setIsLoadingCurrencies(true);
      setError(null);

      try {
        const result = await fetchSupportedCurrencies();

        if (cancelled) return;

        setCurrencies(result);
        setSourceCurrency((current) =>
          result.some((currency) => currency.code === current)
            ? current
            : pickDefaultCurrency(result, DEFAULT_SOURCE_CURRENCY, "USD"),
        );
        setTargetCurrency((current) =>
          result.some((currency) => currency.code === current)
            ? current
            : pickDefaultCurrency(result, DEFAULT_TARGET_CURRENCY, "EUR"),
        );
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Impossible de charger les devises disponibles.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingCurrencies(false);
        }
      }
    }

    void loadCurrencies();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isLoadingCurrencies || currencies.length === 0) return;

    let cancelled = false;

    async function loadRate() {
      setIsLoadingRate(true);
      setError(null);

      try {
        const result = await fetchExchangeRate(sourceCurrency, targetCurrency);

        if (!cancelled) {
          setRateData(result);
        }
      } catch (loadError) {
        if (!cancelled) {
          setRateData(null);
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Impossible de charger les taux de change.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingRate(false);
        }
      }
    }

    void loadRate();

    return () => {
      cancelled = true;
    };
  }, [sourceCurrency, targetCurrency, isLoadingCurrencies, currencies.length]);

  const currencyOptions = useMemo(
    () =>
      toCurrencyOptions(currencies).map((currency) => ({
        value: currency.code,
        label: currency.label,
      })),
    [currencies],
  );

  const numericAmount = Number(amount.replace(",", "."));

  const convertedAmount = useMemo(() => {
    if (!rateData || !Number.isFinite(numericAmount)) return null;

    return convertCurrencyAmount(numericAmount, rateData.rate);
  }, [numericAmount, rateData]);

  const isLoading = isLoadingCurrencies || isLoadingRate;

  function handleSwapCurrencies() {
    setSourceCurrency(targetCurrency);
    setTargetCurrency(sourceCurrency);
  }

  return (
    <div className="flex flex-col gap-6">
      <Input
        label="Montant"
        type="number"
        inputMode="decimal"
        min={0}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        disabled={isLoadingCurrencies}
      />

      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <Select
          label="Devise source"
          value={sourceCurrency}
          onChange={(event) => setSourceCurrency(event.target.value)}
          options={currencyOptions}
          disabled={isLoadingCurrencies || currencyOptions.length === 0}
        />

        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="sm:mb-0.5"
          onClick={handleSwapCurrencies}
          aria-label="Inverser les devises"
          disabled={isLoadingCurrencies || currencyOptions.length === 0}
        >
          <ArrowLeftRight className="size-4" aria-hidden="true" />
        </Button>

        <Select
          label="Devise cible"
          value={targetCurrency}
          onChange={(event) => setTargetCurrency(event.target.value)}
          options={currencyOptions}
          disabled={isLoadingCurrencies || currencyOptions.length === 0}
        />
      </div>

      {error ? <Alert variant="error">{error}</Alert> : null}

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-secondary">Résultat</p>
        <div className="rounded-lg border border-secondary/10 bg-background px-4 py-3">
          <p className="text-2xl font-semibold text-secondary">
            {isLoading
              ? "Chargement…"
              : convertedAmount !== null
                ? formatCurrencyAmount(convertedAmount, targetCurrency)
                : "—"}
          </p>
          {rateData && !isLoading ? (
            <p className="mt-2 text-sm text-secondary/70">
              {formatExchangeRate(rateData.rate, sourceCurrency, targetCurrency)}
            </p>
          ) : null}
          {rateData && !isLoading ? (
            <p className="mt-1 text-xs text-secondary/50">
              Taux mis à jour le {formatRateDate(rateData.date)}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
