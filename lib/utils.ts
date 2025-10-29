import { countries, CountryType } from "./data"

export const isDev: boolean = (process.env.NODE_ENV as string) === 'development'

/**
 * Formats a price with proper currency formatting and decimal places
 * @param amount - The amount to format
 * @param locale - The locale for formatting (e.g., "en-US", "en-IN")
 * @param currency - The currency code (e.g., "USD", "INR")
 * @returns Formatted price string
 */
export const formatPrice = (amount: number, locale: string, currency: string): string => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return formatter.format(amount)
}

/**
 * Validates if a price is valid (positive number with max 2 decimal places)
 * @param price - Price to validate
 * @returns True if price is valid
 */
export const isValidPrice = (price: number): boolean => {
  return price > 0 && Number.isFinite(price) && price <= 999999.99
}

/**
 * Safely formats a price, handling null/undefined values
 * @param amount - The amount to format (can be null/undefined)
 * @param locale - The locale for formatting
 * @param currency - The currency code
 * @returns Formatted price string or "Free" for zero/null values
 */
export const safeFormatPrice = (amount: number | null | undefined, locale: string, currency: string): string => {
  if (amount === null || amount === undefined || amount === 0) {
    return "Free"
  }
  return formatPrice(amount, locale, currency)
}

/**
 * Converts amount to smallest currency unit (e.g., paise for INR, cents for USD) with proper precision
 * @param amount - Amount in main currency unit
 * @param currency - Currency code to determine conversion factor
 * @returns Amount in smallest currency unit (rounded to avoid floating point issues)
 */
export const convertToSmallestUnit = (amount: number, currency: string = "INR"): number => {
  // Most currencies use 100 as the conversion factor (e.g., USD cents, EUR cents, INR paise)
  // Some currencies like JPY don't have smaller units, so we return the amount as-is
  const conversionFactors: Record<string, number> = {
    "JPY": 1, // Japanese Yen has no smaller unit
    "KRW": 1, // Korean Won has no smaller unit
    "VND": 1, // Vietnamese Dong has no smaller unit
    "IDR": 1, // Indonesian Rupiah has no smaller unit
  }

  const factor = conversionFactors[currency] || 100
  return Math.round(amount * factor)
}

/**
 * Converts from smallest currency unit back to main currency unit
 * @param smallestUnit - Amount in smallest currency unit
 * @param currency - Currency code to determine conversion factor
 * @returns Amount in main currency unit
 */
export const convertFromSmallestUnit = (smallestUnit: number, currency: string = "INR"): number => {
  // Most currencies use 100 as the conversion factor (e.g., USD cents, EUR cents, INR paise)
  // Some currencies like JPY don't have smaller units, so we return the amount as-is
  const conversionFactors: Record<string, number> = {
    "JPY": 1, // Japanese Yen has no smaller unit
    "KRW": 1, // Korean Won has no smaller unit
    "VND": 1, // Vietnamese Dong has no smaller unit
    "IDR": 1, // Indonesian Rupiah has no smaller unit
  }

  const factor = conversionFactors[currency] || 100
  return smallestUnit / factor
}

/**
 * Utility function to get a country object by any property.
 * @param key The property key (e.g., 'code', 'name', 'dialCode', 'currency')
 * @param value The value to match
 * @returns The country object or undefined if not found.
 */
export function getCountryBy(key: keyof typeof countries[number], value: string): CountryType | undefined {
  return countries.find(c => c[key]?.toLowerCase?.() === value.toLowerCase?.());
}

/**
 * Enhanced: Parses a duration string like '1 Year 6 Months', '2 Years 3 Months 10 Days', 'Lifetime', etc.
 * Returns 36500 for 'Lifetime' (effectively 100 years).
 * Returns null if the string cannot be parsed.
 */
export function parseDuration(duration: string): number | null {
  if (!duration) return null;
  const lower = duration.trim().toLowerCase();
  if (lower === 'lifetime') return 36500; // 100 years
  let totalDays = 0;
  // Match all number+unit pairs
  const regex = /(\d+)\s*(year|years|month|months|day|days)/g;
  let match;
  let found = false;
  while ((match = regex.exec(lower)) !== null) {
    found = true;
    const value = parseInt(match[1]);
    const unit = match[2];
    if (unit.startsWith('year')) totalDays += value * 365;
    else if (unit.startsWith('month')) totalDays += value * 30;
    else if (unit.startsWith('day')) totalDays += value;
  }
  return found ? totalDays : null;
}

/**
 * Converts a string to title case, capitalizing the first letter of each word and making the rest lowercase.
 *
 * @param str - The input string to convert.
 * @returns The converted string in title case.
 */
export const toTitleCase = (str: string): string => str.replace(/\b\w+\b/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

// Safely compute baseUrl from NEXT_PUBLIC_API. During build this env var
// may be undefined, so guard the replace call to avoid runtime TypeError.
export const baseUrl = ((): string => {
  const api = process.env.NEXT_PUBLIC_API;
  if (typeof api === 'string' && api.length > 0) return api.replace("/api", "");
  return "http://localhost:3000";
})();

/**
 * Determines if the current environment is client-side (browser).
 *
 * @returns {boolean} True if running in the browser, false if on the server.
 */
export const isClient: boolean = typeof window !== "undefined";

/**
 * Removes leading zeros, spaces, dashes, parentheses, and plus signs from a phone number string.
 *
 * @param phone - The phone number string to sanitize.
 * @returns The sanitized phone number string with leading non-digit characters removed.
 */
export function safePhoneNo(phone: string): string {
  // Remove all non-digit characters, then remove leading zeros
  return phone.replace(/\D+/g, '').replace(/^0+/, '');
}