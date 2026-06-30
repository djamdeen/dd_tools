import { fetchPairConversionRate } from "@/lib/exchange-rate-api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const fromCurrency = request.nextUrl.searchParams.get("from")?.toUpperCase();
  const toCurrency = request.nextUrl.searchParams.get("to")?.toUpperCase();

  if (!fromCurrency || !toCurrency) {
    return NextResponse.json(
      { error: "Les paramètres from et to sont requis." },
      { status: 400 },
    );
  }

  try {
    const result = await fetchPairConversionRate(fromCurrency, toCurrency);
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error && error.message === "missing_api_key"
        ? "Clé API ExchangeRate-API non configurée."
        : error instanceof Error
          ? error.message
          : "Impossible de récupérer le taux de change.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
