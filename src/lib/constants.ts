export const APP_NAME = "BgRemove";
export const APP_DESCRIPTION = "AI-Powered Background Removal";

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const TIER_CREDITS = {
  free: 5,
  pro: 100,
  business: Infinity,
} as const;

export const TIER_NAMES = {
  free: "Free",
  pro: "Pro",
  business: "Business",
} as const;

export const RATE_LIMIT = {
  REMOVE_BG: { requests: 10, window: 60 }, // 10 req/min
  API: { requests: 30, window: 60 }, // 30 req/min
} as const;

export const LOCALES = ["en", "es", "fr", "de", "ja", "zh", "pt", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const RTL_LOCALES: Locale[] = ["ar"];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Espanol",
  fr: "Francais",
  de: "Deutsch",
  ja: "Japanese",
  zh: "Chinese",
  pt: "Portugues",
  ar: "Arabic",
};

export const LOCALE_CURRENCY: Record<Locale, string> = {
  en: "USD",
  es: "EUR",
  fr: "EUR",
  de: "EUR",
  ja: "JPY",
  zh: "CNY",
  pt: "BRL",
  ar: "SAR",
};
