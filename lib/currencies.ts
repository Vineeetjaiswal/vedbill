// currencyConfig.ts
import { countries } from "./data"

// Generate currency configurations dynamically from countries data
export const currencies = countries.reduce((acc, country) => {
  acc[country.locale] = {
    code: country.currency,
    symbol: country.currencySymbol,
    rate: country.currency === "INR" ? 1 : 0, // INR is base rate, others will be fetched
    discount: 0,
  }
  return acc
}, {} as Record<string, { code: string; symbol: string; rate: number; discount: number }>)

export type Locale = keyof typeof currencies
export type CurrencyConfig = {
  code: string
  symbol: string
  rate: number
  discount: number
}

const HEXARATE_API_BASE_URL = "https://hexarate.paikama.co/api/rates/latest/INR"

async function fetchExchangeRates(): Promise<Record<string, number> | null> {
  try {
    const targetCurrencies = Object.values(currencies)
      .filter((currency) => currency.code !== "INR")
      .map((currency) => currency.code)

    if (!targetCurrencies.length) {
      return {} // No other currencies to fetch
    }

    const fetchPromises = targetCurrencies.map(async (target) => {
      const res = await fetch(`${HEXARATE_API_BASE_URL}?target=${target}`, {
        next: { revalidate: 3600 }, // Revalidates every hour
      })
      if (!res.ok) {
        console.error(`Failed to fetch INR to ${target} rate: HTTP status ${res.status}`)
        return null
      }
      const data = await res.json()
      return { [target]: data?.data?.mid }
    })

    const results = await Promise.all(fetchPromises)
    const rates: Record<string, number> = {}

    results.forEach((result) => {
      if (result) {
        Object.assign(rates, result)
      }
    })

    return rates
  } catch (error) {
    console.error("Error fetching exchange rates:", error)
    return null
  }
}

/**
 * Calculates price with proper decimal precision (2 decimal places)
 * @param basePrice - Base price in INR
 * @param rate - Exchange rate
 * @param discount - Discount percentage (0-1)
 * @param priceId - Price plan ID for special discounts
 * @returns Calculated price with 2 decimal places
 */
export const calculatePriceWithPrecision = (
  basePrice: number, 
  rate: number, 
  discount: number, 
  priceId: string
): number => {
  const calculatedPrice = basePrice * rate * (1 - (discount))
  // Preserve 2 decimal places for currency display
  return Math.round(calculatedPrice * 100) / 100
}

export const calculatePrice = (basePrice: number, rate: number, discount: number, priceId: string): number => {
  return calculatePriceWithPrecision(basePrice, rate, discount, priceId)
}

export async function getCurrencyConfig(locale: Locale): Promise<CurrencyConfig> {
  if (locale === "IN") return currencies["IN"]

  const currencyConfig = currencies[locale]
  if (!currencyConfig) {
    console.error(`Currency config not found for locale: ${locale}, falling back to INR`)
    return currencies["IN"]
  }

  const rates = await fetchExchangeRates()

  if (!rates) {
    console.warn(`Failed to fetch exchange rates, using fallback rate of 1 for ${currencyConfig.code}`)
    return { ...currencyConfig, rate: 1 }
  }

  const rate = rates[currencyConfig.code]
  if (!rate) {
    console.warn(`Exchange rate not found for ${currencyConfig.code}, using fallback rate of 1.`)
    return { ...currencyConfig, rate: 1 }
  }

  return { ...currencyConfig, rate }
}

/**
 * Get all available locales for currency selection
 */
export function getAvailableLocales(): Array<{ locale: string; name: string; currency: string; symbol: string }> {
  return countries.map(country => ({
    locale: country.locale,
    name: country.name,
    currency: country.currency,
    symbol: country.currencySymbol
  }))
}

/**
 * Get currency info by locale
 */
export function getCurrencyByLocale(locale: string): { code: string; symbol: string } | null {
  const country = countries.find(c => c.locale === locale)
  return country ? { code: country.currency, symbol: country.currencySymbol } : null
}