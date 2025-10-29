import { NextRequest } from "next/server"
import { currencies } from "../currencies";

const locales = Object.keys(currencies) as string[];
// const localeSet = new Set(locales);

const countryToLocaleMap: Record<string, string> = locales.reduce((map, locale) => {
  const [, country] = locale.split("-");
  if (country) {
    map[country] = locale;
  }
  return map;
}, {} as Record<string, string>);

export function getLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale) {
    return cookieLocale;
  }

  const country = request.headers.get("x-vercel-ip-country");
  console.log("Country", country);
  
  if (country && countryToLocaleMap[country]) {
    return countryToLocaleMap[country];
  }

  const accept = request.headers.get("accept-language");
  if (accept) {
    const locales = Object.keys(currencies) as string[];
    const localeSet = new Set(locales);
    const preferred = accept
      .split(",")
      .map(lang => lang.split(";")[0].trim())
      .find(lang => localeSet.has(lang));
    if (preferred) {
      return preferred?.split('-')[1];
    }
  }

  return "US";
}