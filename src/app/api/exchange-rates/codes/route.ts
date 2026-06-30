import { fetchSupportedCurrencies } from "@/lib/exchange-rate-api";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const currencies = await fetchSupportedCurrencies();
    return NextResponse.json({ currencies });
  } catch (error) {
    const message =
      error instanceof Error && error.message === "missing_api_key"
        ? "Clé API ExchangeRate-API non configurée."
        : error instanceof Error
          ? error.message
          : "Impossible de charger la liste des devises.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
